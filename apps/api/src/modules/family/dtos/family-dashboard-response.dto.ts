import { ApiProperty } from '@nestjs/swagger';

export class FamilyMemberSummaryDto {
  @ApiProperty({ example: 'user-uuid-123' })
  userId: string;

  @ApiProperty({ example: 'Arthur Dent' })
  fullName: string;

  @ApiProperty({ example: '+14155552671' })
  phoneNumber: string;

  @ApiProperty({ example: 'OWNER' })
  role: string;

  @ApiProperty({ example: 14 })
  currentStreak: number;

  @ApiProperty({ example: true })
  loggedToday: boolean;
}

export class FamilyChallengeDto {
  @ApiProperty({ example: 'chal-uuid-123' })
  id: string;

  @ApiProperty({ example: '7-Day Hydration Sprint' })
  title: string;

  @ApiProperty({ example: 'HYDRATION' })
  targetMetric: string;

  @ApiProperty({ example: 2500 })
  targetGoal: number;

  @ApiProperty({ example: 'ACTIVE' })
  status: string;

  @ApiProperty({ example: '2026-08-11T10:00:00.000Z' })
  endDate: Date;
}

export class FamilyDashboardResponseDto {
  @ApiProperty({ example: 'fam-uuid-123' })
  id: string;

  @ApiProperty({ example: 'The Dent Family Wellness' })
  name: string;

  @ApiProperty({ example: 'user-uuid-owner' })
  ownerId: string;

  @ApiProperty({ example: 28, description: 'Sum of all family members active streaks' })
  combinedStreak: number;

  @ApiProperty({ type: [FamilyMemberSummaryDto] })
  members: FamilyMemberSummaryDto[];

  @ApiProperty({ type: [FamilyChallengeDto] })
  activeChallenges: FamilyChallengeDto[];
}
