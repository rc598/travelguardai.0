import { NextResponse } from 'next/server';
import { applyRecoveryPlanToTrip } from '@/lib/store/trip-store';

export async function POST(req: Request) {
  try {
    const { tripId, plan } = await req.json();

    if (!tripId || !plan) {
      return NextResponse.json(
        { success: false, error: 'tripId and recovery plan are required' },
        { status: 400 }
      );
    }

    const updatedTrip = applyRecoveryPlanToTrip(tripId, plan);

    return NextResponse.json({
      success: true,
      trip: updatedTrip,
      appliedPlan: plan,
      message: `Successfully applied ${plan.title}. Itinerary timeline and resilience scores updated.`,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to apply recovery plan' },
      { status: 500 }
    );
  }
}
