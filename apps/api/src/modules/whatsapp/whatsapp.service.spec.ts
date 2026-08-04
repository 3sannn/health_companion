import { ForbiddenException } from '@nestjs/common';
import { WhatsAppService } from './whatsapp.service';
import { WhatsAppClientService } from './services/whatsapp-client.service';
import { WhatsAppQueueService } from './services/whatsapp-queue.service';
import { ConfigService } from '@nestjs/config';

describe('WhatsAppService Unit Tests', () => {
  let whatsappService: WhatsAppService;
  let mockConfigService: jest.Mocked<Partial<ConfigService>>;
  let mockClientService: jest.Mocked<Partial<WhatsAppClientService>>;
  let queueService: WhatsAppQueueService;

  beforeEach(() => {
    mockConfigService = {
      get: jest.fn((key: string) => {
        if (key === 'WHATSAPP_VERIFY_TOKEN') return 'test_verify_token';
        if (key === 'WHATSAPP_APP_SECRET') return 'test_app_secret';
        return null;
      }),
    };

    mockClientService = {
      sendTextMessage: jest.fn(),
      sendTemplateMessage: jest.fn(),
    };

    queueService = new WhatsAppQueueService();

    whatsappService = new WhatsAppService(
      mockConfigService as ConfigService,
      mockClientService as WhatsAppClientService,
    );
  });

  it('should verify Meta webhook handshake when tokens match', () => {
    const result = whatsappService.verifyWebhookChallenge('subscribe', 'test_verify_token', '115820120');
    expect(result).toEqual('115820120');
  });

  it('should throw ForbiddenException on token mismatch during handshake', () => {
    expect(() =>
      whatsappService.verifyWebhookChallenge('subscribe', 'wrong_token', '115820120'),
    ).toThrow(ForbiddenException);
  });

  it('should parse incoming text message from Meta webhook payload', () => {
    const mockPayload = {
      entry: [
        {
          changes: [
            {
              value: {
                messages: [
                  {
                    from: '14155552671',
                    id: 'wmid.test.123',
                    timestamp: '1722768000',
                    type: 'text',
                    text: { body: 'BP 120/80' },
                  },
                ],
              },
            },
          ],
        },
      ],
    };

    const result = whatsappService.processIncomingWebhook(mockPayload);

    expect(result.processedMessages).toEqual(1);
    expect(result.processedStatuses).toEqual(0);
  });

  it('should parse delivery status update from Meta webhook payload', () => {
    const mockPayload = {
      entry: [
        {
          changes: [
            {
              value: {
                statuses: [
                  {
                    id: 'wmid.test.123',
                    recipient_id: '14155552671',
                    status: 'delivered',
                    timestamp: '1722768000',
                  },
                ],
              },
            },
          ],
        },
      ],
    };

    const result = whatsappService.processIncomingWebhook(mockPayload);

    expect(result.processedMessages).toEqual(0);
    expect(result.processedStatuses).toEqual(1);
  });

  it('should send text message via client service', async () => {
    mockClientService.sendTextMessage!.mockResolvedValue({
      wmid: 'wmid.test.456',
      status: 'sent',
    });

    const result = await whatsappService.sendTextMessage({
      to: '+14155552671',
      body: 'Hello Arthur',
    });

    expect(mockClientService.sendTextMessage).toHaveBeenCalledWith('+14155552671', 'Hello Arthur');
    expect(result.wmid).toEqual('wmid.test.456');
  });

  it('should enqueue and process retry queue jobs in WhatsAppQueueService', async () => {
    const job = queueService.enqueue('+14155552671', { text: 'Test' });

    expect(job.status).toEqual('PENDING');
    expect(queueService.getQueueStats().pending).toEqual(1);

    await queueService.processPendingJobs(async () => true);

    expect(queueService.getQueueStats().pending).toEqual(0);
  });
});
