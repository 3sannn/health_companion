import { Injectable, Logger } from '@nestjs/common';
import { prisma } from '@health-companion/database';

export interface UserHealthContext {
  userId: string;
  fullName: string;
  timeZone: string;
  conditions: string[];
  allergies: string[];
  activeMedications: string[];
  recentVitalsSummary: string;
}

@Injectable()
export class ContextManagerService {
  private readonly logger = new Logger(ContextManagerService.name);

  async buildUserContext(userId: string): Promise<UserHealthContext> {
    this.logger.log(`Building health context payload for user ${userId}`);

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        medicationSchedules: {
          where: { isEnabled: true, deletedAt: null },
        },
        healthLogs: {
          take: 10,
          orderBy: { recordedAt: 'desc' },
        },
      },
    });

    if (!user) {
      return {
        userId,
        fullName: 'Health Companion User',
        timeZone: 'UTC',
        conditions: ['General Wellness'],
        allergies: [],
        activeMedications: [],
        recentVitalsSummary: 'No recent vitals logged.',
      };
    }

    const healthInfo = (user.healthInfo as any) || {};
    const conditions = healthInfo.conditions || ['General Wellness'];
    const allergies = healthInfo.allergies || [];
    const activeMedications = user.medicationSchedules.map(
      (m) => `${m.medicationName} (${m.dosage})`,
    );

    const logsSummaryParts: string[] = [];
    for (const log of user.healthLogs) {
      if (log.numericVal) {
        logsSummaryParts.push(
          `${log.metricType}: ${log.numericVal}${log.secondaryVal ? '/' + log.secondaryVal : ''} ${log.unit}`,
        );
      }
    }

    return {
      userId,
      fullName: user.fullName || 'Health Companion User',
      timeZone: user.timeZone || 'UTC',
      conditions,
      allergies,
      activeMedications,
      recentVitalsSummary:
        logsSummaryParts.length > 0 ? logsSummaryParts.join('; ') : 'No recent vitals logged.',
    };
  }
}
