export interface RazorpaySuccessPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayWindow extends Window {
  Razorpay?: new (options: Record<string, unknown>) => {
    open: () => void;
    on: (event: string, handler: () => void) => void;
  };
}

let scriptPromise: Promise<boolean> | null = null;

/**
 * Lazily loads the Razorpay Standard Checkout script in the browser.
 */
export function loadRazorpayCheckoutScript(): Promise<boolean> {
  if (typeof window === 'undefined') {
    return Promise.resolve(false);
  }

  if ((window as RazorpayWindow).Razorpay) {
    return Promise.resolve(true);
  }

  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise<boolean>((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

  return scriptPromise;
}

export async function openRazorpayStandardCheckout(options: {
  keyId: string;
  amountPaise: number;
  razorpayOrderId: string;
  name: string;
  description: string;
  prefillEmail?: string | null;
  onSuccess: (payload: RazorpaySuccessPayload) => void;
  onDismiss: () => void;
}): Promise<void> {
  const loaded = await loadRazorpayCheckoutScript();
  const RazorpayCtor = (window as RazorpayWindow).Razorpay;

  if (!loaded || !RazorpayCtor) {
    throw new Error('Unable to load Razorpay Checkout. Check your network connection.');
  }

  const instance = new RazorpayCtor({
    key: options.keyId,
    amount: options.amountPaise,
    currency: 'INR',
    name: options.name,
    description: options.description,
    order_id: options.razorpayOrderId,
    prefill: options.prefillEmail ? { email: options.prefillEmail } : undefined,
    theme: { color: '#2f1422' },
    modal: {
      ondismiss: options.onDismiss,
    },
    handler: (response: RazorpaySuccessPayload) => {
      options.onSuccess(response);
    },
  });

  instance.open();
}
