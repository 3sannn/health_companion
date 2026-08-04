import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class InviteMemberDto {
  @ApiProperty({ description: 'Invitee phone number in E.164 format', example: '+14155552671' })
  @IsNotEmpty()
  @IsString()
  @Matches(/^\+[1-9]\d{1,14}$/, {
    message: 'inviteePhone must be a valid E.164 phone number string (e.g. +14155552671)',
  })
  inviteePhone: string;
}
