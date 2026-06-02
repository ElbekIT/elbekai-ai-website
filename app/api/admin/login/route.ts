import { NextRequest, NextResponse } from 'next/server';

// Hardcoded admin password - in production, this should be stored securely
const ADMIN_PASSWORD = '1313123';
const ADMIN_TOKEN_SECRET = 'admin_secret_token_12345';

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();

    if (!password || typeof password !== 'string') {
      return NextResponse.json(
        { error: 'Password is required' },
        { status: 400 }
      );
    }

    if (password !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: 'Invalid password' },
        { status: 401 }
      );
    }

    // Generate a simple token (in production, use JWT)
    const token = Buffer.from(`${ADMIN_TOKEN_SECRET}:${Date.now()}`).toString('base64');

    return NextResponse.json({
      success: true,
      token,
      message: 'Admin login successful',
    });
  } catch (error) {
    console.error('[admin login API] Error:', error);
    return NextResponse.json(
      { error: 'Failed to login' },
      { status: 500 }
    );
  }
}
