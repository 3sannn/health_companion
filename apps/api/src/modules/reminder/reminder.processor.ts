import { Injectable, Logger } from '@nestjs/common';
import { ReminderQueueService, ReminderJobPayload } from './services/reminder-queue.service';
import { WhatsAppService } from '../whatsapp/whatsapp.service';

@Injectable()
export class ReminderProcessor {
  private readonly logger = new Logger(ReminderProcessor.name);

  constructor(
    private readonly queueService: ReminderQueueService,
    private readonly whatsappService: WhatsAppService,
  ) {}

  async processPendingReminders(): Promise<{ processed: number; failures: number }> {
    this.logger.log('Reminder Processor starting job execution batch...');
    return this.queueService.processQueue(async (job: ReminderJobPayload) => {
      return this.dispatchJob(job);
    });
  }

  private async dispatchJob(job: ReminderJobPayload): Promise<boolean> {
    try {
      if (job.type === 'MORNING_DIGEST') {
        await this.whatsappService.sendTemplateMessage({
          to: job.phoneNumber,
          templateName: 'daily_morning_digest',
          languageCode: 'en_US',
          parameters: ['User'],
        });
      } else if (job.type === 'EVENING_DIGEST') {
        await this.whatsappService.sendTemplateMessage({
          to: job.phoneNumber,
          templateName: 'daily_evening_checkin',
          languageCode: 'en_US',
          parameters: ['User'],
        });
      } else if (job.type === 'MEDICATION_ALARM') {
        await this.whatsappService.sendTemplateMessage({
          to: job.phoneNumber,
          templateName: 'daily_medication_reminder',
          languageCode: 'en_US',
          parameters: ['User', job.medicationName || 'Medication', job.dosage || 'Standard'],
        });
      } else {
        await this.whatsappService.sendTextMessage({
          to: job.phoneNumber,
          body: `Hi! Friendly check-in for your health logs today.`,
        });
      }
      return true;
    } catch (err: any) {
      this.logger.error(`Failed to dispatch reminder job ${job.id}: ${err?.message || err}`);
      return false;
    }
  }
}
