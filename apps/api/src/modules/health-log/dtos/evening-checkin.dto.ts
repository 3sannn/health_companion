import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class EveningCheckinDto {
  @ApiProperty({ description: 'Total daily water intake in mL', example: 2500 })
  @IsNumber()
  @Min(0)
  @Max(10000)
  waterIntakeMl: number;

  @ApiProperty({ description: 'Total daily exercise in minutes', example: 45 })
  @IsNumber()
  @Min(0)
  @Max(1440)
  exerciseMins: number;

  @ApiProperty({ description: 'Evening mood rating (1 = Poor, 5 = Great)', example: 5 })
  @IsNumber()
  @Min(1)
  @Max(5)
  moodScore: number;

  @ApiPropertyOptional({ description: 'Optional evening health notes', example: 'Completed 45m jog and met hydration target' })
  @IsOptional()
  @IsString()
  notes?: string;
}
