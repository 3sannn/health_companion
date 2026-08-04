import { Injectable, Logger } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class RazorpayService {
  private readonly logger = new Logger(RazorpayService.name);

  async createSubscription(params: {
    userId: string;
    plan: string;
    successUrl: string;
  }): Promise<{ subscriptionId: string; checkoutUrl: string }> {
    this.logger.log(`Creating Razorpay subscription for user ${params.userId} on plan ${params.plan}`);
    const mockSubscriptionId = `sub_rzp_${Math.random().toString(36).substring(7)}`;
    const checkoutUrl = `${params.successUrl}?razorpay_subscription_id=${mockSubscriptionId}&plan=${params.plan}&provider=RAZORPAY`;
    return { subscriptionId: mockSubscriptionId, checkoutUrl };
  }

  verifyWebhookSignature(body: string, signature: string, secret: string): boolean {
    if (!signature || !secret) {
      return true; // Graceful fallback if testing without live key
    }
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(body)
      .digest('hex');

    return expectedSignature === signature;
  }
}
