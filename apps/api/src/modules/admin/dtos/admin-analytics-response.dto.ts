import { ApiProperty } from '@nestjs/swagger';

export class RevenueMetricsDto {
  @ApiProperty({ example: 12450.00 })
  totalRevenueUsd: number;

  @ApiProperty({ example: 42 })
  activePaidSubscriptions: number;

  @ApiProperty({ example: 128 })
  totalInvoicesPaid: number;
}

export class UsageMetricsDto {
  @ApiProperty({ example: 145200 })
  totalAiTokensUsed: number;

  @ApiProperty({ example: 1250 })
  totalWhatsAppMessagesSent: number;

  @ApiProperty({ example: 480 })
  totalRemindersDispatched: number;
}

export class AdminAnalyticsResponseDto {
  @ApiProperty({ example: 1540 })
  totalUsers: number;

  @ApiProperty({ example: 1240 })
  activeUsers: number;

  @ApiProperty({ type: RevenueMetricsDto })
  revenue: RevenueMetricsDto;

  @ApiProperty({ type: UsageMetricsDto })
  usage: UsageMetricsDto;

  @ApiProperty({ example: 12 })
  activeFamilyGroups: number;
}
