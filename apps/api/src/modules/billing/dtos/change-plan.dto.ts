import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';

export enum TargetPlanTier {
  FREE = 'FREE',
  PRO = 'PRO',
  FAMILY = 'FAMILY',
}

export class ChangePlanDto {
  @ApiProperty({ enum: TargetPlanTier, example: 'FAMILY', description: 'Target plan tier to upgrade or downgrade to' })
  @IsEnum(TargetPlanTier)
  targetPlan: TargetPlanTier;
}
