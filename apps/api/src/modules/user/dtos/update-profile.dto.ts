import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, Length, Matches } from 'class-validator';

export class UpdateProfileDto {
  @ApiPropertyOptional({
    description: 'User display full name',
    example: 'Arthur Pendelton',
  })
  @IsOptional()
  @IsString()
  @Length(2, 100)
  fullName?: string;

  @ApiPropertyOptional({
    description: 'IANA TimeZone string',
    example: 'America/New_York',
  })
  @IsOptional()
  @IsString()
  @Matches(/^[A-Za-z_]+\/[A-Za-z_]+$/, {
    message: 'timeZone must be a valid IANA timezone string (e.g. America/New_York)',
  })
  timeZone?: string;
}
