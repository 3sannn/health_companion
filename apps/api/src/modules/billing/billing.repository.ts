import { Injectable } from '@nestjs/common';
import { prisma, Subscription, Invoice } from '@health-companion/database';

@Injectable()
export class BillingRepository {
  async findByUserId(userId: string): Promise<(Subscription & { invoices: Invoice[] }) | null> {
    return prisma.subscription.findFirst({
      where: { userId },
      include: {
        invoices: {
          orderBy: { paidAt: 'desc' },
        },
      },
    });
  }

  async findByStripeSubscriptionId(stripeSubscriptionId: string): Promise<Subscription | null> {
    return prisma.subscription.findFirst({
      where: { stripeSubscriptionId },
    });
  }

  async findByRazorpaySubscriptionId(razorpaySubscriptionId: string): Promise<Subscription | null> {
    return prisma.subscription.findFirst({
      where: { razorpaySubscriptionId },
    });
  }

  async createDefaultSubscription(userId: string): Promise<Subscription> {
    const oneMonthFromNow = new Date();
    oneMonthFromNow.setMonth(oneMonthFromNow.getMonth() + 1);

    return prisma.subscription.create({
      data: {
        userId,
        planStatus: 'FREE',
        billingStatus: 'ACTIVE',
        provider: 'STRIPE',
        currentPeriodStart: new Date(),
        currentPeriodEnd: oneMonthFromNow,
      },
    });
  }

  async updateSubscription(id: string, data: Partial<Subscription>): Promise<Subscription> {
    return prisma.subscription.update({
      where: { id },
      data,
    });
  }

  async addInvoice(subscriptionId: string, invoiceData: {
    invoiceNumber: string;
    amountPaid: number;
    currency?: string;
    status?: string;
    invoiceUrl?: string;
    paidAt?: Date;
  }): Promise<Invoice> {
    return prisma.invoice.create({
      data: {
        subscriptionId,
        invoiceNumber: invoiceData.invoiceNumber,
        amountPaid: invoiceData.amountPaid,
        currency: invoiceData.currency || 'USD',
        status: invoiceData.status || 'PAID',
        invoiceUrl: invoiceData.invoiceUrl || null,
        paidAt: invoiceData.paidAt || new Date(),
      },
    });
  }
}
