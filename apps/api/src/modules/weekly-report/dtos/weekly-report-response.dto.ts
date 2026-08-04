import { ApiProperty } from '@nestjs/swagger';

export class WeeklyProgressMetricsDto {
  @ApiProperty({ example: 7 })
  totalLogsCount: number;

  @ApiProperty({ example: 120 })
  avgSystolicBp: number;

  @ApiProperty({ example: 80 })
  avgDiastolicBp: number;

  @ApiProperty({ example: 98 })
  avgGlucoseMgDl: number;

  @ApiProperty({ example: 2400 })
  avgHydrationMl: number;

  @ApiProperty({ example: 7.2 })
  avgSleepHours: number;

  @ApiProperty({ example: 180 })
  totalExerciseMins: number;
}

export class WeeklyReportResponseDto {
  @ApiProperty({ example: 'report-uuid-123' })
  id: string;

  @ApiProperty({ example: 'user-uuid-123' })
  userId: string;

  @ApiProperty({ example: 88 })
  weeklyHealthScore: number;

  @ApiProperty({ type: WeeklyProgressMetricsDto })
  metrics: WeeklyProgressMetricsDto;

  @ApiProperty({ example: ['14-Day Streak Maintained! 🔥', 'Hydration Target Met 5/7 Days 💧'] })
  achievements: string[];

  @ApiProperty({ example: ['Consider adding a 15-minute post-dinner walk to stabilize evening glucose.'] })
  suggestions: string[];

  @ApiProperty({ example: 'Great job this week, Arthur! Your blood pressure remained stable at 120/80 mmHg...' })
  aiSummaryText: string;

  @ApiProperty({ example: true })
  whatsappSent: boolean;

  @ApiProperty({ example: '2026-08-04T10:00:00.000Z' })
  createdAt: Date;
}
