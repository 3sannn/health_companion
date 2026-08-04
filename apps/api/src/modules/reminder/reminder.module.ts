import { Module } from '@nestjs/common';
import { ReminderController } from './reminder.controller';
import { ReminderService } from './reminder.service';
import { ReminderRepository } from './reminder.repository';
import { ReminderQueueService } from './services/reminder-queue.service';
import { ReminderSchedulerService } from './services/reminder-scheduler.service';
import { ReminderProcessor } from './reminder.processor';
import { WhatsAppModule } from '../whatsapp/whatsapp.module';

@Module({
  imports: [WhatsAppModule],
  controllers: [ReminderController],
  providers: [
    ReminderService,
    ReminderRepository,
    ReminderQueueService,
    ReminderSchedulerService,
    ReminderProcessor,
  ],
  exports: [
    ReminderService,
    ReminderRepository,
    ReminderQueueService,
    ReminderSchedulerService,
  ],
})
export class ReminderModule {}
