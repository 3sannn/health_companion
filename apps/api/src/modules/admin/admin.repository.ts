import { Injectable } from '@nestjs/common';
import { prisma, User, Subscription, Invoice, FeatureFlag } from '@health-companion/database';

@Injectable()
export class AdminRepository {
  async getSystemOverviewCounts() {
    const [totalUsers, activeUsers, activePaidSubs, totalInvoices, activeFamilies] = await Promise.all([
      prisma.user.count({ where: { deletedAt: null } }),
      prisma.user.count({ where: { isActive: true, deletedAt: null } }),
      prisma.subscription.count({ where: { planStatus: { in: ['PRO', 'FAMILY'] }, billingStatus: 'ACTIVE' } }),
      prisma.invoice.findMany({ where: { status: 'PAID' } }),
      prisma.familyGroup.count(),
    ]);

    const totalRevenueUsd = totalInvoices.reduce((sum, inv) => sum + Number(inv.amountPaid), 0);

    return {
      totalUsers,
      activeUsers,
      activePaidSubscriptions: activePaidSubs,
      totalInvoicesPaid: totalInvoices.length,
      totalRevenueUsd,
      activeFamilyGroups: activeFamilies,
    };
  }

  async findUsers(page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where: { deletedAt: null },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          phoneNumber: true,
          fullName: true,
          role: true,
          isActive: true,
          timeZone: true,
          createdAt: true,
        },
      }),
      prisma.user.count({ where: { deletedAt: null } }),
    ]);

    return { users, total, page, limit };
  }

  async updateUserRoleAndStatus(userId: string, data: { isActive?: boolean; role?: string }): Promise<User> {
    return prisma.user.update({
      where: { id: userId },
      data,
    });
  }

  async findSubscriptions() {
    return prisma.subscription.findMany({
      take: 50,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { fullName: true, phoneNumber: true } },
      },
    });
  }

  async findInvoices() {
    return prisma.invoice.findMany({
      take: 50,
      orderBy: { paidAt: 'desc' },
      include: {
        subscription: {
          include: { user: { select: { fullName: true, phoneNumber: true } } },
        },
      },
    });
  }

  async findAllFeatureFlags(): Promise<FeatureFlag[]> {
    return prisma.featureFlag.findMany({
      orderBy: { key: 'asc' },
    });
  }

  async upsertFeatureFlag(key: string, description: string, isEnabled: boolean): Promise<FeatureFlag> {
    return prisma.featureFlag.upsert({
      where: { key },
      update: { isEnabled },
      create: { key, description, isEnabled },
    });
  }
}
