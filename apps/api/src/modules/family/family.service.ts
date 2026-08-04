import {
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { FamilyRepository } from './family.repository';
import { WhatsAppService } from '../whatsapp/whatsapp.service';
import { CreateFamilyDto } from './dtos/create-family.dto';
import { InviteMemberDto } from './dtos/invite-member.dto';
import { AcceptInviteDto } from './dtos/accept-invite.dto';
import { CreateChallengeDto } from './dtos/create-challenge.dto';
import { FamilyDashboardResponseDto } from './dtos/family-dashboard-response.dto';
import * as crypto from 'crypto';

@Injectable()
export class FamilyService {
  private readonly logger = new Logger(FamilyService.name);

  constructor(
    private readonly repository: FamilyRepository,
    private readonly whatsappService: WhatsAppService,
  ) {}

  async createFamily(userId: string, dto: CreateFamilyDto) {
    const existing = await this.repository.findUserFamilyMembership(userId);
    if (existing) {
      throw new BadRequestException('User is already a member of a Family Group');
    }

    const group = await this.repository.createFamilyGroup(userId, dto.name);
    this.logger.log(`Created Family Group "${group.name}" (ID: ${group.id}) for owner ${userId}`);
    return this.getFamilyDashboard(userId);
  }

  async inviteMember(userId: string, dto: InviteMemberDto) {
    const membership = await this.repository.findUserFamilyMembership(userId);
    if (!membership) {
      throw new BadRequestException('User does not belong to any Family Group');
    }

    if (membership.role !== 'OWNER' && membership.role !== 'ADMIN') {
      throw new ForbiddenException('Only Family Owners and Admins can invite new members');
    }

    const token = `inv_tok_${crypto.randomBytes(12).toString('hex')}`;
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // Valid for 7 days

    const invite = await this.repository.createInvite(
      membership.familyGroupId,
      dto.inviteePhone,
      token,
      expiresAt,
    );

    // Send WhatsApp Invite Message
    try {
      await this.whatsappService.sendTextMessage({
        to: dto.inviteePhone,
        body: `👨‍👩‍👧‍👦 *Family Wellness Invitation*\n\nYou have been invited to join the "${membership.familyGroup.name}" Family Plan on WhatsApp Health Companion!\n\nUse your invite token to accept: *${token}*`,
      });
      this.logger.log(`Family invite dispatched to ${dto.inviteePhone}`);
    } catch (err: any) {
      this.logger.warn(`Failed to dispatch WhatsApp invite message: ${err?.message || err}`);
    }

    return {
      inviteId: invite.id,
      inviteToken: token,
      inviteePhone: dto.inviteePhone,
      expiresAt,
    };
  }

  async acceptInvite(userId: string, dto: AcceptInviteDto) {
    const existingMembership = await this.repository.findUserFamilyMembership(userId);
    if (existingMembership) {
      throw new BadRequestException('User is already a member of a Family Group');
    }

    const invite = await this.repository.findInviteByToken(dto.inviteToken);
    if (!invite) {
      throw new NotFoundException('Invalid or expired invite token');
    }

    if (invite.status !== 'PENDING' || invite.expiresAt < new Date()) {
      throw new BadRequestException('Invite token has expired or already been used');
    }

    await this.repository.acceptInvite(invite.id, invite.familyGroupId, userId);
    this.logger.log(`User ${userId} accepted family invite (Group ID: ${invite.familyGroupId})`);

    return this.getFamilyDashboard(userId);
  }

  async getFamilyDashboard(userId: string): Promise<FamilyDashboardResponseDto> {
    const membership = await this.repository.findUserFamilyMembership(userId);
    if (!membership) {
      throw new NotFoundException('User is not a member of any Family Group');
    }

    const group = membership.familyGroup;
    let combinedStreak = 0;

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const membersSummary = group.members.map((m) => {
      const currentStreak = m.user.habitStreak?.currentStreak || 0;
      combinedStreak += currentStreak;

      const lastLogged = m.user.habitStreak?.lastLoggedAt;
      const loggedToday = lastLogged ? new Date(lastLogged) >= todayStart : false;

      return {
        userId: m.userId,
        fullName: m.user.fullName || 'Family Member',
        phoneNumber: m.user.phoneNumber,
        role: m.role,
        currentStreak,
        loggedToday,
      };
    });

    const activeChallenges = group.challenges.map((c) => ({
      id: c.id,
      title: c.title,
      targetMetric: c.targetMetric,
      targetGoal: Number(c.targetGoal),
      status: c.status,
      endDate: c.endDate,
    }));

    return {
      id: group.id,
      name: group.name,
      ownerId: group.ownerId,
      combinedStreak,
      members: membersSummary,
      activeChallenges,
    };
  }

  async createChallenge(userId: string, dto: CreateChallengeDto) {
    const membership = await this.repository.findUserFamilyMembership(userId);
    if (!membership) {
      throw new BadRequestException('User does not belong to any Family Group');
    }

    const endDate = new Date();
    endDate.setDate(endDate.getDate() + (dto.durationDays || 7));

    const challenge = await this.repository.createChallenge(membership.familyGroupId, {
      title: dto.title,
      targetMetric: dto.targetMetric,
      targetGoal: dto.targetGoal,
      endDate,
    });

    this.logger.log(`Created Family Challenge "${challenge.title}" for Group ID ${membership.familyGroupId}`);
    return this.getFamilyDashboard(userId);
  }
}
