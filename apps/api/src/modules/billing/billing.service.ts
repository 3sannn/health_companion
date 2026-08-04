import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { BillingRepository } from './billing.repository';
import { StripeService } from './services/stripe.service';
import { RazorpayService } from './services/razorpay.service';
import { CreateCheckoutDto, BillingProvider } from './dtos/create-checkout.dto';
import { ChangePlanDto, TargetPlanTier } from './dtos/change-plan.dto';
import { CancelSubscriptionDto } from './dtos/cancel-subscription.dto';
import { SubscriptionStatusResponseDto } from './dtos/subscription-status-response.dto';

@Injectable()
export class BillingService {
  constructor(
    private readonly billingRepository: BillingRepository,
    private readonly stripeService: StripeService,
    private readonly razorpayService: RazorpayService,
  ) {}

  async getStatus(userId: string): Promise<SubscriptionStatusResponseDto> {
    let subscription = await this.billingRepository.findByUserId(userId);
    if (!subscription) {
      subscription = (await this.billingRepository.createDefaultSubscription(userId)) as any;
      subscription = await this.billingRepository.findByUserId(userId);
    }

    return this.mapToResponseDto(subscription!);
  }

  async createCheckoutSession(userId: string, dto: CreateCheckoutDto): Promise<{ checkoutUrl: string }> {
    await this.getStatus(userId);

    if (dto.provider === BillingProvider.STRIPE) {
      const result = await this.stripeService.createCheckoutSession({
        userId,
        plan: dto.plan,
        successUrl: dto.successUrl,
        cancelUrl: dto.cancelUrl,
      });
      return { checkoutUrl: result.checkoutUrl };
    } else {
      const result = await this.razorpayService.createSubscription({
        userId,
        plan: dto.plan,
        successUrl: dto.successUrl,
      });
      return { checkoutUrl: result.checkoutUrl };
    }
  }

  async changePlan(userId: string, dto: ChangePlanDto): Promise<SubscriptionStatusResponseDto> {
    const subscription = await this.getStatus(userId);

    const updated = await this.billingRepository.updateSubscription(subscription.id, {
      planStatus: dto.targetPlan,
      billingStatus: 'ACTIVE',
      cancelAtPeriodEnd: false,
    });

    const fullSub = await this.billingRepository.findByUserId(userId);
    return this.mapToResponseDto(fullSub!);
  }

  async cancelSubscription(userId: string, dto: CancelSubscriptionDto): Promise<SubscriptionStatusResponseDto> {
    const subscription = await this.getStatus(userId);

    if (dto.cancelAtPeriodEnd) {
      await this.billingRepository.updateSubscription(subscription.id, {
        cancelAtPeriodEnd: true,
      });
    } else {
      await this.billingRepository.updateSubscription(subscription.id, {
        planStatus: 'FREE',
        billingStatus: 'CANCELED',
        cancelAtPeriodEnd: false,
      });
    }

    const fullSub = await this.billingRepository.findByUserId(userId);
    return this.mapToResponseDto(fullSub!);
  }

  async processPaymentSuccess(userId: string, plan: string, provider: string, invoiceNumber?: string, amount?: number): Promise<void> {
    const currentSub = await this.getStatus(userId);

    const nextPeriodEnd = new Date();
    nextPeriodEnd.setMonth(nextPeriodEnd.getMonth() + 1);

    await this.billingRepository.updateSubscription(currentSub.id, {
      planStatus: plan,
      billingStatus: 'ACTIVE',
      provider,
      cancelAtPeriodEnd: false,
      currentPeriodStart: new Date(),
      currentPeriodEnd: nextPeriodEnd,
    });

    await this.billingRepository.addInvoice(currentSub.id, {
      invoiceNumber: invoiceNumber || `INV-${Date.now()}`,
      amountPaid: amount || (plan === 'FAMILY' ? 19.99 : 9.99),
      currency: 'USD',
      status: 'PAID',
    });
  }

  async handleStripeWebhook(payload: any, signature: string): Promise<{ received: boolean }> {
    const event = await this.stripeService.verifyWebhookSignature(payload, signature);

    if (event.type === 'checkout.session.completed' || event.type === 'invoice.payment_succeeded') {
      const session = event.data?.object || {};
      const userId = session.client_reference_id || session.metadata?.userId;
      const plan = session.metadata?.plan || 'PRO';

      if (userId) {
        await this.processPaymentSuccess(userId, plan, 'STRIPE');
      }
    } else if (event.type === 'customer.subscription.deleted') {
      const subId = event.data?.object?.id;
      if (subId) {
        const sub = await this.billingRepository.findByStripeSubscriptionId(subId);
        if (sub) {
          await this.billingRepository.updateSubscription(sub.id, {
            planStatus: 'FREE',
            billingStatus: 'CANCELED',
          });
        }
      }
    }

    return { received: true };
  }

  async handleRazorpayWebhook(payload: any, signature: string, secret: string): Promise<{ received: boolean }> {
    const rawString = typeof payload === 'string' ? payload : JSON.stringify(payload);
    const isValid = this.razorpayService.verifyWebhookSignature(rawString, signature, secret);

    if (!isValid) {
      throw new BadRequestException('Invalid Razorpay signature');
    }

    const event = typeof payload === 'string' ? JSON.parse(payload) : payload;

    if (event.event === 'subscription.charged') {
      const notes = event.payload?.subscription?.entity?.notes || {};
      const userId = notes.userId;
      const plan = notes.plan || 'PRO';

      if (userId) {
        await this.processPaymentSuccess(userId, plan, 'RAZORPAY');
      }
    } else if (event.event === 'subscription.cancelled') {
      const rzpSubId = event.payload?.subscription?.entity?.id;
      if (rzpSubId) {
        const sub = await this.billingRepository.findByRazorpaySubscriptionId(rzpSubId);
        if (sub) {
          await this.billingRepository.updateSubscription(sub.id, {
            planStatus: 'FREE',
            billingStatus: 'CANCELED',
          });
        }
      }
    }

    return { received: true };
  }

  private mapToResponseDto(subscription: any): SubscriptionStatusResponseDto {
    return {
      id: subscription.id,
      userId: subscription.userId,
      provider: subscription.provider,
      planStatus: subscription.planStatus,
      billingStatus: subscription.billingStatus,
      cancelAtPeriodEnd: subscription.cancelAtPeriodEnd,
      currentPeriodStart: subscription.currentPeriodStart,
      currentPeriodEnd: subscription.currentPeriodEnd,
      invoices: (subscription.invoices || []).map((inv: any) => ({
        id: inv.id,
        invoiceNumber: inv.invoiceNumber,
        amountPaid: Number(inv.amountPaid),
        currency: inv.currency,
        status: inv.status,
        invoiceUrl: inv.invoiceUrl,
        paidAt: inv.paidAt,
      })),
    };
  }
}
