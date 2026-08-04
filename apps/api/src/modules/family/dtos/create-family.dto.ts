import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateFamilyDto {
  @ApiProperty({ description: 'Family group name', example: 'The Dent Family Wellness' })
  @IsNotEmpty()
  @IsString()
  @Length(2, 100)
  name: string;
}
