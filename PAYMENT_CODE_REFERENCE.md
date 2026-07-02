# Payment Button Fix - Complete Updated Code Reference

## 📋 Files Updated

### File 1: `src/app/checkout/page.js` (Key sections)

#### ✅ Import Statement (Line 7)
```javascript
import { Check, ChevronRight, MapPin, Package, Loader2 } from 'lucide-react';
```

#### ✅ loadRazorpayScript Function
```javascript
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    console.log('📦 [Script] Checking Razorpay script...');

    if (typeof window === 'undefined') {
      console.error('❌ [Script] Not in browser environment');
      return resolve(false);
    }

    if (window.Razorpay) {
      console.log('✅ [Script] Razorpay already loaded');
      return resolve(true);
    }

    console.log('📥 [Script] Loading Razorpay script from CDN...');
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => {
      console.log('✅ [Script] Razorpay script loaded successfully');
      resolve(true);
    };
    script.onerror = () => {
      console.error('❌ [Script] Failed to load Razorpay script');
      resolve(false);
    };
    document.body.appendChild(script);
  });
};
```

#### ✅ createRazorpayOrder Function
```javascript
const createRazorpayOrder = async (amount) => {
  console.log('💳 [API] Creating Razorpay order with amount:', amount);
  
  try {
    const payload = { amount };
    console.log('📤 [API] Request payload:', payload);

    const response = await fetch('/api/razorpay/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    console.log('📥 [API] Response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('❌ [API] Error response:', errorData);
      throw new Error(errorData.error || `Failed to create order (${response.status})`);
    }

    const order = await response.json();
    console.log('✅ [API] Order response:', order);
    return order;
  } catch (error) {
    console.error('❌ [API] Fetch error:', error);
    throw error;
  }
};
```

#### ✅ verifyPayment Function
```javascript
const verifyPayment = async (payload) => {
  console.log('🔐 [Verify] Verifying payment...');
  console.log('📤 [Verify] Request payload:', payload);

  try {
    const response = await fetch('/api/razorpay/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    console.log('📥 [Verify] Response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('❌ [Verify] Error response:', errorData);
      throw new Error(errorData.error || 'Payment verification failed.');
    }

    const result = await response.json();
    console.log('✅ [Verify] Verification result:', result);
    return result;
  } catch (error) {
    console.error('❌ [Verify] Fetch error:', error);
    throw error;
  }
};
```

#### ✅ openRazorpayCheckout Function
```javascript
const openRazorpayCheckout = async (order) => {
  console.log('🔓 [Razorpay] Opening checkout with order:', order.id);

  const options = {
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    amount: order.amount,
    currency: order.currency,
    name: 'Luxe Threads',
    description: 'Your order payment',
    order_id: order.id,
    prefill: {
      name: address.name,
      email: address.email,
      contact: address.phone,
    },
    notes: {
      order_number: order.receipt,
    },
    theme: { color: '#111827' },
    handler: async function (response) {
      console.log('✅ [Razorpay] Payment handler called');
      console.log('💰 [Razorpay] Payment response:', response);

      try {
        const verify = await verifyPayment({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });

        console.log('🔍 [Razorpay] Verification result:', verify);

        if (verify.valid) {
          console.log('✅ [Razorpay] Payment verified successfully');
          const num = `LT-2026-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
          setOrderNumber(num);
          clearCart();
          setStep(3);
          console.log('🎉 [Razorpay] Order confirmation displayed, Order ID:', num);
        } else {
          console.error('❌ [Razorpay] Verification failed');
          setPaymentError('Payment verification failed. Please contact support.');
        }
      } catch (error) {
        console.error('❌ [Razorpay] Error in payment handler:', error.message);
        setPaymentError(error.message || 'An error occurred during payment processing.');
      } finally {
        setIsProcessing(false);
      }
    },
    modal: {
      ondismiss: () => {
        console.log('⚠️ [Razorpay] Checkout modal dismissed by user');
        setIsProcessing(false);
      },
    },
  };

  try {
    console.log('🚀 [Razorpay] Initializing Razorpay with key:', options.key ? '✓ Present' : '✗ Missing');
    const rzp = new window.Razorpay(options);
    rzp.open();
    console.log('✅ [Razorpay] Checkout opened successfully');
  } catch (error) {
    console.error('❌ [Razorpay] Error opening checkout:', error);
    setPaymentError('Unable to open payment checkout. Please try again.');
    setIsProcessing(false);
  }
};
```

#### ✅ handlePlaceOrder Function (Main Handler)
```javascript
const handlePlaceOrder = async () => {
  console.log('🚀 [Checkout] handlePlaceOrder called');
  
  // Validate cart
  if (items.length === 0) {
    console.warn('⚠️ [Checkout] Cart is empty');
    setPaymentError('Your cart is empty. Please add items before checkout.');
    return;
  }

  console.log('📦 [Checkout] Cart items:', items.length, 'Total:', total);

  // Validate payment amount
  if (!total || total <= 0) {
    console.error('❌ [Checkout] Invalid total amount:', total);
    setPaymentError('Invalid order total. Please check your cart.');
    setIsProcessing(false);
    return;
  }

  // Check Razorpay key
  if (!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) {
    console.error('❌ [Checkout] Razorpay key not configured');
    setPaymentError('Payment gateway not configured. Please contact support.');
    setIsProcessing(false);
    return;
  }

  setPaymentError('');
  setIsProcessing(true);

  try {
    console.log('📥 [Checkout] Loading Razorpay script...');
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      console.error('❌ [Checkout] Failed to load Razorpay script');
      throw new Error('Unable to load Razorpay checkout. Please try again.');
    }
    console.log('✅ [Checkout] Razorpay script loaded');

    console.log('📤 [Checkout] Creating order with amount:', total);
    const order = await createRazorpayOrder(total);
    console.log('✅ [Checkout] Order created:', order.id, 'Amount:', order.amount);

    console.log('🔐 [Checkout] Opening Razorpay checkout...');
    await openRazorpayCheckout(order);
  } catch (error) {
    console.error('❌ [Checkout] Error:', error.message, error);
    setPaymentError(error.message || 'Failed to create order. Please try again.');
    setIsProcessing(false);
  }
};
```

#### ✅ Error Display Section (Around line 450)
```javascript
{paymentError && (
  <div style={{ marginBottom: 'var(--space-4)', padding: 'var(--space-4)', backgroundColor: 'rgba(220, 38, 38, 0.1)', borderRadius: '4px', color: 'var(--color-danger)', fontSize: 'var(--text-sm)', border: '1px solid rgba(220, 38, 38, 0.3)' }}>
    ⚠️ {paymentError}
  </div>
)}
```

#### ✅ Pay Button (Around line 456)
```javascript
<button className="btn btn-primary btn-lg btn-full" style={{ marginTop: 'var(--space-8)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)' }} onClick={handlePlaceOrder} disabled={isProcessing} id="place-order">
  {isProcessing ? (
    <>
      <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
      Processing payment...
    </>
  ) : (
    `Pay ${formatPrice(total)}`
  )}
</button>
```

---

### File 2: `src/app/api/razorpay/order/route.js`

```javascript
'use server';

import Razorpay from 'razorpay';

export async function POST(request) {
  console.log('💳 [API/Order] Order creation request received');

  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  if (!key_id || !key_secret) {
    console.error('❌ [API/Order] Razorpay credentials missing', { key_id: !!key_id, key_secret: !!key_secret });
    return new Response(JSON.stringify({ error: 'Razorpay credentials are not configured.' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }

  try {
    const razorpay = new Razorpay({ key_id, key_secret });

    const body = await request.json();
    console.log('📤 [API/Order] Request body:', body);

    const { amount, currency = 'INR', receipt } = body;

    if (!amount || typeof amount !== 'number' || amount <= 0) {
      console.error('❌ [API/Order] Invalid amount:', amount);
      return new Response(JSON.stringify({ error: 'Invalid amount' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const options = {
      amount: Math.round(amount * 100),
      currency,
      receipt: receipt || `order_rcptid_${Date.now()}`,
      payment_capture: 1,
    };

    console.log('📊 [API/Order] Razorpay options:', { ...options, amount: `${options.amount / 100} ${currency}` });

    const order = await razorpay.orders.create(options);
    
    console.log('✅ [API/Order] Order created successfully:', { id: order.id, amount: `${order.amount / 100} ${order.currency}` });

    return new Response(JSON.stringify(order), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('❌ [API/Order] Error creating order:', error.message, error);
    return new Response(JSON.stringify({ error: error.message || 'Unable to create order' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
```

---

### File 3: `src/app/api/razorpay/verify/route.js`

```javascript
import crypto from 'crypto';

export async function POST(request) {
  console.log('🔐 [API/Verify] Payment verification request received');

  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  if (!key_secret) {
    console.error('❌ [API/Verify] Razorpay secret key not configured');
    return new Response(JSON.stringify({ error: 'Razorpay secret key is not configured.' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }

  const body = await request.json();
  console.log('📤 [API/Verify] Request body:', body);

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    console.error('❌ [API/Verify] Missing verification fields');
    return new Response(JSON.stringify({ error: 'Missing payment verification fields.' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }

  try {
    const generatedSignature = crypto
      .createHmac('sha256', key_secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const valid = generatedSignature === razorpay_signature;

    console.log('🔍 [API/Verify] Signature verification:', valid ? '✅ Valid' : '❌ Invalid');
    if (!valid) {
      console.log('📊 [API/Verify] Expected:', generatedSignature);
      console.log('📊 [API/Verify] Received:', razorpay_signature);
    }

    return new Response(JSON.stringify({ valid, orderId: razorpay_order_id, paymentId: razorpay_payment_id }), {
      status: valid ? 200 : 400,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('❌ [API/Verify] Error during verification:', error);
    return new Response(JSON.stringify({ error: 'Verification failed: ' + error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
```

---

## ✅ All Files Updated!

The complete payment flow now has:
- ✅ Comprehensive logging at every step
- ✅ Input validation and error checking
- ✅ Better error messages for users
- ✅ Loading spinner with animation
- ✅ Proper error styling
- ✅ Complete debugging capability

## 🚀 To Use This Fix

1. Copy each file section into the respective files
2. Save all files
3. Restart dev server: `npm run dev`
4. Test payment flow and check console logs
5. Refer to PAYMENT_DEBUG_GUIDE.md for testing steps
