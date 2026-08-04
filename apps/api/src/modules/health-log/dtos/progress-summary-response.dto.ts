import { ApiProperty } from '@nestjs/swagger';

export class DailyMetricProgressDto {
  @ApiProperty({ example: 2500 })
  waterIntakeMl: number;

  @ApiProperty({ example: 2500 })
  waterGoalMl: number;

  @ApiProperty({ example: 7.5 })
  sleepHours: number;

  @ApiProperty({ example: 45 })
  exerciseMins: number;

  @ApiProperty({ example: 74.5, nullable: true })
  weightKg: number | null;

  @ApiProperty({ example: 4, nullable: true })
  latestMoodScore: number | null;

  @ApiProperty({ example: true })
  morningCheckinCompleted: boolean;

  @ApiProperty({ example: true })
  eveningCheckinCompleted: boolean;
}

export class StreakSummaryDto {
  @ApiProperty({ example: 14 })
  currentStreak: number;

  @ApiProperty({ example: 21 })
  longestStreak: number;

  @ApiProperty({ example: '2026-08-04T10:00:00.000Z', nullable: true })
  lastLoggedAt: Date | null;
}

export class ProgressSummaryResponseDto {
  @ApiProperty({ type: DailyMetricProgressDto })
  todayProgress: DailyMetricProgressDto;

  @ApiProperty({ type: StreakSummaryDto })
  streak: StreakSummaryDto;

  @ApiProperty({ example: 92 })
  healthScore: number;
}
