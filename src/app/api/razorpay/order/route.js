import Razorpay from 'razorpay';

export async function POST(request) {
  console.log('💳 [API/Order] Order creation request received');

  try {
    const key_id = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;

    console.log('🔑 [API/Order] Checking credentials...');
    console.log('🔑 [API/Order] RAZORPAY_KEY_ID exists:', !!key_id);
    console.log('🔑 [API/Order] RAZORPAY_KEY_SECRET exists:', !!key_secret);

    if (!key_id || !key_secret) {
      const msg = 'Razorpay credentials are not configured.';
      console.error('❌ [API/Order]', msg);
      return new Response(JSON.stringify({ error: msg }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

    // Check if credentials are placeholder values
    if (key_id.includes('your_razorpay') || key_secret.includes('your_razorpay')) {
      const msg = 'Razorpay credentials appear to be placeholder values. Please set real credentials in .env.local';
      console.error('❌ [API/Order]', msg);
      console.error('❌ [API/Order] KEY_ID:', key_id);
      console.error('❌ [API/Order] KEY_SECRET:', key_secret);
      return new Response(JSON.stringify({ error: msg }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

    console.log('🚀 [API/Order] Initializing Razorpay with key:', key_id.substring(0, 10) + '...');
    let razorpay;
    try {
      razorpay = new Razorpay({ key_id, key_secret });
      console.log('✅ [API/Order] Razorpay initialized successfully');
    } catch (initError) {
      console.error('❌ [API/Order] Failed to initialize Razorpay:', initError.message);
      throw initError;
    }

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

    console.log('📊 [API/Order] Razorpay options:', { amount: `${options.amount / 100} ${currency}`, currency, receipt: options.receipt });

    console.log('📡 [API/Order] Calling razorpay.orders.create()...');
    let order;
    try {
      order = await razorpay.orders.create(options);
      console.log('✅ [API/Order] Order created successfully:', { id: order.id, amount: `${order.amount / 100} ${order.currency}` });
    } catch (createError) {
      console.error('❌ [API/Order] razorpay.orders.create() failed');
      console.error('❌ [API/Order] Error message:', createError.message);
      console.error('❌ [API/Order] Error status code:', createError.statusCode);
      console.error('❌ [API/Order] Error description:', createError.description);
      console.error('❌ [API/Order] Full error:', createError);
      throw new Error(`Razorpay API error: ${createError.message || createError.description || 'Unknown error'}`);
    }

    return new Response(JSON.stringify(order), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('❌ [API/Order] Catch block triggered');
    console.error('❌ [API/Order] Error type:', error.constructor.name);
    console.error('❌ [API/Order] Error message:', error.message);
    console.error('❌ [API/Order] Full error:', error);
    
    const errorResponse = {
      error: error.message || 'Unable to create order',
    };
    
    return new Response(JSON.stringify(errorResponse), { 
      status: 500, 
      headers: { 'Content-Type': 'application/json' } 
    });
  }
}
