import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class FeatureFlagDto {
  @ApiProperty({ example: 'ENABLE_AI_ROUTER_V2' })
  @IsNotEmpty()
  @IsString()
  key: string;

  @ApiProperty({ example: 'Enable GPT-4o-mini hybrid intent router' })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  isEnabled: boolean;
}

export class ToggleFeatureFlagDto {
  @ApiProperty({ example: true })
  @IsBoolean()
  isEnabled: boolean;
}
