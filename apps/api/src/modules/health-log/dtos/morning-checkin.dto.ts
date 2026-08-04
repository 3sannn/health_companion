import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class MorningCheckinDto {
  @ApiProperty({ description: 'Total sleep duration in hours', example: 7.5 })
  @IsNumber()
  @Min(0)
  @Max(24)
  sleepHours: number;

  @ApiProperty({ description: 'Morning mood rating (1 = Poor, 5 = Great)', example: 4 })
  @IsNumber()
  @Min(1)
  @Max(5)
  moodScore: number;

  @ApiPropertyOptional({ description: 'Morning weight in kg', example: 74.5 })
  @IsOptional()
  @IsNumber()
  @Min(20)
  @Max(300)
  weightKg?: number;

  @ApiPropertyOptional({ description: 'Optional morning health notes', example: 'Feeling rested after 7.5h sleep' })
  @IsOptional()
  @IsString()
  notes?: string;
}
