import { NextResponse } from 'next/server';
import { UserProfile } from '@/types';

export async function POST(req: Request) {
  try {
    const { usernameOrEmail, password } = await req.json();

    if (!usernameOrEmail || !password) {
      return NextResponse.json(
        { success: false, error: 'Username or email and password are required.' },
        { status: 400 }
      );
    }

    if (password.length < 4) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 4 characters long.' },
        { status: 400 }
      );
    }

    const isEmail = usernameOrEmail.includes('@');
    const username = isEmail ? usernameOrEmail.split('@')[0] : usernameOrEmail;
    const email = isEmail ? usernameOrEmail : `${username}@travelguard.ai`;

    const user: UserProfile = {
      id: `usr-${Date.now()}`,
      fullName: username
        .split(/[._-]/)
        .map((s: string) => s.charAt(0).toUpperCase() + s.slice(1))
        .join(' ') || 'Traveler',
      username,
      email,
      phone: '+91 98765 43210',
      nationality: 'Indian',
      passportNumber: 'Z8942109',
      emergencyContactName: 'Aarav Sharma (Brother)',
      emergencyContactPhone: '+91 98765 11223',
      frequentFlyerProgram: 'Star Alliance / Air India Flying Returns',
      frequentFlyerNumber: 'AI-GOLD-9921',
      loyaltyTier: 'Gold Priority Member',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      user,
      message: 'Logged in successfully.',
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Login failed' },
      { status: 500 }
    );
  }
}
