import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export enum HealthMetricType {
  BLOOD_PRESSURE = 'BLOOD_PRESSURE',
  BLOOD_SUGAR = 'BLOOD_SUGAR',
  WEIGHT = 'WEIGHT',
  HYDRATION = 'HYDRATION',
  SLEEP = 'SLEEP',
  EXERCISE = 'EXERCISE',
  MOOD = 'MOOD',
  CHECKIN_MORNING = 'CHECKIN_MORNING',
  CHECKIN_EVENING = 'CHECKIN_EVENING',
  SYMPTOM = 'SYMPTOM',
  GENERAL = 'GENERAL',
}

export class CreateHealthLogDto {
  @ApiProperty({ enum: HealthMetricType, example: 'HYDRATION', description: 'Metric type enum' })
  @IsNotEmpty()
  @IsEnum(HealthMetricType)
  metricType: HealthMetricType;

  @ApiPropertyOptional({ description: 'Primary numeric value', example: 500.0 })
  @IsOptional()
  @IsNumber()
  numericVal?: number;

  @ApiPropertyOptional({ description: 'Secondary numeric value (e.g. Diastolic BP)', example: 80.0 })
  @IsOptional()
  @IsNumber()
  secondaryVal?: number;

  @ApiProperty({ description: 'Unit of measurement', example: 'mL' })
  @IsNotEmpty()
  @IsString()
  unit: string;

  @ApiPropertyOptional({ description: 'Optional health notes', example: 'Drank 500ml water after morning run' })
  @IsOptional()
  @IsString()
  notes?: string;
}
