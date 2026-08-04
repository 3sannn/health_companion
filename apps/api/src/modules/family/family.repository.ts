import { Injectable } from '@nestjs/common';
import { prisma, FamilyGroup, FamilyMember, FamilyInvite, FamilyChallenge } from '@health-companion/database';

@Injectable()
export class FamilyRepository {
  async createFamilyGroup(ownerId: string, name: string): Promise<FamilyGroup> {
    const group = await prisma.familyGroup.create({
      data: {
        name,
        ownerId,
      },
    });

    // Automatically add owner as OWNER member
    await prisma.familyMember.create({
      data: {
        familyGroupId: group.id,
        userId: ownerId,
        role: 'OWNER',
      },
    });

    return group;
  }

  async findFamilyGroupById(id: string): Promise<FamilyGroup | null> {
    return prisma.familyGroup.findUnique({
      where: { id },
      include: {
        members: {
          include: {
            user: {
              include: { habitStreak: true },
            },
          },
        },
        challenges: {
          where: { status: 'ACTIVE' },
        },
      },
    });
  }

  async findUserFamilyMembership(userId: string): Promise<FamilyMember | null> {
    return prisma.familyMember.findFirst({
      where: { userId },
      include: {
        familyGroup: {
          include: {
            members: {
              include: {
                user: {
                  include: { habitStreak: true },
                },
              },
            },
            challenges: {
              where: { status: 'ACTIVE' },
            },
          },
        },
      },
    });
  }

  async createInvite(familyGroupId: string, inviteePhone: string, token: string, expiresAt: Date): Promise<FamilyInvite> {
    return prisma.familyInvite.create({
      data: {
        familyGroupId,
        inviteePhone,
        inviteToken: token,
        expiresAt,
        status: 'PENDING',
      },
    });
  }

  async findInviteByToken(token: string): Promise<FamilyInvite | null> {
    return prisma.familyInvite.findUnique({
      where: { inviteToken: token },
    });
  }

  async acceptInvite(inviteId: string, familyGroupId: string, userId: string): Promise<FamilyMember> {
    await prisma.familyInvite.update({
      where: { id: inviteId },
      data: { status: 'ACCEPTED' },
    });

    return prisma.familyMember.create({
      data: {
        familyGroupId,
        userId,
        role: 'MEMBER',
      },
    });
  }

  async createChallenge(familyGroupId: string, data: {
    title: string;
    targetMetric: string;
    targetGoal: number;
    endDate: Date;
  }): Promise<FamilyChallenge> {
    return prisma.familyChallenge.create({
      data: {
        familyGroupId,
        title: data.title,
        targetMetric: data.targetMetric,
        targetGoal: data.targetGoal,
        endDate: data.endDate,
        status: 'ACTIVE',
      },
    });
  }
}
