import { Injectable } from '@nestjs/common';
import { prisma, MedicationSchedule, User } from '@health-companion/database';

@Injectable()
export class ReminderRepository {
  async createSchedule(userId: string, data: {
    medicationName: string;
    dosage: string;
    cronExpression: string;
    isEnabled?: boolean;
  }): Promise<MedicationSchedule> {
    return prisma.medicationSchedule.create({
      data: {
        userId,
        medicationName: data.medicationName,
        dosage: data.dosage,
        cronExpression: data.cronExpression,
        isEnabled: data.isEnabled ?? true,
      },
    });
  }

  async findSchedulesByUserId(userId: string): Promise<MedicationSchedule[]> {
    return prisma.medicationSchedule.findMany({
      where: {
        userId,
        deletedAt: null,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findScheduleById(id: string): Promise<MedicationSchedule | null> {
    return prisma.medicationSchedule.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });
  }

  async updateSchedule(id: string, data: Partial<MedicationSchedule>): Promise<MedicationSchedule> {
    return prisma.medicationSchedule.update({
      where: { id },
      data,
    });
  }

  async softDeleteSchedule(id: string): Promise<MedicationSchedule> {
    return prisma.medicationSchedule.update({
      where: { id },
      data: {
        isEnabled: false,
        deletedAt: new Date(),
      },
    });
  }

  async findActiveUsersWithReminders(): Promise<(User & { medicationSchedules: MedicationSchedule[] })[]> {
    return prisma.user.findMany({
      where: {
        isActive: true,
        deletedAt: null,
      },
      include: {
        medicationSchedules: {
          where: {
            isEnabled: true,
            deletedAt: null,
          },
        },
      },
    });
  }
}
