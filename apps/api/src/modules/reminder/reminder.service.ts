import { Injectable, NotFoundException } from '@nestjs/common';
import { ReminderRepository } from './reminder.repository';
import { ReminderSchedulerService } from './services/reminder-scheduler.service';
import { ReminderProcessor } from './reminder.processor';
import { ReminderQueueService } from './services/reminder-queue.service';
import { CreateScheduleDto } from './dtos/create-schedule.dto';
import { UpdateScheduleDto } from './dtos/update-schedule.dto';
import { ScheduleResponseDto } from './dtos/schedule-response.dto';

@Injectable()
export class ReminderService {
  constructor(
    private readonly repository: ReminderRepository,
    private readonly schedulerService: ReminderSchedulerService,
    private readonly processor: ReminderProcessor,
    private readonly queueService: ReminderQueueService,
  ) {}

  async createSchedule(userId: string, dto: CreateScheduleDto): Promise<ScheduleResponseDto> {
    const schedule = await this.repository.createSchedule(userId, {
      medicationName: dto.medicationName,
      dosage: dto.dosage,
      cronExpression: dto.cronExpression,
      isEnabled: dto.isEnabled,
    });
    return this.mapToDto(schedule);
  }

  async getUserSchedules(userId: string): Promise<ScheduleResponseDto[]> {
    const schedules = await this.repository.findSchedulesByUserId(userId);
    return schedules.map(this.mapToDto);
  }

  async updateSchedule(userId: string, scheduleId: string, dto: UpdateScheduleDto): Promise<ScheduleResponseDto> {
    const existing = await this.repository.findScheduleById(scheduleId);
    if (!existing || existing.userId !== userId) {
      throw new NotFoundException('Medication schedule not found');
    }

    const updated = await this.repository.updateSchedule(scheduleId, {
      ...(dto.medicationName !== undefined && { medicationName: dto.medicationName }),
      ...(dto.dosage !== undefined && { dosage: dto.dosage }),
      ...(dto.cronExpression !== undefined && { cronExpression: dto.cronExpression }),
      ...(dto.isEnabled !== undefined && { isEnabled: dto.isEnabled }),
    });

    return this.mapToDto(updated);
  }

  async deleteSchedule(userId: string, scheduleId: string): Promise<{ success: boolean }> {
    const existing = await this.repository.findScheduleById(scheduleId);
    if (!existing || existing.userId !== userId) {
      throw new NotFoundException('Medication schedule not found');
    }

    await this.repository.softDeleteSchedule(scheduleId);
    return { success: true };
  }

  async triggerSchedulerTick(): Promise<{ enqueuedJobsCount: number; processed: number; failures: number }> {
    const tickResult = await this.schedulerService.executeSchedulerTick();
    const processResult = await this.processor.processPendingReminders();
    return {
      enqueuedJobsCount: tickResult.enqueuedJobsCount,
      processed: processResult.processed,
      failures: processResult.failures,
    };
  }

  getQueueStats() {
    return this.queueService.getStats();
  }

  private mapToDto(schedule: any): ScheduleResponseDto {
    return {
      id: schedule.id,
      userId: schedule.userId,
      medicationName: schedule.medicationName,
      dosage: schedule.dosage,
      cronExpression: schedule.cronExpression,
      isEnabled: schedule.isEnabled,
      createdAt: schedule.createdAt,
      updatedAt: schedule.updatedAt,
    };
  }
}
