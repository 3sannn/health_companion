import { Body, Controller, Get, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserService } from './user.service';
import { UpdateProfileDto } from './dtos/update-profile.dto';
import { UploadAvatarDto } from './dtos/upload-avatar.dto';
import { UpdateHealthInfoDto } from './dtos/update-health-info.dto';
import { UpdateDailyGoalsDto } from './dtos/update-daily-goals.dto';
import { UpdatePreferencesDto } from './dtos/update-preferences.dto';
import { UserProfileResponseDto } from './dtos/user-profile-response.dto';

@ApiTags('User Profile')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, type: UserProfileResponseDto })
  async getProfile(@CurrentUser('userId') userId: string): Promise<UserProfileResponseDto> {
    return this.userService.getProfile(userId);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update user general profile (name, timezone)' })
  @ApiResponse({ status: 200, type: UserProfileResponseDto })
  async updateProfile(
    @CurrentUser('userId') userId: string,
    @Body() dto: UpdateProfileDto,
  ): Promise<UserProfileResponseDto> {
    return this.userService.updateProfile(userId, dto);
  }

  @Post('me/avatar')
  @ApiOperation({ summary: 'Upload avatar (placeholder endpoint)' })
  @ApiResponse({ status: 200, type: UserProfileResponseDto })
  async uploadAvatar(
    @CurrentUser('userId') userId: string,
    @Body() dto: UploadAvatarDto,
  ): Promise<UserProfileResponseDto> {
    return this.userService.uploadAvatar(userId, dto);
  }

  @Patch('me/health-info')
  @ApiOperation({ summary: 'Update user health metadata' })
  @ApiResponse({ status: 200, type: UserProfileResponseDto })
  async updateHealthInfo(
    @CurrentUser('userId') userId: string,
    @Body() dto: UpdateHealthInfoDto,
  ): Promise<UserProfileResponseDto> {
    return this.userService.updateHealthInfo(userId, dto);
  }

  @Patch('me/daily-goals')
  @ApiOperation({ summary: 'Update user daily health goals' })
  @ApiResponse({ status: 200, type: UserProfileResponseDto })
  async updateDailyGoals(
    @CurrentUser('userId') userId: string,
    @Body() dto: UpdateDailyGoalsDto,
  ): Promise<UserProfileResponseDto> {
    return this.userService.updateDailyGoals(userId, dto);
  }

  @Patch('me/preferences')
  @ApiOperation({ summary: 'Update user preferences' })
  @ApiResponse({ status: 200, type: UserProfileResponseDto })
  async updatePreferences(
    @CurrentUser('userId') userId: string,
    @Body() dto: UpdatePreferencesDto,
  ): Promise<UserProfileResponseDto> {
    return this.userService.updatePreferences(userId, dto);
  }
}
