import { NextResponse } from 'next/server';
import { getTripById, resetTripToDemo } from '@/lib/store/trip-store';
import { calculateResilienceScore } from '@/lib/engine/resilience-engine';
import { calculateTotalRefundable } from '@/lib/engine/refund-engine';

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const trip = getTripById(params.id);
    if (!trip) {
      return NextResponse.json({ success: false, error: 'Trip not found' }, { status: 404 });
    }

    const resilience = calculateResilienceScore(trip);
    const totalRefundable = calculateTotalRefundable(trip.items);

    return NextResponse.json({
      success: true,
      trip,
      resilience,
      totalRefundable,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch trip' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const trip = resetTripToDemo(params.id);
    return NextResponse.json({ success: true, trip, message: 'Reset trip to default demo state' });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to reset trip' },
      { status: 500 }
    );
  }
}
