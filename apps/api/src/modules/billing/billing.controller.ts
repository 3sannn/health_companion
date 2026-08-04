import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { BillingService } from './billing.service';
import { CreateCheckoutDto } from './dtos/create-checkout.dto';
import { ChangePlanDto } from './dtos/change-plan.dto';
import { CancelSubscriptionDto } from './dtos/cancel-subscription.dto';
import { SubscriptionStatusResponseDto } from './dtos/subscription-status-response.dto';

@ApiTags('Subscription Billing')
@Controller('api/v1/billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Get('status')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get current subscription tier status and invoice history' })
  @ApiResponse({ status: 200, type: SubscriptionStatusResponseDto })
  async getStatus(@CurrentUser('userId') userId: string): Promise<SubscriptionStatusResponseDto> {
    return this.billingService.getStatus(userId);
  }

  @Post('checkout')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create Stripe or Razorpay checkout session for subscription plan' })
  @ApiResponse({ status: 201, description: 'Returns checkout URL' })
  async createCheckout(
    @CurrentUser('userId') userId: string,
    @Body() dto: CreateCheckoutDto,
  ): Promise<{ checkoutUrl: string }> {
    return this.billingService.createCheckoutSession(userId, dto);
  }

  @Post('change-plan')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Upgrade or downgrade current subscription plan tier' })
  @ApiResponse({ status: 200, type: SubscriptionStatusResponseDto })
  async changePlan(
    @CurrentUser('userId') userId: string,
    @Body() dto: ChangePlanDto,
  ): Promise<SubscriptionStatusResponseDto> {
    return this.billingService.changePlan(userId, dto);
  }

  @Post('cancel')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Cancel active subscription (at period end or immediately)' })
  @ApiResponse({ status: 200, type: SubscriptionStatusResponseDto })
  async cancelSubscription(
    @CurrentUser('userId') userId: string,
    @Body() dto: CancelSubscriptionDto,
  ): Promise<SubscriptionStatusResponseDto> {
    return this.billingService.cancelSubscription(userId, dto);
  }

  @Post('webhooks/stripe')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Stripe webhook ingestion endpoint' })
  async handleStripeWebhook(
    @Req() req: any,
    @Headers('stripe-signature') signature: string,
  ): Promise<{ received: boolean }> {
    const payload = req.body;
    return this.billingService.handleStripeWebhook(payload, signature || '');
  }

  @Post('webhooks/razorpay')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Razorpay webhook ingestion endpoint' })
  async handleRazorpayWebhook(
    @Req() req: any,
    @Headers('x-razorpay-signature') signature: string,
  ): Promise<{ received: boolean }> {
    const payload = req.body;
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || '';
    return this.billingService.handleRazorpayWebhook(payload, signature || '', webhookSecret);
  }
}
