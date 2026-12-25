import crypto from 'crypto';

export async function POST(request) {
  if (!process.env.RAZORPAY_KEY_ID?.startsWith('rzp_test_')) {
    return Response.json({ error: 'Only test checkout is supported.' }, { status: 503 });
  }

  try {
    const key_secret = process.env.RAZORPAY_KEY_SECRET;

    if (!key_secret) {
      return new Response(JSON.stringify({ error: 'Razorpay secret key is not configured.' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

    const body = await request.json();

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return new Response(JSON.stringify({ error: 'Missing payment verification fields.' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const generatedSignature = crypto
      .createHmac('sha256', key_secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const valid = generatedSignature === razorpay_signature;

    

    const responseData = { valid, orderId: razorpay_order_id, paymentId: razorpay_payment_id };

    return new Response(JSON.stringify(responseData), {
      status: valid ? 200 : 400,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    
    return new Response(JSON.stringify({ error: 'Verification failed' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
