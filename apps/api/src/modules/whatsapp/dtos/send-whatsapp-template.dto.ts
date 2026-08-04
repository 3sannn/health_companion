import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsOptional, IsString, Matches } from 'class-validator';

export class SendWhatsAppTemplateDto {
  @ApiProperty({
    description: 'Recipient phone number in E.164 format',
    example: '+14155552671',
  })
  @IsNotEmpty()
  @IsString()
  @Matches(/^\+[1-9]\d{1,14}$/, {
    message: 'to must be a valid E.164 phone number string (e.g. +14155552671)',
  })
  to: string;

  @ApiProperty({
    description: 'Meta approved template name',
    example: 'daily_medication_reminder',
  })
  @IsNotEmpty()
  @IsString()
  templateName: string;

  @ApiPropertyOptional({
    description: 'Language code',
    example: 'en_US',
    default: 'en_US',
  })
  @IsOptional()
  @IsString()
  languageCode?: string = 'en_US';

  @ApiPropertyOptional({
    description: 'Dynamic template parameter values',
    example: ['Arthur', 'Metformin', '500mg'],
  })
  @IsOptional()
  @IsArray()
  parameters?: string[];
}
