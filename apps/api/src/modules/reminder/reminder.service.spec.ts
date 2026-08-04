import { NotFoundException } from '@nestjs/common';
import { ReminderService } from './reminder.service';
import { ReminderRepository } from './reminder.repository';
import { ReminderSchedulerService } from './services/reminder-scheduler.service';
import { ReminderProcessor } from './reminder.processor';
import { ReminderQueueService } from './services/reminder-queue.service';

describe('ReminderService & Scheduler Unit Tests', () => {
  let reminderService: ReminderService;
  let mockRepository: jest.Mocked<Partial<ReminderRepository>>;
  let mockSchedulerService: jest.Mocked<Partial<ReminderSchedulerService>>;
  let mockProcessor: jest.Mocked<Partial<ReminderProcessor>>;
  let queueService: ReminderQueueService;

  const mockSchedule = {
    id: 'sched-123',
    userId: 'user-123',
    medicationName: 'Metformin',
    dosage: '500mg',
    cronExpression: '0 8 * * *',
    isEnabled: true,
    createdAt: new Date('2026-08-04T10:00:00.000Z'),
    updatedAt: new Date('2026-08-04T10:00:00.000Z'),
    deletedAt: null,
  };

  beforeEach(() => {
    mockRepository = {
      createSchedule: jest.fn(),
      findSchedulesByUserId: jest.fn(),
      findScheduleById: jest.fn(),
      updateSchedule: jest.fn(),
      softDeleteSchedule: jest.fn(),
      findActiveUsersWithReminders: jest.fn(),
    };

    mockSchedulerService = {
      executeSchedulerTick: jest.fn(),
    };

    mockProcessor = {
      processPendingReminders: jest.fn(),
    };

    queueService = new ReminderQueueService();

    reminderService = new ReminderService(
      mockRepository as ReminderRepository,
      mockSchedulerService as ReminderSchedulerService,
      mockProcessor as ReminderProcessor,
      queueService,
    );
  });

  it('should create a medication schedule', async () => {
    mockRepository.createSchedule!.mockResolvedValue(mockSchedule as any);

    const result = await reminderService.createSchedule('user-123', {
      medicationName: 'Metformin',
      dosage: '500mg',
      cronExpression: '0 8 * * *',
    });

    expect(mockRepository.createSchedule).toHaveBeenCalledWith('user-123', {
      medicationName: 'Metformin',
      dosage: '500mg',
      cronExpression: '0 8 * * *',
      isEnabled: true,
    });
    expect(result.medicationName).toEqual('Metformin');
  });

  it('should list schedules for user', async () => {
    mockRepository.findSchedulesByUserId!.mockResolvedValue([mockSchedule] as any);

    const result = await reminderService.getUserSchedules('user-123');

    expect(result.length).toEqual(1);
    expect(result[0].medicationName).toEqual('Metformin');
  });

  it('should throw NotFoundException on updating non-existent schedule', async () => {
    mockRepository.findScheduleById!.mockResolvedValue(null);

    await expect(
      reminderService.updateSchedule('user-123', 'missing-id', { medicationName: 'Lisinopril' }),
    ).rejects.toThrow(NotFoundException);
  });

  it('should trigger scheduler tick and processor execution', async () => {
    mockSchedulerService.executeSchedulerTick!.mockResolvedValue({ enqueuedJobsCount: 2 });
    mockProcessor.processPendingReminders!.mockResolvedValue({ processed: 2, failures: 0 });

    const result = await reminderService.triggerSchedulerTick();

    expect(result.enqueuedJobsCount).toEqual(2);
    expect(result.processed).toEqual(2);
    expect(result.failures).toEqual(0);
  });
});
