import { Injectable, NotFoundException } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { UpdateProfileDto } from './dtos/update-profile.dto';
import { UploadAvatarDto } from './dtos/upload-avatar.dto';
import { UpdateHealthInfoDto } from './dtos/update-health-info.dto';
import { UpdateDailyGoalsDto } from './dtos/update-daily-goals.dto';
import { UpdatePreferencesDto } from './dtos/update-preferences.dto';
import { UserProfileResponseDto } from './dtos/user-profile-response.dto';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async getProfile(userId: string): Promise<UserProfileResponseDto> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('User profile not found');
    }
    return this.mapToResponseDto(user);
  }

  async updateProfile(userId: string, dto: UpdateProfileDto): Promise<UserProfileResponseDto> {
    await this.getProfile(userId);
    const updatedUser = await this.userRepository.update(userId, {
      ...(dto.fullName !== undefined && { fullName: dto.fullName }),
      ...(dto.timeZone !== undefined && { timeZone: dto.timeZone }),
    });
    return this.mapToResponseDto(updatedUser);
  }

  async uploadAvatar(userId: string, dto: UploadAvatarDto): Promise<UserProfileResponseDto> {
    await this.getProfile(userId);
    const avatarUrl = dto.avatarUrl || `https://assets.yourhealthcompanion.com/avatars/${userId}.jpg`;
    const updatedUser = await this.userRepository.update(userId, { avatarUrl });
    return this.mapToResponseDto(updatedUser);
  }

  async updateHealthInfo(userId: string, dto: UpdateHealthInfoDto): Promise<UserProfileResponseDto> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('User profile not found');
    }
    const currentHealthInfo = (user.healthInfo as Record<string, any>) || {};
    const mergedHealthInfo = { ...currentHealthInfo, ...dto };

    const updatedUser = await this.userRepository.update(userId, {
      healthInfo: mergedHealthInfo,
    });
    return this.mapToResponseDto(updatedUser);
  }

  async updateDailyGoals(userId: string, dto: UpdateDailyGoalsDto): Promise<UserProfileResponseDto> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('User profile not found');
    }
    const currentGoals = (user.dailyGoals as Record<string, any>) || {};
    const mergedGoals = { ...currentGoals, ...dto };

    const updatedUser = await this.userRepository.update(userId, {
      dailyGoals: mergedGoals,
    });
    return this.mapToResponseDto(updatedUser);
  }

  async updatePreferences(userId: string, dto: UpdatePreferencesDto): Promise<UserProfileResponseDto> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('User profile not found');
    }
    const currentPrefs = (user.preferences as Record<string, any>) || {};
    const mergedPrefs = { ...currentPrefs, ...dto };

    const updatedUser = await this.userRepository.update(userId, {
      preferences: mergedPrefs,
    });
    return this.mapToResponseDto(updatedUser);
  }

  private mapToResponseDto(user: any): UserProfileResponseDto {
    return {
      id: user.id,
      phoneNumber: user.phoneNumber,
      fullName: user.fullName,
      avatarUrl: user.avatarUrl,
      healthInfo: user.healthInfo,
      dailyGoals: user.dailyGoals,
      preferences: user.preferences,
      timeZone: user.timeZone,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
