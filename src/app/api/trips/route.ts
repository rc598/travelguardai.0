import { NextResponse } from 'next/server';
import { getTrips, createTrip } from '@/lib/store/trip-store';

export async function GET() {
  try {
    const trips = getTrips();
    return NextResponse.json({ success: true, trips });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch trips' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newTrip = createTrip(body);
    return NextResponse.json({ success: true, trip: newTrip }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create trip' },
      { status: 500 }
    );
  }
}
