import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class VerifyWebhookDto {
  @ApiProperty({ description: 'Verification mode', example: 'subscribe' })
  @IsOptional()
  @IsString()
  'hub.mode'?: string;

  @ApiProperty({ description: 'Verification token string', example: 'health_companion_verify_token_123' })
  @IsOptional()
  @IsString()
  'hub.verify_token'?: string;

  @ApiProperty({ description: 'Challenge string echoed back to Meta', example: '115820120' })
  @IsOptional()
  @IsString()
  'hub.challenge'?: string;
}
