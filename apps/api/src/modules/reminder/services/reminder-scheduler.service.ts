import { Injectable, Logger } from '@nestjs/common';
import { ReminderRepository } from '../reminder.repository';
import { ReminderQueueService } from './reminder-queue.service';

@Injectable()
export class ReminderSchedulerService {
  private readonly logger = new Logger(ReminderSchedulerService.name);

  constructor(
    private readonly reminderRepository: ReminderRepository,
    private readonly queueService: ReminderQueueService,
  ) {}

  async executeSchedulerTick(): Promise<{ enqueuedJobsCount: number }> {
    this.logger.log('Executing Reminder Engine scheduler tick...');
    const users = await this.reminderRepository.findActiveUsersWithReminders();
    let count = 0;

    const currentUtcDate = new Date();

    for (const user of users) {
      const userTimeZone = user.timeZone || 'UTC';
      const localHour = this.getUserLocalHour(currentUtcDate, userTimeZone);

      // 1. Check Morning Digest (08:00 AM Local Time)
      if (localHour === 8) {
        this.queueService.enqueueReminder(user.id, user.phoneNumber, 'MORNING_DIGEST');
        count += 1;
      }

      // 2. Check Evening Digest (08:00 PM Local Time)
      if (localHour === 20) {
        this.queueService.enqueueReminder(user.id, user.phoneNumber, 'EVENING_DIGEST');
        count += 1;
      }

      // 3. Check Medication Schedules
      for (const schedule of user.medicationSchedules) {
        if (this.shouldTriggerSchedule(schedule.cronExpression, localHour)) {
          this.queueService.enqueueReminder(
            user.id,
            user.phoneNumber,
            'MEDICATION_ALARM',
            {
              medicationName: schedule.medicationName,
              dosage: schedule.dosage,
            },
          );
          count += 1;
        }
      }
    }

    this.logger.log(`Scheduler tick completed. Enqueued ${count} reminder jobs.`);
    return { enqueuedJobsCount: count };
  }

  private getUserLocalHour(utcDate: Date, timeZone: string): number {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone,
        hour: 'numeric',
        hour12: false,
      });
      const hourStr = formatter.format(utcDate);
      return parseInt(hourStr, 10);
    } catch {
      return utcDate.getUTCHours();
    }
  }

  private shouldTriggerSchedule(cronExpr: string, currentLocalHour: number): boolean {
    // Basic cron parsing helper: "0 8 * * *" -> triggers at hour 8
    const parts = cronExpr.split(' ');
    if (parts.length >= 2) {
      const hourPart = parseInt(parts[1], 10);
      if (!isNaN(hourPart)) {
        return hourPart === currentLocalHour;
      }
    }
    return true; // Fallback default trigger
  }
}
