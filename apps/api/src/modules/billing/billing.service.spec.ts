import { BillingService } from './billing.service';
import { BillingRepository } from './billing.repository';
import { StripeService } from './services/stripe.service';
import { RazorpayService } from './services/razorpay.service';
import { BillingProvider, SubscriptionPlanTier } from './dtos/create-checkout.dto';
import { TargetPlanTier } from './dtos/change-plan.dto';

describe('BillingService Unit Tests', () => {
  let billingService: BillingService;
  let mockBillingRepository: jest.Mocked<Partial<BillingRepository>>;
  let mockStripeService: jest.Mocked<Partial<StripeService>>;
  let mockRazorpayService: jest.Mocked<Partial<RazorpayService>>;

  const mockSub = {
    id: 'sub-uuid-123',
    userId: 'user-uuid-123',
    stripeCustomerId: 'cus_123',
    stripeSubscriptionId: 'sub_123',
    razorpayCustomerId: null,
    razorpaySubscriptionId: null,
    provider: 'STRIPE',
    planStatus: 'FREE',
    billingStatus: 'ACTIVE',
    cancelAtPeriodEnd: false,
    currentPeriodStart: new Date('2026-08-04T10:00:00.000Z'),
    currentPeriodEnd: new Date('2026-09-04T10:00:00.000Z'),
    createdAt: new Date('2026-08-04T10:00:00.000Z'),
    updatedAt: new Date('2026-08-04T10:00:00.000Z'),
    invoices: [],
  };

  beforeEach(() => {
    mockBillingRepository = {
      findByUserId: jest.fn(),
      createDefaultSubscription: jest.fn(),
      updateSubscription: jest.fn(),
      addInvoice: jest.fn(),
    };

    mockStripeService = {
      createCheckoutSession: jest.fn(),
      verifyWebhookSignature: jest.fn(),
    };

    mockRazorpayService = {
      createSubscription: jest.fn(),
      verifyWebhookSignature: jest.fn(),
    };

    billingService = new BillingService(
      mockBillingRepository as BillingRepository,
      mockStripeService as StripeService,
      mockRazorpayService as RazorpayService,
    );
  });

  it('should fetch status or create default FREE subscription if none exists', async () => {
    mockBillingRepository.findByUserId!.mockResolvedValueOnce(null).mockResolvedValueOnce(mockSub as any);
    mockBillingRepository.createDefaultSubscription!.mockResolvedValue(mockSub as any);

    const result = await billingService.getStatus('user-uuid-123');

    expect(mockBillingRepository.createDefaultSubscription).toHaveBeenCalledWith('user-uuid-123');
    expect(result.planStatus).toEqual('FREE');
    expect(result.userId).toEqual('user-uuid-123');
  });

  it('should create Stripe checkout session URL', async () => {
    mockBillingRepository.findByUserId!.mockResolvedValue(mockSub as any);
    mockStripeService.createCheckoutSession!.mockResolvedValue({
      checkoutUrl: 'https://checkout.stripe.com/test',
      sessionId: 'cs_test_123',
    });

    const result = await billingService.createCheckoutSession('user-uuid-123', {
      plan: SubscriptionPlanTier.PRO,
      provider: BillingProvider.STRIPE,
      successUrl: 'https://example.com/success',
      cancelUrl: 'https://example.com/cancel',
    });

    expect(result.checkoutUrl).toEqual('https://checkout.stripe.com/test');
  });

  it('should upgrade or downgrade plan tier directly', async () => {
    mockBillingRepository.findByUserId!.mockResolvedValue(mockSub as any);
    mockBillingRepository.updateSubscription!.mockResolvedValue({
      ...mockSub,
      planStatus: 'FAMILY',
    } as any);

    const result = await billingService.changePlan('user-uuid-123', {
      targetPlan: TargetPlanTier.FAMILY,
    });

    expect(mockBillingRepository.updateSubscription).toHaveBeenCalledWith(
      'sub-uuid-123',
      expect.objectContaining({ planStatus: TargetPlanTier.FAMILY }),
    );
  });

  it('should cancel subscription at period end', async () => {
    mockBillingRepository.findByUserId!.mockResolvedValue(mockSub as any);

    await billingService.cancelSubscription('user-uuid-123', {
      cancelAtPeriodEnd: true,
    });

    expect(mockBillingRepository.updateSubscription).toHaveBeenCalledWith(
      'sub-uuid-123',
      { cancelAtPeriodEnd: true },
    );
  });

  it('should process payment success and generate invoice record', async () => {
    mockBillingRepository.findByUserId!.mockResolvedValue(mockSub as any);

    await billingService.processPaymentSuccess('user-uuid-123', 'PRO', 'STRIPE', 'INV-1001', 9.99);

    expect(mockBillingRepository.updateSubscription).toHaveBeenCalledWith(
      'sub-uuid-123',
      expect.objectContaining({ planStatus: 'PRO', billingStatus: 'ACTIVE' }),
    );
    expect(mockBillingRepository.addInvoice).toHaveBeenCalledWith(
      'sub-uuid-123',
      expect.objectContaining({ invoiceNumber: 'INV-1001', amountPaid: 9.99 }),
    );
  });
});
