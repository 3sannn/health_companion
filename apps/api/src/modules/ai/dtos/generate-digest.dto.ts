import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID } from 'class-validator';

export class GenerateDigestDto {
  @ApiProperty({ description: 'Target user ID', example: 'd3b07384-d113-424a-8742-ddb5e39626e2' })
  @IsNotEmpty()
  @IsUUID()
  userId: string;
}
