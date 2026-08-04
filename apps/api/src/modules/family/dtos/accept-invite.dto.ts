import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class AcceptInviteDto {
  @ApiProperty({ description: 'Invite token received via WhatsApp or link', example: 'inv_tok_98234789' })
  @IsNotEmpty()
  @IsString()
  inviteToken: string;
}
