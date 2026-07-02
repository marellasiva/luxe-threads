import crypto from 'crypto';

export async function POST(request) {
  console.log('🔐 [API/Verify] Payment verification request received');

  try {
    const key_secret = process.env.RAZORPAY_KEY_SECRET;

    console.log('🔑 [API/Verify] Checking secret...');
    console.log('🔑 [API/Verify] RAZORPAY_KEY_SECRET exists:', !!key_secret);

    if (!key_secret) {
      console.error('❌ [API/Verify] Razorpay secret key not configured');
      return new Response(JSON.stringify({ error: 'Razorpay secret key is not configured.' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

    const body = await request.json();
    console.log('📤 [API/Verify] Request body:', body);

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      console.error('❌ [API/Verify] Missing verification fields', { razorpay_order_id: !!razorpay_order_id, razorpay_payment_id: !!razorpay_payment_id, razorpay_signature: !!razorpay_signature });
      return new Response(JSON.stringify({ error: 'Missing payment verification fields.' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    console.log('🔐 [API/Verify] Generating signature...');
    const generatedSignature = crypto
      .createHmac('sha256', key_secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const valid = generatedSignature === razorpay_signature;

    console.log('🔍 [API/Verify] Signature verification:', valid ? '✅ Valid' : '❌ Invalid');
    if (!valid) {
      console.log('📊 [API/Verify] Expected signature:', generatedSignature);
      console.log('📊 [API/Verify] Received signature:', razorpay_signature);
    }

    const responseData = { valid, orderId: razorpay_order_id, paymentId: razorpay_payment_id };
    console.log('📤 [API/Verify] Sending response:', responseData);

    return new Response(JSON.stringify(responseData), {
      status: valid ? 200 : 400,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('❌ [API/Verify] Catch block triggered');
    console.error('❌ [API/Verify] Error type:', error.constructor.name);
    console.error('❌ [API/Verify] Error message:', error.message);
    console.error('❌ [API/Verify] Full error:', error);
    
    return new Response(JSON.stringify({ error: 'Verification failed: ' + error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
