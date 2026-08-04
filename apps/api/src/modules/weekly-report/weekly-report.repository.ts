import { Injectable } from '@nestjs/common';
import { prisma, HealthLog, User, AiWeeklyDigest } from '@health-companion/database';

@Injectable()
export class WeeklyReportRepository {
  async findUserWithWeeklyLogs(userId: string): Promise<{
    user: User | null;
    logs: HealthLog[];
    currentStreak: number;
  }> {
    const startOfWeek = new Date();
    startOfWeek.setDate(startOfWeek.getDate() - 7);

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        habitStreak: true,
      },
    });

    const logs = await prisma.healthLog.findMany({
      where: {
        userId,
        recordedAt: { gte: startOfWeek },
      },
      orderBy: { recordedAt: 'desc' },
    });

    return {
      user,
      logs,
      currentStreak: user?.habitStreak?.currentStreak || 0,
    };
  }

  async storeWeeklyDigest(data: {
    userId: string;
    weekStartDate: Date;
    digestSummary: string;
  }): Promise<AiWeeklyDigest> {
    return prisma.aiWeeklyDigest.create({
      data: {
        userId: data.userId,
        weekStartDate: data.weekStartDate,
        digestSummary: data.digestSummary,
        disclaimerAppended: true,
      },
    });
  }

  async getLatestWeeklyDigest(userId: string): Promise<AiWeeklyDigest | null> {
    return prisma.aiWeeklyDigest.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
