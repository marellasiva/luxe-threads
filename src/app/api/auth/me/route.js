import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET;

export async function GET(request) {
  if (!SECRET || SECRET.length < 32 || !process.env.MONGODB_URI) {
    return NextResponse.json({ error: 'Accounts are not configured for this demo.' }, { status: 503 });
  }
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    // Verify token
    const decoded = jwt.verify(token, SECRET);

    await connectDB();
    const user = await User.findById(decoded.id);

    if (!user) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401 }
    );
  }
}

export async function POST(request) {
  const response = NextResponse.json(
    { success: true, message: 'Logged out successfully' }
  );

  response.cookies.set('token', '', {
    httpOnly: true,
    expires: new Date(0),
  });

  return response;
}
