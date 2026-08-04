import { Module } from '@nestjs/common';
import { BillingController } from './billing.controller';
import { BillingService } from './billing.service';
import { BillingRepository } from './billing.repository';
import { StripeService } from './services/stripe.service';
import { RazorpayService } from './services/razorpay.service';

@Module({
  controllers: [BillingController],
  providers: [BillingService, BillingRepository, StripeService, RazorpayService],
  exports: [BillingService, BillingRepository],
})
export class BillingModule {}
