import { Worker } from 'bullmq';
import IORedis from 'ioredis';

import { APP_NAME } from '@health-companion/shared';

const REDIS_URL = process.env.REDIS_URL;

if (!REDIS_URL) {
  throw new Error('REDIS_URL environment variable is required');
}

const connection = new IORedis(REDIS_URL, {
  maxRetriesPerRequest: null,
});

const QUEUE_NAME = 'reminders';

const worker = new Worker(
  QUEUE_NAME,
  async (_job) => {
    // Reminder job handlers will be implemented in Phase 6 (SchedulerModule).
    return { processed: false };
  },
  {
    connection,
    concurrency: 5,
  },
);

worker.on('ready', () => {
  console.log(`[${APP_NAME}] Reminders worker ready (queue: ${QUEUE_NAME})`);
});

worker.on('failed', (job, error) => {
  console.error(`[${APP_NAME}] Job ${job?.id ?? 'unknown'} failed:`, error.message);
});

async function shutdown(signal: string): Promise<void> {
  console.log(`[${APP_NAME}] Received ${signal}, shutting down reminders worker...`);
  await worker.close();
  await connection.quit();
  process.exit(0);
}

process.on('SIGINT', () => {
  void shutdown('SIGINT');
});

process.on('SIGTERM', () => {
  void shutdown('SIGTERM');
});
