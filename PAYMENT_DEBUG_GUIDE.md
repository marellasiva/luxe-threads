# Payment Button Debugging & Testing Guide

## 🔧 Fixes Applied

### 1. **Console Logging Throughout Payment Flow**
Added comprehensive logging at every step with emojis for easy identification:
- `🚀` - Main function calls
- `💳` - Payment/API operations
- `📤` - Request payloads
- `📥` - Response data
- `✅` - Success operations
- `❌` - Errors
- `🔐` - Security/verification
- `⚠️` - Warnings

### 2. **Enhanced Error Handling**
- Validates cart items before proceeding
- Checks if Razorpay key is configured
- Validates payment amount (must be > 0)
- Provides detailed error messages
- Includes try-catch with proper error logging

### 3. **Improved UI/UX**
- Loading spinner with animation (Loader2 icon)
- Better error message display with styling
- Button disabled state during processing
- Visual feedback showing "Processing payment..."

### 4. **API Endpoints Updated**
- `/api/razorpay/order` - Added logging and error context
- `/api/razorpay/verify` - Added detailed verification logging

## 🧪 Testing Checklist

### Step 1: Prepare Environment
```bash
# 1. Verify .env.local has these variables:
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_secret_key

# 2. Clear browser cache and DevTools console
# 3. Start development server
npm run dev
```

### Step 2: Test Payment Flow
1. **Add items to cart**
   - Click on any product
   - Select size and color
   - Click "Add to Bag"
   - Verify items appear in cart

2. **Go to Checkout**
   - Click cart icon
   - Click "Checkout" button
   - You should see Checkout page (Step 1: Shipping)

3. **Fill Shipping Address**
   - Enter all required fields:
     - Full Name
     - Email
     - Phone (10 digits)
     - Address Line 1
     - City
     - State
     - Pincode (6 digits)
   - Click "Continue to Review"

4. **Review Order**
   - Should see Step 2: Review
   - Verify all items are displayed
   - Verify order total is correct
   - (Optional) Apply coupon code if available

5. **Click Pay Button**
   - Button text should be "Pay ₹X,XXX"
   - Click the button
   - Watch browser console for logs

## 📊 Console Logging Output Expected

When you click the Pay button, watch the browser console (F12 → Console tab) for this sequence:

```
🚀 [Checkout] handlePlaceOrder called
📦 [Checkout] Cart items: 2 Total: 2249
📥 [Checkout] Loading Razorpay script...
✅ [Checkout] Razorpay script loaded
📤 [Checkout] Creating order with amount: 2249
💳 [API] Creating Razorpay order with amount: 2249
📤 [API] Request payload: {amount: 2249}
📥 [API] Response status: 200
✅ [API] Order response: {id: "order_xyz123", amount: 224900, ...}
✅ [Checkout] Order created: order_xyz123 Amount: 224900
🔓 [Razorpay] Opening checkout with order: order_xyz123
✅ [Razorpay] Checkout opened successfully
```

## 🐛 Troubleshooting Issues

### Issue: "Unable to load Razorpay checkout"
**Check:**
- Razorpay script CDN is accessible
- No browser extensions blocking scripts
- Network tab shows `checkout.razorpay.com/v1/checkout.js` loading

**Console log:** `❌ [Script] Failed to load Razorpay script`

**Fix:**
- Clear browser cache
- Try incognito mode
- Check firewall/proxy settings

### Issue: "Unable to create payment order"
**Check Console for:**
- Status code in `📥 [API] Response status:`
- Error response in `❌ [API] Error response:`

**Possible causes:**
1. **Razorpay key not set:**
   - Check `.env.local` has `NEXT_PUBLIC_RAZORPAY_KEY_ID`
   - Check server has `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`
   - Restart dev server after updating `.env.local`

2. **Invalid amount:**
   - Total should be > 0
   - Check subtotal, shipping, discount calculations
   - Console shows: `📊 [Checkout] Cart items: X Total: Y`

3. **API endpoint error (status 500):**
   - Check `/api/razorpay/order/route.js` is correct
   - Verify Razorpay SDK is installed: `npm list razorpay`
   - Check error in backend console

### Issue: "Payment verification failed"
**Check Console for:**
- `🔐 [Verify] Verifying payment...`
- `📊 [API/Verify] Signature verification: ✅ Valid or ❌ Invalid`

**If Invalid:**
- Check `RAZORPAY_KEY_SECRET` is correct in backend `.env`
- Verify payment IDs match in logs
- Razorpay webhook may need configuration

### Issue: Button doesn't respond when clicked
**Check:**
1. Browser console for ANY errors
2. Look for `🚀 [Checkout] handlePlaceOrder called`
3. Check if `isProcessing` state is stuck (true)
4. Verify cart has items: `📦 [Checkout] Cart items: X`

**If no console log:**
- Button click handler not firing
- Try hard refresh: Ctrl+Shift+R
- Check if JavaScript is enabled

## 📋 Key Console Prefixes

Use these to quickly find specific sections in console:

| Prefix | Meaning |
|--------|---------|
| `[Checkout]` | Frontend checkout component |
| `[API]` | Order creation API |
| `[Verify]` | Payment verification |
| `[Razorpay]` | Razorpay library calls |
| `[Script]` | Script loading |

## 🔐 Payment Test Credentials

For testing in sandbox mode:

**Test Card Numbers:**
- Visa: 4111 1111 1111 1111
- MasterCard: 5555 5555 5555 4444

**CVV:** Any 3 digits
**Expiry:** Any future date

## 📱 Common Error Messages

| Error | Cause | Solution |
|-------|-------|----------|
| "Cart is empty" | No items in cart | Add items before checkout |
| "Invalid order total" | Total ≤ 0 | Check price calculations |
| "Razorpay key not configured" | Missing API key | Set `NEXT_PUBLIC_RAZORPAY_KEY_ID` |
| "Failed to load Razorpay checkout" | CDN not accessible | Check internet/network |
| "Payment verification failed" | Invalid signature | Check `RAZORPAY_KEY_SECRET` |

## ✅ Verification Checklist

After applying fixes, verify:

- [ ] Button has spinner animation when clicked
- [ ] Console shows complete logging sequence
- [ ] Razorpay payment modal opens
- [ ] Can complete test payment
- [ ] Order confirmation page appears
- [ ] Order number displayed (e.g., LT-2026-ABC12)
- [ ] Cart is cleared after payment
- [ ] Error messages show with proper styling

## 🚀 Advanced Debugging

### Enable Verbose Logging
Edit checkout page and uncomment:
```javascript
console.group('🧪 Payment Debug Info');
console.log('Full order object:', order);
console.log('Cart state:', { items, total });
console.groupEnd();
```

### Network Tab Inspection
1. Open DevTools → Network tab
2. Click Pay button
3. Look for requests:
   - `POST /api/razorpay/order` (should be 200)
   - `POST /api/razorpay/verify` (should be 200)

### Test Without Razorpay
To test checkout UI without payment:
1. Comment out `await openRazorpayCheckout(order)` 
2. Manually set `setStep(3)` to see confirmation
3. This verifies UI flow works

## 📞 Still Having Issues?

Check these files for errors:
1. `src/app/checkout/page.js` - Payment handler (✅ Updated)
2. `src/app/api/razorpay/order/route.js` - Order creation (✅ Updated)
3. `src/app/api/razorpay/verify/route.js` - Verification (✅ Updated)
4. `.env.local` - Environment variables

All files have been updated with comprehensive logging!
