import { Injectable } from '@nestjs/common';
import { prisma, HealthLog, HabitStreak, MetricType } from '@health-companion/database';

@Injectable()
export class HealthLogRepository {
  async createLog(userId: string, data: {
    metricType: MetricType;
    numericVal?: number;
    secondaryVal?: number;
    unit: string;
    notes?: string;
  }): Promise<HealthLog> {
    const log = await prisma.healthLog.create({
      data: {
        userId,
        metricType: data.metricType,
        numericVal: data.numericVal !== undefined ? data.numericVal : null,
        secondaryVal: data.secondaryVal !== undefined ? data.secondaryVal : null,
        unit: data.unit,
        notes: data.notes || null,
      },
    });

    await this.updateUserStreak(userId);
    return log;
  }

  async findLogsByUser(
    userId: string,
    options: { metricType?: MetricType; limit?: number } = {},
  ): Promise<HealthLog[]> {
    return prisma.healthLog.findMany({
      where: {
        userId,
        ...(options.metricType && { metricType: options.metricType }),
      },
      orderBy: { recordedAt: 'desc' },
      take: options.limit || 50,
    });
  }

  async findLogsForToday(userId: string): Promise<HealthLog[]> {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    return prisma.healthLog.findMany({
      where: {
        userId,
        recordedAt: { gte: startOfDay },
      },
      orderBy: { recordedAt: 'desc' },
    });
  }

  async getStreak(userId: string): Promise<HabitStreak | null> {
    return prisma.habitStreak.findUnique({
      where: { userId },
    });
  }

  async updateUserStreak(userId: string): Promise<HabitStreak> {
    const existing = await prisma.habitStreak.findUnique({
      where: { userId },
    });

    const now = new Date();
    if (!existing) {
      return prisma.habitStreak.create({
        data: {
          userId,
          currentStreak: 1,
          longestStreak: 1,
          lastLoggedAt: now,
        },
      });
    }

    const lastLogged = existing.lastLoggedAt ? new Date(existing.lastLoggedAt) : null;
    let newStreak = existing.currentStreak;

    if (!lastLogged) {
      newStreak = 1;
    } else {
      const diffHours = Math.abs(now.getTime() - lastLogged.getTime()) / (1000 * 60 * 60);
      if (diffHours >= 24 && diffHours <= 48) {
        newStreak += 1;
      } else if (diffHours > 48) {
        newStreak = 1; // Reset streak if missed more than 1 day
      }
    }

    const newLongest = Math.max(existing.longestStreak, newStreak);

    return prisma.habitStreak.update({
      where: { userId },
      data: {
        currentStreak: newStreak,
        longestStreak: newLongest,
        lastLoggedAt: now,
      },
    });
  }
}
