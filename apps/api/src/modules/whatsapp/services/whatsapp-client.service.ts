import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { WhatsAppQueueService } from './whatsapp-queue.service';

@Injectable()
export class WhatsAppClientService {
  private readonly logger = new Logger(WhatsAppClientService.name);
  private readonly accessToken: string;
  private readonly phoneNumberId: string;
  private readonly graphApiUrl = 'https://graph.facebook.com/v21.0';

  constructor(
    private readonly configService: ConfigService,
    private readonly queueService: WhatsAppQueueService,
  ) {
    this.accessToken = this.configService.get<string>('WHATSAPP_ACCESS_TOKEN') || 'mock_access_token';
    this.phoneNumberId = this.configService.get<string>('WHATSAPP_PHONE_NUMBER_ID') || 'mock_phone_number_id';
  }

  async sendTextMessage(to: string, body: string): Promise<{ wmid: string; status: string }> {
    const cleanTo = to.replace('+', '');
    const payload = {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: cleanTo,
      type: 'text',
      text: { preview_url: false, body },
    };

    const job = this.queueService.enqueue(to, payload);
    this.logger.log(`Dispatching text message to ${to} (Job ID: ${job.id})`);

    return this.dispatchToMetaGraphApi(payload);
  }

  async sendTemplateMessage(
    to: string,
    templateName: string,
    languageCode = 'en_US',
    parameters: string[] = [],
  ): Promise<{ wmid: string; status: string }> {
    const cleanTo = to.replace('+', '');
    const payload = {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: cleanTo,
      type: 'template',
      template: {
        name: templateName,
        language: { code: languageCode },
        components: parameters.length > 0
          ? [
              {
                type: 'body',
                parameters: parameters.map((val) => ({ type: 'text', text: val })),
              },
            ]
          : [],
      },
    };

    const job = this.queueService.enqueue(to, payload);
    this.logger.log(`Dispatching template message (${templateName}) to ${to} (Job ID: ${job.id})`);

    return this.dispatchToMetaGraphApi(payload);
  }

  private async dispatchToMetaGraphApi(payload: any): Promise<{ wmid: string; status: string }> {
    try {
      if (this.accessToken === 'mock_access_token') {
        const mockWmid = `wmid.hb.${Date.now()}.${Math.random().toString(36).substring(7)}`;
        this.logger.log(`[Mock Graph API] Message sent successfully. Assigned WMID: ${mockWmid}`);
        return { wmid: mockWmid, status: 'sent' };
      }

      const response = await fetch(`${this.graphApiUrl}/${this.phoneNumberId}/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Meta Graph API returned HTTP ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      const wmid = data?.messages?.[0]?.id || `wmid.${Date.now()}`;
      return { wmid, status: 'sent' };
    } catch (err: any) {
      this.logger.error(`Failed to post message to Meta Graph API: ${err?.message || err}`);
      throw err;
    }
  }
}
