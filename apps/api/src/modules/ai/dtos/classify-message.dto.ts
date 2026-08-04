import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class ClassifyMessageDto {
  @ApiProperty({
    description: 'Inbound message text from WhatsApp user',
    example: 'BP 120/80',
  })
  @IsNotEmpty()
  @IsString()
  message: string;
}
