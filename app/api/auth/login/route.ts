import { NextRequest, NextResponse } from 'next/server';
import { verifyPassword } from '@/lib/auth';

const ADMIN_EMAIL = 'admin@libaz.com';
const ADMIN_PASSWORD = 'iqbal123';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password required' },
        { status: 400 }
      );
    }

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const response = NextResponse.json({
        user: {
          id: 1,
          email: ADMIN_EMAIL,
          role: 'admin'
        }
      });

      response.cookies.set('user_session', JSON.stringify({
        id: 1,
        email: ADMIN_EMAIL,
        role: 'admin'
      }), {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60
      });

      return response;
    }

    return NextResponse.json(
      { error: 'Invalid credentials' },
      { status: 401 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
