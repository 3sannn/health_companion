import { BadRequestException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { FamilyService } from './family.service';
import { FamilyRepository } from './family.repository';
import { WhatsAppService } from '../whatsapp/whatsapp.service';

describe('FamilyService Unit Tests', () => {
  let service: FamilyService;
  let mockRepository: jest.Mocked<Partial<FamilyRepository>>;
  let mockWhatsAppService: jest.Mocked<Partial<WhatsAppService>>;

  const mockFamilyGroup = {
    id: 'fam-123',
    name: 'The Dent Family',
    ownerId: 'user-owner',
    members: [
      {
        id: 'mem-1',
        familyGroupId: 'fam-123',
        userId: 'user-owner',
        role: 'OWNER',
        user: {
          fullName: 'Arthur Dent',
          phoneNumber: '+14155552671',
          habitStreak: { currentStreak: 14, lastLoggedAt: new Date() },
        },
      },
      {
        id: 'mem-2',
        familyGroupId: 'fam-123',
        userId: 'user-member',
        role: 'MEMBER',
        user: {
          fullName: 'Trillian Astra',
          phoneNumber: '+14155552672',
          habitStreak: { currentStreak: 10, lastLoggedAt: new Date() },
        },
      },
    ],
    challenges: [
      {
        id: 'chal-1',
        title: 'Hydration Sprint',
        targetMetric: 'HYDRATION',
        targetGoal: 2500 as any,
        status: 'ACTIVE',
        endDate: new Date(),
      },
    ],
  };

  beforeEach(() => {
    mockRepository = {
      findUserFamilyMembership: jest.fn(),
      createFamilyGroup: jest.fn(),
      createInvite: jest.fn(),
      findInviteByToken: jest.fn(),
      acceptInvite: jest.fn(),
      createChallenge: jest.fn(),
    };

    mockWhatsAppService = {
      sendTextMessage: jest.fn(),
    };

    service = new FamilyService(
      mockRepository as FamilyRepository,
      mockWhatsAppService as WhatsAppService,
    );
  });

  it('should create a new Family Group and return dashboard', async () => {
    mockRepository.findUserFamilyMembership!.mockResolvedValueOnce(null);
    mockRepository.createFamilyGroup!.mockResolvedValue({ id: 'fam-123', name: 'The Dent Family', ownerId: 'user-owner' } as any);
    mockRepository.findUserFamilyMembership!.mockResolvedValueOnce({
      familyGroup: mockFamilyGroup,
      role: 'OWNER',
    } as any);

    const result = await service.createFamily('user-owner', { name: 'The Dent Family' });

    expect(result.id).toEqual('fam-123');
    expect(result.combinedStreak).toEqual(24);
    expect(result.members.length).toEqual(2);
  });

  it('should invite a member via phone and dispatch WhatsApp invite', async () => {
    mockRepository.findUserFamilyMembership!.mockResolvedValue({
      familyGroupId: 'fam-123',
      role: 'OWNER',
      familyGroup: mockFamilyGroup,
    } as any);

    mockRepository.createInvite!.mockResolvedValue({
      id: 'inv-123',
      familyGroupId: 'fam-123',
      inviteePhone: '+14155552672',
      inviteToken: 'inv_tok_123',
      status: 'PENDING',
      expiresAt: new Date(),
    } as any);

    mockWhatsAppService.sendTextMessage!.mockResolvedValue({ status: 'sent' } as any);

    const invite = await service.inviteMember('user-owner', { inviteePhone: '+14155552672' });

    expect(invite.inviteePhone).toEqual('+14155552672');
    expect(mockWhatsAppService.sendTextMessage).toHaveBeenCalledWith(
      expect.objectContaining({ to: '+14155552672' }),
    );
  });

  it('should throw ForbiddenException if regular member tries to invite', async () => {
    mockRepository.findUserFamilyMembership!.mockResolvedValue({
      familyGroupId: 'fam-123',
      role: 'MEMBER',
      familyGroup: mockFamilyGroup,
    } as any);

    await expect(
      service.inviteMember('user-member', { inviteePhone: '+14155552673' }),
    ).rejects.toThrow(ForbiddenException);
  });

  it('should compute combined streak correctly on getFamilyDashboard', async () => {
    mockRepository.findUserFamilyMembership!.mockResolvedValue({
      familyGroup: mockFamilyGroup,
      role: 'OWNER',
    } as any);

    const dashboard = await service.getFamilyDashboard('user-owner');

    expect(dashboard.combinedStreak).toEqual(24); // 14 + 10 = 24
    expect(dashboard.members[0].currentStreak).toEqual(14);
    expect(dashboard.members[1].currentStreak).toEqual(10);
  });
});
