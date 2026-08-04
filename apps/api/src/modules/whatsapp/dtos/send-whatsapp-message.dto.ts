import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class SendWhatsAppMessageDto {
  @ApiProperty({
    description: 'Recipient phone number in international E.164 format',
    example: '+14155552671',
  })
  @IsNotEmpty()
  @IsString()
  @Matches(/^\+[1-9]\d{1,14}$/, {
    message: 'to must be a valid E.164 phone number string (e.g. +14155552671)',
  })
  to: string;

  @ApiProperty({
    description: 'Text message body content',
    example: 'Hi Arthur! Your morning blood pressure log of 120/80 mmHg has been saved.',
  })
  @IsNotEmpty()
  @IsString()
  body: string;
}
