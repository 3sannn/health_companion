import { Injectable, Logger } from '@nestjs/common';

export type ReminderJobType = 'MORNING_DIGEST' | 'EVENING_DIGEST' | 'MEDICATION_ALARM' | 'MISSED_LOG_CHECK';

export interface ReminderJobPayload {
  id: string;
  userId: string;
  phoneNumber: string;
  type: ReminderJobType;
  medicationName?: string;
  dosage?: string;
  scheduledTime: Date;
  attempts: number;
  maxRetries: number;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED_DLQ';
}

@Injectable()
export class ReminderQueueService {
  private readonly logger = new Logger(ReminderQueueService.name);
  private reminderQueue: ReminderJobPayload[] = [];
  private retryQueue: ReminderJobPayload[] = [];
  private failureDlq: ReminderJobPayload[] = [];

  enqueueReminder(
    userId: string,
    phoneNumber: string,
    type: ReminderJobType,
    extra: { medicationName?: string; dosage?: string } = {},
    maxRetries = 3,
  ): ReminderJobPayload {
    const job: ReminderJobPayload = {
      id: `rem_${type}_${userId}_${Date.now()}`,
      userId,
      phoneNumber,
      type,
      medicationName: extra.medicationName,
      dosage: extra.dosage,
      scheduledTime: new Date(),
      attempts: 0,
      maxRetries,
      status: 'PENDING',
    };

    this.reminderQueue.push(job);
    this.logger.log(`Enqueued ${type} reminder job (${job.id}) for user ${userId}`);
    return job;
  }

  async processQueue(
    dispatchFn: (job: ReminderJobPayload) => Promise<boolean>,
  ): Promise<{ processed: number; failures: number }> {
    let processed = 0;
    let failures = 0;

    const pendingJobs = [...this.reminderQueue.filter((j) => j.status === 'PENDING')];

    for (const job of pendingJobs) {
      job.status = 'PROCESSING';
      job.attempts += 1;

      try {
        const success = await dispatchFn(job);
        if (success) {
          job.status = 'COMPLETED';
          processed += 1;
          this.logger.log(`Job ${job.id} completed successfully`);
        } else {
          this.handleFailure(job);
          failures += 1;
        }
      } catch (err: any) {
        this.logger.error(`Error processing job ${job.id}: ${err?.message || err}`);
        this.handleFailure(job);
        failures += 1;
      }
    }

    // Clean up completed jobs
    this.reminderQueue = this.reminderQueue.filter((j) => j.status !== 'COMPLETED');
    return { processed, failures };
  }

  private handleFailure(job: ReminderJobPayload) {
    if (job.attempts >= job.maxRetries) {
      job.status = 'FAILED_DLQ';
      this.failureDlq.push(job);
      this.logger.error(`Job ${job.id} failed after ${job.attempts} attempts. Moved to failure-dlq.`);
    } else {
      job.status = 'PENDING';
      this.retryQueue.push(job);
      this.logger.warn(`Job ${job.id} failed attempt ${job.attempts}/${job.maxRetries}. Pushed to retry-queue.`);
    }
  }

  getStats() {
    return {
      reminderQueueLength: this.reminderQueue.filter((j) => j.status === 'PENDING').length,
      retryQueueLength: this.retryQueue.length,
      failureDlqLength: this.failureDlq.length,
    };
  }

  getDlqJobs(): ReminderJobPayload[] {
    return this.failureDlq;
  }
}
