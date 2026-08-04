import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, Length } from 'class-validator';

export class UpdateScheduleDto {
  @ApiPropertyOptional({ description: 'Medication or health task name', example: 'Metformin' })
  @IsOptional()
  @IsString()
  @Length(2, 100)
  medicationName?: string;

  @ApiPropertyOptional({ description: 'Dosage or instruction details', example: '500 mg after breakfast' })
  @IsOptional()
  @IsString()
  @Length(1, 50)
  dosage?: string;

  @ApiPropertyOptional({ description: 'Cron expression for reminder dispatch', example: '0 8 * * *' })
  @IsOptional()
  @IsString()
  cronExpression?: string;

  @ApiPropertyOptional({ description: 'Enable or disable reminder', example: true })
  @IsOptional()
  @IsBoolean()
  isEnabled?: boolean;
}
