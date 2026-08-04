import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, Max, Min } from 'class-validator';

export class UpdateDailyGoalsDto {
  @ApiPropertyOptional({ description: 'Target daily water intake in milliliters', example: 2500 })
  @IsOptional()
  @IsNumber()
  @Min(500)
  @Max(10000)
  waterIntakeMl?: number;

  @ApiPropertyOptional({ description: 'Target daily step count', example: 10000 })
  @IsOptional()
  @IsNumber()
  @Min(1000)
  @Max(50000)
  dailySteps?: number;

  @ApiPropertyOptional({ description: 'Target daily sleep in hours', example: 8.0 })
  @IsOptional()
  @IsNumber()
  @Min(4)
  @Max(14)
  sleepHours?: number;
}
