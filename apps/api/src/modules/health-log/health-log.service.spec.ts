import { HealthLogService } from './health-log.service';
import { HealthLogRepository } from './health-log.repository';
import { MetricType } from '@health-companion/database';

describe('HealthLogService Unit Tests', () => {
  let service: HealthLogService;
  let mockRepository: jest.Mocked<Partial<HealthLogRepository>>;

  const mockLog = {
    id: 'log-123',
    userId: 'user-123',
    metricType: MetricType.HYDRATION,
    numericVal: 500 as any,
    secondaryVal: null,
    unit: 'mL',
    notes: 'Drank water',
    recordedAt: new Date('2026-08-04T10:00:00.000Z'),
  };

  beforeEach(() => {
    mockRepository = {
      createLog: jest.fn(),
      findLogsByUser: jest.fn(),
      findLogsForToday: jest.fn(),
      getStreak: jest.fn(),
      updateUserStreak: jest.fn(),
    };

    service = new HealthLogService(mockRepository as HealthLogRepository);
  });

  it('should create an individual health log', async () => {
    mockRepository.createLog!.mockResolvedValue(mockLog as any);

    const result = await service.createLog('user-123', {
      metricType: 'HYDRATION' as any,
      numericVal: 500,
      unit: 'mL',
      notes: 'Drank water',
    });

    expect(mockRepository.createLog).toHaveBeenCalledWith('user-123', {
      metricType: MetricType.HYDRATION,
      numericVal: 500,
      secondaryVal: undefined,
      unit: 'mL',
      notes: 'Drank water',
    });
    expect(result.id).toEqual('log-123');
  });

  it('should process Morning Check-in and log Sleep, Mood, Weight, and Event', async () => {
    mockRepository.createLog!.mockResolvedValue(mockLog as any);

    await service.submitMorningCheckin('user-123', {
      sleepHours: 7.5,
      moodScore: 4,
      weightKg: 74.5,
      notes: 'Rested well',
    });

    expect(mockRepository.createLog).toHaveBeenCalledTimes(4);
  });

  it('should process Evening Check-in and log Hydration, Exercise, Mood, and Event', async () => {
    mockRepository.createLog!.mockResolvedValue(mockLog as any);

    await service.submitEveningCheckin('user-123', {
      waterIntakeMl: 2500,
      exerciseMins: 45,
      moodScore: 5,
      notes: 'Great workout',
    });

    expect(mockRepository.createLog).toHaveBeenCalledTimes(4);
  });

  it('should compute progress summary and health score for dashboard', async () => {
    mockRepository.findLogsForToday!.mockResolvedValue([
      { metricType: MetricType.HYDRATION, numericVal: 2500 as any },
      { metricType: MetricType.SLEEP, numericVal: 7.5 as any },
      { metricType: MetricType.CHECKIN_MORNING, numericVal: 1 as any },
      { metricType: MetricType.CHECKIN_EVENING, numericVal: 1 as any },
    ] as any);

    mockRepository.getStreak!.mockResolvedValue({
      id: 'streak-123',
      userId: 'user-123',
      currentStreak: 14,
      longestStreak: 21,
      lastLoggedAt: new Date(),
      updatedAt: new Date(),
    });

    const summary = await service.getProgressSummary('user-123');

    expect(summary.todayProgress.waterIntakeMl).toEqual(2500);
    expect(summary.todayProgress.sleepHours).toEqual(7.5);
    expect(summary.todayProgress.morningCheckinCompleted).toBe(true);
    expect(summary.todayProgress.eveningCheckinCompleted).toBe(true);
    expect(summary.streak.currentStreak).toEqual(14);
    expect(summary.healthScore).toBeGreaterThanOrEqual(90);
  });
});
