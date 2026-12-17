import crypto from 'node:crypto';
import Razorpay from 'razorpay';
import { getRazorpayEnv, isMockPaymentsEnabled } from '@/lib/env';
import {
  DEFAULT_TEMPLATE_ID,
  getTemplatePricingMeta,
} from '@/lib/payments/templatePricing';
import type { OrderType, PlanTier } from '@/types/invitation';

export interface OrderCatalogEntry {
  orderType: OrderType;
  label: string;
  description: string;
  amountInr: number;
  amountPaise: number;
  planTier: PlanTier | null;
  creditsDelta: number;
  recommended?: boolean;
}

export const ORDER_CATALOG: Record<
  Exclude<OrderType, 'single_template'>,
  OrderCatalogEntry
> = {
  single_standard: {
    orderType: 'single_standard',
    label: 'Standard',
    description:
      'Publish 1 wedding invitation with custom /i/[slug] & watermark removed.',
    amountInr: 999,
    amountPaise: 99900,
    planTier: 'standard',
    creditsDelta: 0,
  },
  single_signature: {
    orderType: 'single_signature',
    label: 'Signature',
    description:
      'Publish 1 wedding invitation with full media, music & priority support.',
    amountInr: 1999,
    amountPaise: 199900,
    planTier: 'signature',
    creditsDelta: 0,
    recommended: true,
  },
  planner_pack_5: {
    orderType: 'planner_pack_5',
    label: 'Planner 5-Pack',
    description: 'Add 5 publish credits to your workspace (₹1,400 per invite).',
    amountInr: 6999,
    amountPaise: 699900,
    planTier: null,
    creditsDelta: 5,
  },
};

export function isValidOrderType(value: unknown): value is OrderType {
  return (
    value === 'single_template' ||
    value === 'single_standard' ||
    value === 'single_signature' ||
    value === 'planner_pack_5'
  );
}

export function getCatalogEntry(
  orderType: Exclude<OrderType, 'single_template'>
): OrderCatalogEntry {
  return ORDER_CATALOG[orderType];
}

/**
 * Authoritative server-side price resolver. For `single_template`, looks up
 * the invitation's `template_id` in the template registry so client payloads
 * can never tamper with prices.
 */
export function resolveOrderPricing(
  orderType: OrderType,
  templateId?: string
): OrderCatalogEntry {
  if (orderType === 'single_template') {
    const meta = getTemplatePricingMeta(templateId ?? DEFAULT_TEMPLATE_ID);
    return {
      orderType: 'single_template',
      label: `${meta.label} (${meta.tierLabel})`,
      description: `Publish your ${meta.label} invitation on /i/[slug] with watermark removed.`,
      amountInr: meta.priceInr,
      amountPaise: meta.priceInr * 100,
      planTier: meta.tierLabel.toLowerCase(),
      creditsDelta: 0,
      recommended: true,
    };
  }

  return ORDER_CATALOG[orderType];
}

export interface CreatedGatewayOrder {
  razorpayOrderId: string;
  amountPaise: number;
  currency: 'INR';
  keyId: string;
  mockMode: boolean;
}

/**
 * Creates a Razorpay order via the official SDK, or a deterministic mock order
 * when NEXT_PUBLIC_MOCK_PAYMENTS=true.
 */
export async function createGatewayOrder(input: {
  amountPaise: number;
  receipt: string;
  notes?: Record<string, string>;
}): Promise<CreatedGatewayOrder> {
  if (isMockPaymentsEnabled()) {
    const randomSuffix = crypto.randomBytes(6).toString('hex');
    return {
      razorpayOrderId: `order_mock_${randomSuffix}`,
      amountPaise: input.amountPaise,
      currency: 'INR',
      keyId: 'rzp_test_mock_key',
      mockMode: true,
    };
  }

  const { keyId, keySecret } = getRazorpayEnv();
  if (!keyId || !keySecret) {
    throw new Error(
      'Razorpay keys are missing. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET or enable NEXT_PUBLIC_MOCK_PAYMENTS=true.'
    );
  }

  const client = new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });

  const created = await client.orders.create({
    amount: input.amountPaise,
    currency: 'INR',
    receipt: input.receipt,
    notes: input.notes,
  });

  return {
    razorpayOrderId: created.id,
    amountPaise: Number(created.amount),
    currency: 'INR',
    keyId,
    mockMode: false,
  };
}

/**
 * Verifies Razorpay Checkout HMAC-SHA256 signature using timing-safe comparison.
 */
export function verifyRazorpaySignature(input: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
  keySecret?: string;
}): boolean {
  const secret = input.keySecret ?? getRazorpayEnv().keySecret;
  if (
    !secret ||
    !input.razorpayOrderId ||
    !input.razorpayPaymentId ||
    !input.razorpaySignature
  ) {
    return false;
  }

  const expectedHex = crypto
    .createHmac('sha256', secret)
    .update(`${input.razorpayOrderId}|${input.razorpayPaymentId}`)
    .digest('hex');

  const expectedBuffer = Buffer.from(expectedHex, 'utf8');
  const providedBuffer = Buffer.from(input.razorpaySignature.trim(), 'utf8');

  if (expectedBuffer.length !== providedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuffer, providedBuffer);
}
