import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUrl } from 'class-validator';

export enum BillingProvider {
  STRIPE = 'STRIPE',
  RAZORPAY = 'RAZORPAY',
}

export enum SubscriptionPlanTier {
  PRO = 'PRO',
  FAMILY = 'FAMILY',
}

export class CreateCheckoutDto {
  @ApiProperty({ enum: SubscriptionPlanTier, example: 'PRO', description: 'Target plan tier to subscribe to' })
  @IsEnum(SubscriptionPlanTier)
  plan: SubscriptionPlanTier;

  @ApiProperty({ enum: BillingProvider, example: 'STRIPE', description: 'Payment gateway provider' })
  @IsEnum(BillingProvider)
  provider: BillingProvider;

  @ApiProperty({ example: 'https://app.yourhealthcompanion.com/billing/success', description: 'Success redirect URL' })
  @IsUrl()
  successUrl: string;

  @ApiProperty({ example: 'https://app.yourhealthcompanion.com/billing/cancel', description: 'Cancel redirect URL' })
  @IsUrl()
  cancelUrl: string;
}
