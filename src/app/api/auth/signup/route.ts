import { NextResponse } from 'next/server';
import { UserProfile } from '@/types';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      fullName,
      username,
      email,
      phone,
      nationality,
      passportNumber,
      emergencyContactName,
      emergencyContactPhone,
      frequentFlyerProgram,
      frequentFlyerNumber,
      password,
    } = body;

    if (!fullName || !username || !email || !password) {
      return NextResponse.json(
        { success: false, error: 'Full name, username, email, and password are required.' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 6 characters long.' },
        { status: 400 }
      );
    }

    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      fullName,
      username,
      email,
      phone: phone || '+1 555 019 2831',
      nationality: nationality || 'Global Citizen',
      passportNumber: passportNumber || 'P12345678',
      emergencyContactName: emergencyContactName || 'Emergency Family Contact',
      emergencyContactPhone: emergencyContactPhone || '+1 555 999 8888',
      frequentFlyerProgram: frequentFlyerProgram || 'Standard Traveler',
      frequentFlyerNumber: frequentFlyerNumber || 'TR-9982',
      loyaltyTier: 'Resilience Preferred Member',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      user: newUser,
      message: 'Account created successfully with full personal travel resilience profile.',
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Signup failed' },
      { status: 500 }
    );
  }
}
