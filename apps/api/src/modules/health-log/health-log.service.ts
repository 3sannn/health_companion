import { Injectable, Logger } from '@nestjs/common';
import { HealthLogRepository } from './health-log.repository';
import { CreateHealthLogDto, HealthMetricType } from './dtos/create-health-log.dto';
import { MorningCheckinDto } from './dtos/morning-checkin.dto';
import { EveningCheckinDto } from './dtos/evening-checkin.dto';
import { ProgressSummaryResponseDto } from './dtos/progress-summary-response.dto';
import { MetricType } from '@health-companion/database';

@Injectable()
export class HealthLogService {
  private readonly logger = new Logger(HealthLogService.name);

  constructor(private readonly repository: HealthLogRepository) {}

  async createLog(userId: string, dto: CreateHealthLogDto) {
    this.logger.log(`Creating health log for user ${userId} [Type: ${dto.metricType}]`);
    return this.repository.createLog(userId, {
      metricType: dto.metricType as unknown as MetricType,
      numericVal: dto.numericVal,
      secondaryVal: dto.secondaryVal,
      unit: dto.unit,
      notes: dto.notes,
    });
  }

  async submitMorningCheckin(userId: string, dto: MorningCheckinDto) {
    this.logger.log(`Submitting morning check-in for user ${userId}`);

    // Log Sleep
    await this.repository.createLog(userId, {
      metricType: MetricType.SLEEP,
      numericVal: dto.sleepHours,
      unit: 'hours',
      notes: dto.notes ? `Morning check-in: ${dto.notes}` : 'Morning check-in sleep log',
    });

    // Log Mood
    await this.repository.createLog(userId, {
      metricType: MetricType.MOOD,
      numericVal: dto.moodScore,
      unit: 'rating',
      notes: `Morning Mood Score: ${dto.moodScore}/5`,
    });

    // Log Weight if provided
    if (dto.weightKg !== undefined) {
      await this.repository.createLog(userId, {
        metricType: MetricType.WEIGHT,
        numericVal: dto.weightKg,
        unit: 'kg',
      });
    }

    // Record Morning Check-in Event
    return this.repository.createLog(userId, {
      metricType: MetricType.CHECKIN_MORNING,
      numericVal: 1,
      unit: 'completed',
      notes: dto.notes,
    });
  }

  async submitEveningCheckin(userId: string, dto: EveningCheckinDto) {
    this.logger.log(`Submitting evening check-in for user ${userId}`);

    // Log Hydration
    await this.repository.createLog(userId, {
      metricType: MetricType.HYDRATION,
      numericVal: dto.waterIntakeMl,
      unit: 'mL',
      notes: dto.notes ? `Evening check-in: ${dto.notes}` : 'Evening check-in hydration log',
    });

    // Log Exercise
    await this.repository.createLog(userId, {
      metricType: MetricType.EXERCISE,
      numericVal: dto.exerciseMins,
      unit: 'mins',
      notes: `Evening Exercise: ${dto.exerciseMins} mins`,
    });

    // Log Evening Mood
    await this.repository.createLog(userId, {
      metricType: MetricType.MOOD,
      numericVal: dto.moodScore,
      unit: 'rating',
      notes: `Evening Mood Score: ${dto.moodScore}/5`,
    });

    // Record Evening Check-in Event
    return this.repository.createLog(userId, {
      metricType: MetricType.CHECKIN_EVENING,
      numericVal: 1,
      unit: 'completed',
      notes: dto.notes,
    });
  }

  async getUserLogs(userId: string, metricType?: HealthMetricType, limit?: number) {
    return this.repository.findLogsByUser(userId, {
      metricType: metricType ? (metricType as unknown as MetricType) : undefined,
      limit,
    });
  }

  async getProgressSummary(userId: string): Promise<ProgressSummaryResponseDto> {
    const todayLogs = await this.repository.findLogsForToday(userId);
    const streak = await this.repository.getStreak(userId);

    let waterIntakeMl = 0;
    let sleepHours = 0;
    let exerciseMins = 0;
    let weightKg: number | null = null;
    let latestMoodScore: number | null = null;
    let morningCheckinCompleted = false;
    let eveningCheckinCompleted = false;

    for (const log of todayLogs) {
      const num = log.numericVal ? Number(log.numericVal) : 0;

      if (log.metricType === MetricType.HYDRATION) {
        waterIntakeMl += num;
      } else if (log.metricType === MetricType.SLEEP) {
        sleepHours = num;
      } else if (log.metricType === MetricType.EXERCISE) {
        exerciseMins += num;
      } else if (log.metricType === MetricType.WEIGHT) {
        weightKg = num;
      } else if (log.metricType === MetricType.MOOD) {
        latestMoodScore = num;
      } else if (log.metricType === MetricType.CHECKIN_MORNING) {
        morningCheckinCompleted = true;
      } else if (log.metricType === MetricType.CHECKIN_EVENING) {
        eveningCheckinCompleted = true;
      }
    }

    // Deterministic Health Score Index Calculation (No AI)
    let healthScore = 70;
    if (morningCheckinCompleted) healthScore += 10;
    if (eveningCheckinCompleted) healthScore += 10;
    if (waterIntakeMl >= 2000) healthScore += 5;
    if (sleepHours >= 7) healthScore += 5;
    healthScore = Math.min(100, healthScore);

    return {
      todayProgress: {
        waterIntakeMl,
        waterGoalMl: 2500,
        sleepHours,
        exerciseMins,
        weightKg,
        latestMoodScore,
        morningCheckinCompleted,
        eveningCheckinCompleted,
      },
      streak: {
        currentStreak: streak?.currentStreak || 0,
        longestStreak: streak?.longestStreak || 0,
        lastLoggedAt: streak?.lastLoggedAt || null,
      },
      healthScore,
    };
  }
}
