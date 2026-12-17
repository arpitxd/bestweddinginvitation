import crypto from 'node:crypto';
import { describe, expect, it } from 'vitest';
import {
  getCatalogEntry,
  isValidOrderType,
  resolveOrderPricing,
  verifyRazorpaySignature,
} from '@/lib/payments/razorpay';

describe('razorpay helpers', () => {
  it('resolves authoritative server-side prices per template_id and catalog', () => {
    expect(resolveOrderPricing('single_template', 'ivory-minimalist')).toMatchObject({
      amountInr: 1999,
      amountPaise: 199900,
      planTier: 'signature',
    });
    expect(resolveOrderPricing('single_template', 'royal-heritage')).toMatchObject({
      amountInr: 2999,
      amountPaise: 299900,
      planTier: 'premium',
    });
    expect(resolveOrderPricing('single_template', 'temple-lotus')).toMatchObject({
      amountInr: 3999,
      amountPaise: 399900,
      planTier: 'royal',
    });

    expect(getCatalogEntry('planner_pack_5')).toMatchObject({
      amountInr: 6999,
      amountPaise: 699900,
      creditsDelta: 5,
    });

    expect(isValidOrderType('single_template')).toBe(true);
    expect(isValidOrderType('single_standard')).toBe(true);
    expect(isValidOrderType('invalid_plan')).toBe(false);
  });

  it('verifies valid Razorpay HMAC-SHA256 signatures and rejects tampered ones', () => {
    const secret = 'rzp_test_secret_12345';
    const orderId = 'order_ABC123';
    const paymentId = 'pay_XYZ789';

    const validSignature = crypto
      .createHmac('sha256', secret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    expect(
      verifyRazorpaySignature({
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId,
        razorpaySignature: validSignature,
        keySecret: secret,
      })
    ).toBe(true);

    expect(
      verifyRazorpaySignature({
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId,
        razorpaySignature: 'tampered_signature',
        keySecret: secret,
      })
    ).toBe(false);

    expect(
      verifyRazorpaySignature({
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId,
        razorpaySignature: validSignature,
        keySecret: '',
      })
    ).toBe(false);
  });
});
