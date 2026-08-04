import { ApiProperty } from '@nestjs/swagger';

export class InvoiceResponseDto {
  @ApiProperty({ example: 'inv-uuid-123' })
  id: string;

  @ApiProperty({ example: 'INV-2026-001' })
  invoiceNumber: string;

  @ApiProperty({ example: 9.99 })
  amountPaid: number;

  @ApiProperty({ example: 'USD' })
  currency: string;

  @ApiProperty({ example: 'PAID' })
  status: string;

  @ApiProperty({ example: 'https://pay.stripe.com/receipts/inv-123.pdf', nullable: true })
  invoiceUrl: string | null;

  @ApiProperty({ example: '2026-08-04T10:00:00.000Z' })
  paidAt: Date;
}

export class SubscriptionStatusResponseDto {
  @ApiProperty({ example: 'sub-uuid-123' })
  id: string;

  @ApiProperty({ example: 'user-uuid-123' })
  userId: string;

  @ApiProperty({ example: 'STRIPE' })
  provider: string;

  @ApiProperty({ example: 'PRO' })
  planStatus: string;

  @ApiProperty({ example: 'ACTIVE' })
  billingStatus: string;

  @ApiProperty({ example: false })
  cancelAtPeriodEnd: boolean;

  @ApiProperty({ example: '2026-08-04T10:00:00.000Z' })
  currentPeriodStart: Date;

  @ApiProperty({ example: '2026-09-04T10:00:00.000Z' })
  currentPeriodEnd: Date;

  @ApiProperty({ type: [InvoiceResponseDto] })
  invoices: InvoiceResponseDto[];
}
