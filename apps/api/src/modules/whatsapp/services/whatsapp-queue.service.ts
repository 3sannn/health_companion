import { Injectable, Logger } from '@nestjs/common';

export interface QueuedMessageJob {
  id: string;
  to: string;
  payload: any;
  attempts: number;
  maxRetries: number;
  nextAttemptAt: Date;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED_DLQ';
}

@Injectable()
export class WhatsAppQueueService {
  private readonly logger = new Logger(WhatsAppQueueService.name);
  private queue: QueuedMessageJob[] = [];
  private dlq: QueuedMessageJob[] = [];

  enqueue(to: string, payload: any, maxRetries = 3): QueuedMessageJob {
    const job: QueuedMessageJob = {
      id: `job_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      to,
      payload,
      attempts: 0,
      maxRetries,
      nextAttemptAt: new Date(),
      status: 'PENDING',
    };
    this.queue.push(job);
    this.logger.log(`Enqueued WhatsApp message job ${job.id} for recipient ${to}`);
    return job;
  }

  async processPendingJobs(dispatchFn: (job: QueuedMessageJob) => Promise<boolean>): Promise<void> {
    const now = new Date();
    const readyJobs = this.queue.filter(
      (job) => job.status === 'PENDING' && job.nextAttemptAt <= now,
    );

    for (const job of readyJobs) {
      job.status = 'PROCESSING';
      job.attempts += 1;

      try {
        const success = await dispatchFn(job);
        if (success) {
          job.status = 'COMPLETED';
          this.logger.log(`Job ${job.id} dispatched successfully on attempt ${job.attempts}`);
        } else {
          this.handleJobFailure(job);
        }
      } catch (err: any) {
        this.logger.error(`Job ${job.id} failed attempt ${job.attempts}: ${err?.message || err}`);
        this.handleJobFailure(job);
      }
    }

    // Clean completed jobs
    this.queue = this.queue.filter((j) => j.status !== 'COMPLETED');
  }

  private handleJobFailure(job: QueuedMessageJob) {
    if (job.attempts >= job.maxRetries) {
      job.status = 'FAILED_DLQ';
      this.dlq.push(job);
      this.logger.error(`Job ${job.id} reached max retries (${job.maxRetries}). Moved to Dead-Letter Queue (DLQ).`);
    } else {
      job.status = 'PENDING';
      const backoffSeconds = Math.pow(2, job.attempts) * 2; // Exponential backoff: 4s, 8s, 16s...
      job.nextAttemptAt = new Date(Date.now() + backoffSeconds * 1000);
      this.logger.warn(`Job ${job.id} scheduled for retry #${job.attempts + 1} at ${job.nextAttemptAt.toISOString()}`);
    }
  }

  getQueueStats() {
    return {
      pending: this.queue.filter((j) => j.status === 'PENDING').length,
      processing: this.queue.filter((j) => j.status === 'PROCESSING').length,
      dlqCount: this.dlq.length,
    };
  }

  getDlqJobs(): QueuedMessageJob[] {
    return this.dlq;
  }
}
