import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Length, Max, Min } from 'class-validator';

export class CreateChallengeDto {
  @ApiProperty({ description: 'Challenge title', example: '10,000 Steps Daily Hydration Boost' })
  @IsNotEmpty()
  @IsString()
  @Length(3, 100)
  title: string;

  @ApiProperty({ description: 'Target health metric', example: 'HYDRATION' })
  @IsNotEmpty()
  @IsString()
  targetMetric: string;

  @ApiProperty({ description: 'Target goal numeric value (e.g. 2500 mL or 14 days)', example: 2500 })
  @IsNumber()
  @Min(1)
  targetGoal: number;

  @ApiProperty({ description: 'Duration in days', example: 7, default: 7 })
  @IsNumber()
  @Min(1)
  @Max(30)
  durationDays: number = 7;
}
