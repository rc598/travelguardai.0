import { NextResponse } from 'next/server';
import { addItemToTrip } from '@/lib/store/trip-store';

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const updatedTrip = addItemToTrip(params.id, body);
    return NextResponse.json({ success: true, trip: updatedTrip }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to add item to trip' },
      { status: 500 }
    );
  }
}
