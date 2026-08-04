import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class UpdatePreferencesDto {
  @ApiPropertyOptional({ description: 'Enable or disable WhatsApp daily reminder messages', example: true })
  @IsOptional()
  @IsBoolean()
  whatsappRemindersEnabled?: boolean;

  @ApiPropertyOptional({ description: 'Preferred time for daily health digest dispatch (HH:mm format)', example: '20:00' })
  @IsOptional()
  @IsString()
  preferredDigestTime?: string;

  @ApiPropertyOptional({ description: 'Preferred unit system (METRIC or IMPERIAL)', example: 'METRIC' })
  @IsOptional()
  @IsString()
  unitSystem?: string;
}
