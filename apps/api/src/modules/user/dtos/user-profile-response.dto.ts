import { ApiProperty } from '@nestjs/swagger';

export class UserProfileResponseDto {
  @ApiProperty({ example: 'c7a8b9f1-3d2e-4f5a-6b7c-8d9e0f1a2b3c' })
  id: string;

  @ApiProperty({ example: '+14155552671' })
  phoneNumber: string;

  @ApiProperty({ example: 'Arthur Pendelton', nullable: true })
  fullName: string | null;

  @ApiProperty({ example: 'https://assets.yourhealthcompanion.com/avatars/user-123.jpg', nullable: true })
  avatarUrl: string | null;

  @ApiProperty({ example: { age: 45, gender: 'Male', weightKg: 74.0 }, nullable: true })
  healthInfo: any;

  @ApiProperty({ example: { waterIntakeMl: 2500, dailySteps: 10000 }, nullable: true })
  dailyGoals: any;

  @ApiProperty({ example: { whatsappRemindersEnabled: true, preferredDigestTime: '20:00' }, nullable: true })
  preferences: any;

  @ApiProperty({ example: 'America/New_York' })
  timeZone: string;

  @ApiProperty({ example: true })
  isActive: boolean;

  @ApiProperty({ example: '2026-08-04T10:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-08-04T10:00:00.000Z' })
  updatedAt: Date;
}
