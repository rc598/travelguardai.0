import { NextResponse } from 'next/server';
import { simulateDisruptionOnTrip } from '@/lib/store/trip-store';

export async function POST(req: Request) {
  try {
    const { tripId, disruption } = await req.json();

    if (!tripId || !disruption) {
      return NextResponse.json(
        { success: false, error: 'tripId and disruption payload are required' },
        { status: 400 }
      );
    }

    const result = simulateDisruptionOnTrip(tripId, disruption);

    return NextResponse.json({
      success: true,
      trip: result.trip,
      impactResult: result.impactResult,
      recoveryPlans: result.recoveryPlans,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Disruption simulation failed' },
      { status: 500 }
    );
  }
}
