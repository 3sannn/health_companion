import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class CreateScheduleDto {
  @ApiProperty({ description: 'Medication or health task name', example: 'Metformin' })
  @IsNotEmpty()
  @IsString()
  @Length(2, 100)
  medicationName: string;

  @ApiProperty({ description: 'Dosage or instruction details', example: '500 mg after breakfast' })
  @IsNotEmpty()
  @IsString()
  @Length(1, 50)
  dosage: string;

  @ApiProperty({ description: 'Cron expression for reminder dispatch', example: '0 8 * * *' })
  @IsNotEmpty()
  @IsString()
  cronExpression: string;

  @ApiPropertyOptional({ description: 'Enable or disable reminder', example: true, default: true })
  @IsOptional()
  @IsBoolean()
  isEnabled?: boolean = true;
}
