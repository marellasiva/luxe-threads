'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Check, ChevronRight, MapPin, Package, Loader2 } from 'lucide-react';
import { useCartStore } from '@/lib/store/cartStore';
import { useCouponStore } from '@/lib/store/couponStore';
import { formatPrice } from '@/data/products';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal', 'Delhi', 'Chandigarh',
];

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({ name: '', email: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '' });
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [errors, setErrors] = useState({});
  const [orderNumber, setOrderNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [couponMessage, setCouponMessage] = useState('');

  const { items, getSubtotal, getShippingCost, clearCart, hydrate } = useCartStore();
  const { coupons, hydrate: hydrateCoupons, getCouponByCode, deleteCoupon } = useCouponStore();

  useEffect(() => { hydrate(); }, [hydrate]);
  useEffect(() => { hydrateCoupons(); }, [hydrateCoupons]);

  const subtotal = getSubtotal();
  const shipping = getShippingCost();
  const total = subtotal + shipping - discount;

  const updateAddress = (field, value) => setAddress({ ...address, [field]: value });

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

      console.log('📥 [API] Response status:', response.status, response.statusText);
      console.log('📥 [API] Response headers:', {
        contentType: response.headers.get('content-type'),
        contentLength: response.headers.get('content-length'),
      });

      // Try to clone the response to read it as both text and JSON
      const responseText = await response.text();
      console.log('📥 [API] Raw response text:', responseText);

      if (!response.ok) {
        let errorData = {};
        try {
          errorData = responseText ? JSON.parse(responseText) : { error: `HTTP ${response.status}` };
        } catch (parseError) {
          console.error('📥 [API] JSON parse error:', parseError.message);
          errorData = { error: responseText || `HTTP ${response.status}: ${response.statusText}` };
        }
        console.error('❌ [API] Error response:', errorData);
        console.error('❌ [API] Full response status:', response.status, response.statusText);
        throw new Error(errorData.error || `Failed to create order (HTTP ${response.status})`);
      }

      let order;
      try {
        order = JSON.parse(responseText);
      } catch (parseError) {
        console.error('❌ [API] Failed to parse success response:', parseError.message);
        throw new Error('Invalid response from server');
      }

      console.log('✅ [API] Order response:', order);
      return order;
    } catch (error) {
      console.error('❌ [API] Fetch error:', error);
      throw error;
    }
  };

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
      console.log('📥 [Verify] Response headers:', response.headers.get('content-type'));

      if (!response.ok) {
        let errorData = {};
        try {
          errorData = await response.json();
        } catch (e) {
          const textResponse = await response.text();
          console.error('📥 [Verify] Raw text response:', textResponse);
          errorData = { error: textResponse || `HTTP ${response.status}` };
        }
        console.error('❌ [Verify] Error response:', errorData);
        console.error('❌ [Verify] Full response status:', response.status, response.statusText);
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

  const validateAddress = () => {
    const errs = {};
    if (!address.name.trim()) errs.name = 'Required';
    if (!address.email.trim()) errs.email = 'Required';
    if (!address.phone.trim()) errs.phone = 'Required';
    if (!address.line1.trim()) errs.line1 = 'Required';
    if (!address.city.trim()) errs.city = 'Required';
    if (!address.state) errs.state = 'Required';
    if (!address.pincode.trim() || !/^\d{6}$/.test(address.pincode)) errs.pincode = 'Valid 6-digit pincode required';
    return errs;
  };

  const handleApplyCoupon = () => {
    setCouponMessage('');
    const matched = getCouponByCode(coupon);
    if (!matched || !matched.active) {
      setDiscount(0);
      setCouponMessage('Invalid or inactive coupon code.');
      return;
    }

    if (subtotal < matched.minOrder) {
      setDiscount(0);
      setCouponMessage(`Minimum order ₹${matched.minOrder} required.`);
      return;
    }

    if (matched.type === 'percent') {
      setDiscount(Math.round((subtotal * matched.value) / 100));
    } else {
      setDiscount(matched.value);
    }
    setCouponMessage(`Coupon applied: ${matched.code}`);
  };

  const handleContinue = () => {
    const errs = validateAddress();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStep(2);
  };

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

  const stepIndicator = (
    <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-10)', padding: 'var(--space-6) 0' }}>
      {[
        { num: 1, label: 'Shipping', icon: MapPin },
        { num: 2, label: 'Review', icon: Package },
        { num: 3, label: 'Confirmation', icon: Check },
      ].map(({ num, label, icon: Icon }, idx) => (
        <div key={num} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
            backgroundColor: step >= num ? 'var(--color-jet)' : 'var(--color-gray-200)',
            color: step >= num ? 'var(--color-white)' : 'var(--color-gray-500)',
            fontSize: 'var(--text-sm)', fontWeight: 600,
          }}>
            {step > num ? <Check size={16} /> : num}
          </div>
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: step === num ? 600 : 400, color: step >= num ? 'var(--color-jet)' : 'var(--color-gray-400)' }} className="hide-mobile">
            {label}
          </span>
          {idx < 2 && <ChevronRight size={16} style={{ color: 'var(--color-gray-300)', margin: '0 var(--space-2)' }} className="hide-mobile" />}
        </div>
      ))}
    </div>
  );

  if (items.length === 0 && step !== 3) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: 'var(--space-32) 0' }}>
        <h1 className="heading-3" style={{ marginBottom: 'var(--space-4)' }}>Your bag is empty</h1>
        <Link href="/shop" className="btn btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: '800px', padding: 'var(--space-8) var(--space-4) var(--space-20)' }} id="checkout-page">
      <h1 className="heading-3" style={{ textAlign: 'center', marginBottom: 'var(--space-2)' }}>Checkout</h1>
      {stepIndicator}

      {/* STEP 1: Shipping */}
      {step === 1 && (
        <div>
          <h2 className="heading-5" style={{ marginBottom: 'var(--space-6)' }}>Shipping Address</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label htmlFor="checkout-name" className="form-label">Full Name *</label>
              <input id="checkout-name" className={`form-input ${errors.name ? 'form-input-error' : ''}`} value={address.name} onChange={(e) => updateAddress('name', e.target.value)} placeholder="John Doe" />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="checkout-email" className="form-label">Email *</label>
              <input id="checkout-email" type="email" className={`form-input ${errors.email ? 'form-input-error' : ''}`} value={address.email} onChange={(e) => updateAddress('email', e.target.value)} placeholder="you@example.com" />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="checkout-phone" className="form-label">Phone *</label>
              <input id="checkout-phone" type="tel" className={`form-input ${errors.phone ? 'form-input-error' : ''}`} value={address.phone} onChange={(e) => updateAddress('phone', e.target.value)} placeholder="98765 43210" />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label htmlFor="checkout-line1" className="form-label">Address Line 1 *</label>
              <input id="checkout-line1" className={`form-input ${errors.line1 ? 'form-input-error' : ''}`} value={address.line1} onChange={(e) => updateAddress('line1', e.target.value)} placeholder="House/Flat No., Building Name" />
              {errors.line1 && <span className="form-error">{errors.line1}</span>}
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label htmlFor="checkout-line2" className="form-label">Address Line 2</label>
              <input id="checkout-line2" className="form-input" value={address.line2} onChange={(e) => updateAddress('line2', e.target.value)} placeholder="Street, Area, Landmark" />
            </div>
            <div className="form-group">
              <label htmlFor="checkout-city" className="form-label">City *</label>
              <input id="checkout-city" className={`form-input ${errors.city ? 'form-input-error' : ''}`} value={address.city} onChange={(e) => updateAddress('city', e.target.value)} placeholder="Mumbai" />
              {errors.city && <span className="form-error">{errors.city}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="checkout-state" className="form-label">State *</label>
              <select id="checkout-state" className={`form-select ${errors.state ? 'form-input-error' : ''}`} value={address.state} onChange={(e) => updateAddress('state', e.target.value)}>
                <option value="">Select State</option>
                {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.state && <span className="form-error">{errors.state}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="checkout-pincode" className="form-label">Pincode *</label>
              <input id="checkout-pincode" className={`form-input ${errors.pincode ? 'form-input-error' : ''}`} value={address.pincode} onChange={(e) => updateAddress('pincode', e.target.value)} placeholder="400001" maxLength={6} />
              {errors.pincode && <span className="form-error">{errors.pincode}</span>}
            </div>
          </div>
          <button className="btn btn-primary btn-lg btn-full" style={{ marginTop: 'var(--space-8)' }} onClick={handleContinue} id="continue-to-review">
            Continue to Review
          </button>
        </div>
      )}

      {/* STEP 2: Review */}
      {step === 2 && (
        <div>
          {/* Shipping Summary */}
          <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--color-gray-50)', marginBottom: 'var(--space-8)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
              <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Shipping Address</h3>
              <button onClick={() => setStep(1)} style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gold)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Edit</button>
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-600)' }}>
              {address.name} • {address.phone}<br />
              {address.line1}{address.line2 ? `, ${address.line2}` : ''}<br />
              {address.city}, {address.state} — {address.pincode}
            </p>
          </div>

          {/* Cart Items */}
          <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-4)', letterSpacing: 'var(--tracking-wider)', textTransform: 'uppercase' }}>Order Items</h3>
          {items.map((item) => (
            <div key={item.id} style={{ display: 'flex', gap: 'var(--space-4)', padding: 'var(--space-4) 0', borderBottom: '1px solid var(--color-gray-100)' }}>
              <div style={{ position: 'relative', width: 64, height: 80, flexShrink: 0, backgroundColor: 'var(--color-gray-100)' }}>
                <Image src={item.image} alt={item.name} fill sizes="64px" style={{ objectFit: 'cover' }} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{item.name}</p>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-500)' }}>{item.size} / {item.color} × {item.quantity}</p>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{formatPrice(item.price * item.quantity)}</p>
            </div>
          ))}

          {/* Coupon */}
          <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-6)' }}>
            <input className="form-input" placeholder="Coupon code (try LUXE10)" value={coupon} onChange={(e) => setCoupon(e.target.value)} style={{ flex: 1 }} id="coupon-input" />
            <button className="btn btn-secondary" onClick={handleApplyCoupon} id="apply-coupon">Apply</button>
          </div>
          {couponMessage && (
            <p style={{ fontSize: 'var(--text-sm)', marginTop: 'var(--space-2)', color: discount > 0 ? 'var(--color-success)' : 'var(--color-danger)' }}>
              {couponMessage}
            </p>
          )}

          {/* Order Summary */}
          <div style={{ borderTop: '1px solid var(--color-gray-200)', marginTop: 'var(--space-8)', paddingTop: 'var(--space-6)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-3)', fontSize: 'var(--text-sm)' }}>
              <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-3)', fontSize: 'var(--text-sm)' }}>
              <span>Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
            </div>
            {discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--color-success)' }}>
                <span>Discount</span><span>-{formatPrice(discount)}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-gray-200)', fontSize: 'var(--text-lg)', fontWeight: 700 }}>
              <span>Total</span><span>{formatPrice(total)}</span>
            </div>
          </div>

          {paymentError && (
            <div style={{ marginBottom: 'var(--space-4)', padding: 'var(--space-4)', backgroundColor: 'rgba(220, 38, 38, 0.1)', borderRadius: '4px', color: 'var(--color-danger)', fontSize: 'var(--text-sm)', border: '1px solid rgba(220, 38, 38, 0.3)' }}>
              ⚠️ {paymentError}
            </div>
          )}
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
          <button className="btn btn-ghost btn-full" style={{ marginTop: 'var(--space-3)' }} onClick={() => setStep(1)} disabled={isProcessing}>
            ← Back to Shipping
          </button>
        </div>
      )}

      {/* STEP 3: Confirmation */}
      {step === 3 && (
        <div style={{ textAlign: 'center', padding: 'var(--space-12) 0' }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%', backgroundColor: 'var(--color-success-light)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-6)',
          }}>
            <Check size={40} style={{ color: 'var(--color-success)' }} />
          </div>
          <h2 className="heading-3" style={{ marginBottom: 'var(--space-2)' }}>Order Placed Successfully!</h2>
          <p style={{ color: 'var(--color-gray-500)', fontSize: 'var(--text-md)', marginBottom: 'var(--space-2)' }}>
            Thank you for shopping with LUXE THREADS
          </p>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)', marginBottom: 'var(--space-8)' }}>
            Order Number: <strong style={{ color: 'var(--color-jet)' }}>{orderNumber}</strong>
          </p>
          <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--color-gray-50)', display: 'inline-block', textAlign: 'left', marginBottom: 'var(--space-8)' }}>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-600)', marginBottom: 'var(--space-2)' }}>
              A confirmation email has been sent to <strong>{address.email}</strong>
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-600)' }}>
              Estimated delivery: 5-7 business days
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/shop" className="btn btn-primary btn-lg">Continue Shopping</Link>
            <Link href="/account/orders" className="btn btn-secondary btn-lg">Track Order</Link>
          </div>
        </div>
      )}
    </div>
  );
}
