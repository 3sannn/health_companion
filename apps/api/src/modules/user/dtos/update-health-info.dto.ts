import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class UpdateHealthInfoDto {
  @ApiPropertyOptional({ description: 'User age in years', example: 45 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(120)
  age?: number;

  @ApiPropertyOptional({ description: 'Biological sex or gender identity', example: 'Male' })
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiPropertyOptional({ description: 'Height in centimeters', example: 175.5 })
  @IsOptional()
  @IsNumber()
  @Min(30)
  @Max(250)
  heightCm?: number;

  @ApiPropertyOptional({ description: 'Weight in kilograms', example: 74.0 })
  @IsOptional()
  @IsNumber()
  @Min(20)
  @Max(300)
  weightKg?: number;

  @ApiPropertyOptional({ description: 'Primary health conditions or notes', example: ['Hypertension', 'Pre-diabetes'] })
  @IsOptional()
  conditions?: string[];
}
