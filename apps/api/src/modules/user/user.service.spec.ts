import { NotFoundException } from '@nestjs/common';
import { UserService } from './user.service';
import { UserRepository } from './user.repository';

describe('UserService Unit Tests', () => {
  let userService: UserService;
  let mockUserRepository: jest.Mocked<Partial<UserRepository>>;

  const mockUser = {
    id: 'user-uuid-123',
    phoneNumber: '+14155552671',
    fullName: 'Arthur Pendelton',
    avatarUrl: null,
    healthInfo: { age: 45 },
    dailyGoals: { waterIntakeMl: 2500 },
    preferences: { whatsappRemindersEnabled: true },
    timeZone: 'America/New_York',
    isActive: true,
    createdAt: new Date('2026-08-04T10:00:00.000Z'),
    updatedAt: new Date('2026-08-04T10:00:00.000Z'),
    deletedAt: null,
  };

  beforeEach(() => {
    mockUserRepository = {
      findById: jest.fn(),
      update: jest.fn(),
    };
    userService = new UserService(mockUserRepository as UserRepository);
  });

  it('should successfully retrieve a user profile', async () => {
    mockUserRepository.findById!.mockResolvedValue(mockUser as any);

    const result = await userService.getProfile('user-uuid-123');

    expect(mockUserRepository.findById).toHaveBeenCalledWith('user-uuid-123');
    expect(result.id).toEqual('user-uuid-123');
    expect(result.fullName).toEqual('Arthur Pendelton');
  });

  it('should throw NotFoundException if user profile is missing', async () => {
    mockUserRepository.findById!.mockResolvedValue(null);

    await expect(userService.getProfile('missing-uuid')).rejects.toThrow(NotFoundException);
  });

  it('should update general profile metadata', async () => {
    mockUserRepository.findById!.mockResolvedValue(mockUser as any);
    mockUserRepository.update!.mockResolvedValue({
      ...mockUser,
      fullName: 'Updated Name',
      timeZone: 'Europe/London',
    } as any);

    const result = await userService.updateProfile('user-uuid-123', {
      fullName: 'Updated Name',
      timeZone: 'Europe/London',
    });

    expect(result.fullName).toEqual('Updated Name');
    expect(result.timeZone).toEqual('Europe/London');
  });

  it('should update avatarUrl placeholder', async () => {
    mockUserRepository.findById!.mockResolvedValue(mockUser as any);
    mockUserRepository.update!.mockResolvedValue({
      ...mockUser,
      avatarUrl: 'https://example.com/avatar.jpg',
    } as any);

    const result = await userService.uploadAvatar('user-uuid-123', {
      avatarUrl: 'https://example.com/avatar.jpg',
    });

    expect(result.avatarUrl).toEqual('https://example.com/avatar.jpg');
  });

  it('should update health info metadata', async () => {
    mockUserRepository.findById!.mockResolvedValue(mockUser as any);
    mockUserRepository.update!.mockResolvedValue({
      ...mockUser,
      healthInfo: { age: 46, weightKg: 75.0 },
    } as any);

    const result = await userService.updateHealthInfo('user-uuid-123', {
      age: 46,
      weightKg: 75.0,
    });

    expect(result.healthInfo).toEqual({ age: 46, weightKg: 75.0 });
  });

  it('should update daily goals metadata', async () => {
    mockUserRepository.findById!.mockResolvedValue(mockUser as any);
    mockUserRepository.update!.mockResolvedValue({
      ...mockUser,
      dailyGoals: { waterIntakeMl: 3000, dailySteps: 10000 },
    } as any);

    const result = await userService.updateDailyGoals('user-uuid-123', {
      waterIntakeMl: 3000,
      dailySteps: 10000,
    });

    expect(result.dailyGoals).toEqual({ waterIntakeMl: 3000, dailySteps: 10000 });
  });

  it('should update user preferences metadata', async () => {
    mockUserRepository.findById!.mockResolvedValue(mockUser as any);
    mockUserRepository.update!.mockResolvedValue({
      ...mockUser,
      preferences: { whatsappRemindersEnabled: false, preferredDigestTime: '21:00' },
    } as any);

    const result = await userService.updatePreferences('user-uuid-123', {
      whatsappRemindersEnabled: false,
      preferredDigestTime: '21:00',
    });

    expect(result.preferences).toEqual({ whatsappRemindersEnabled: false, preferredDigestTime: '21:00' });
  });
});
