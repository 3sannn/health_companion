import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUrl } from 'class-validator';

export class UploadAvatarDto {
  @ApiPropertyOptional({
    description: 'URL of the uploaded avatar image (placeholder feature)',
    example: 'https://assets.yourhealthcompanion.com/avatars/user-123.jpg',
  })
  @IsOptional()
  @IsString()
  @IsUrl({}, { message: 'avatarUrl must be a valid URL string' })
  avatarUrl?: string;
}
