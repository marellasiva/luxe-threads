import Razorpay from 'razorpay';

export async function POST(request) {
  if (!process.env.RAZORPAY_KEY_ID?.startsWith('rzp_test_')) {
    return Response.json({ error: 'Only test checkout is supported.' }, { status: 503 });
  }

  try {
    const key_id = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;

    if (!key_id || !key_secret) {
      const msg = 'Razorpay credentials are not configured.';
      return new Response(JSON.stringify({ error: msg }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

    // Check if credentials are placeholder values
    if (key_id.includes('your_razorpay') || key_secret.includes('your_razorpay')) {
      const msg = 'Razorpay credentials appear to be placeholder values. Use test credentials in .env.local';
      return new Response(JSON.stringify({ error: msg }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

    let razorpay;
    try {
      razorpay = new Razorpay({ key_id, key_secret });
    } catch (initError) {
      throw initError;
    }

    const body = await request.json();

    const { amount, currency = 'INR', receipt } = body;

    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return new Response(JSON.stringify({ error: 'Invalid amount' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const options = {
      amount: Math.round(amount * 100),
      currency,
      receipt: receipt || `order_rcptid_${Date.now()}`,
      payment_capture: 1,
    };

    let order;
    try {
      order = await razorpay.orders.create(options);
    } catch (createError) {
      throw new Error(`Razorpay API error: ${createError.message || createError.description || 'Unknown error'}`);
    }

    return new Response(JSON.stringify(order), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    
    const errorResponse = {
      error: 'Unable to create order',
    };
    
    return new Response(JSON.stringify(errorResponse), { 
      status: 500, 
      headers: { 'Content-Type': 'application/json' } 
    });
  }
}
