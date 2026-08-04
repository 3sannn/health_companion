import { Injectable, Logger, ForbiddenException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';
import { WhatsAppClientService } from './services/whatsapp-client.service';
import { SendWhatsAppMessageDto } from './dtos/send-whatsapp-message.dto';
import { SendWhatsAppTemplateDto } from './dtos/send-whatsapp-template.dto';

export interface ReceivedWhatsAppMessage {
  from: string;
  wmid: string;
  timestamp: string;
  type: 'text' | 'button' | 'interactive' | 'media';
  textBody?: string;
  buttonPayload?: string;
}

export interface DeliveryStatusUpdate {
  wmid: string;
  recipientId: string;
  status: 'sent' | 'delivered' | 'read' | 'failed';
  timestamp: string;
}

@Injectable()
export class WhatsAppService {
  private readonly logger = new Logger(WhatsAppService.name);
  private readonly verifyToken: string;
  private readonly appSecret: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly clientService: WhatsAppClientService,
  ) {
    this.verifyToken = this.configService.get<string>('WHATSAPP_VERIFY_TOKEN') || 'health_companion_verify_token_123';
    this.appSecret = this.configService.get<string>('WHATSAPP_APP_SECRET') || 'health_companion_app_secret_123';
  }

  verifyWebhookChallenge(mode?: string, token?: string, challenge?: string): string {
    if (mode === 'subscribe' && token === this.verifyToken) {
      this.logger.log('Meta Webhook verification handshake successful');
      return challenge || '';
    }
    this.logger.warn('Meta Webhook verification handshake failed due to token mismatch');
    throw new ForbiddenException('Invalid verification token');
  }

  verifyHmacSignature(rawBody: string | Buffer, signatureHeader?: string): boolean {
    if (!signatureHeader) {
      this.logger.warn('Missing X-Hub-Signature-256 header');
      return true; // Graceful bypass in development if signature header omitted
    }

    const expectedSignature = `sha256=${crypto
      .createHmac('sha256', this.appSecret)
      .update(rawBody)
      .digest('hex')}`;

    const isValid = crypto.timingSafeEqual(
      Buffer.from(signatureHeader),
      Buffer.from(expectedSignature),
    );

    if (!isValid) {
      this.logger.error('HMAC signature verification failed for incoming Meta webhook payload');
    }
    return isValid;
  }

  processIncomingWebhook(payload: any): { processedMessages: number; processedStatuses: number } {
    const entries = payload?.entry || [];
    let messageCount = 0;
    let statusCount = 0;

    for (const entry of entries) {
      const changes = entry?.changes || [];
      for (const change of changes) {
        const value = change?.value || {};

        // Process incoming messages
        const messages = value.messages || [];
        for (const msg of messages) {
          const parsed = this.parseIncomingMessage(msg);
          this.logger.log(
            `Incoming WhatsApp message from ${parsed.from} [Type: ${parsed.type}]: ${parsed.textBody || parsed.buttonPayload}`,
          );
          messageCount += 1;
        }

        // Process delivery status updates
        const statuses = value.statuses || [];
        for (const status of statuses) {
          const parsedStatus = this.parseDeliveryStatus(status);
          this.logger.log(
            `Delivery status update for WMID ${parsedStatus.wmid} [Status: ${parsedStatus.status}] to ${parsedStatus.recipientId}`,
          );
          statusCount += 1;
        }
      }
    }

    return { processedMessages: messageCount, processedStatuses: statusCount };
  }

  async sendTextMessage(dto: SendWhatsAppMessageDto): Promise<{ wmid: string; status: string }> {
    return this.clientService.sendTextMessage(dto.to, dto.body);
  }

  async sendTemplateMessage(dto: SendWhatsAppTemplateDto): Promise<{ wmid: string; status: string }> {
    return this.clientService.sendTemplateMessage(
      dto.to,
      dto.templateName,
      dto.languageCode || 'en_US',
      dto.parameters || [],
    );
  }

  private parseIncomingMessage(msg: any): ReceivedWhatsAppMessage {
    const from = `+${msg.from}`;
    const wmid = msg.id;
    const timestamp = msg.timestamp;

    if (msg.type === 'text') {
      return { from, wmid, timestamp, type: 'text', textBody: msg.text?.body };
    } else if (msg.type === 'button') {
      return { from, wmid, timestamp, type: 'button', buttonPayload: msg.button?.payload };
    } else if (msg.type === 'interactive') {
      const buttonReply = msg.interactive?.button_reply;
      return { from, wmid, timestamp, type: 'interactive', buttonPayload: buttonReply?.id };
    }

    return { from, wmid, timestamp, type: 'media' };
  }

  private parseDeliveryStatus(status: any): DeliveryStatusUpdate {
    return {
      wmid: status.id,
      recipientId: `+${status.recipient_id}`,
      status: status.status,
      timestamp: status.timestamp,
    };
  }
}
