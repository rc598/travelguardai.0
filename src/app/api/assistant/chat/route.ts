import { NextResponse } from 'next/server';
import { generateAssistantResponse } from '@/lib/engine/assistant-engine';
import { getTripById } from '@/lib/store/trip-store';

export async function POST(req: Request) {
  try {
    const { message, tripId, activeDisruption, impactResult, recoveryPlans } = await req.json();

    if (!message) {
      return NextResponse.json({ success: false, error: 'Message is required' }, { status: 400 });
    }

    const trip = (tripId && getTripById(tripId)) || getTripById('trip-europe-2026')!;

    const responseText = await generateAssistantResponse(message, {
      trip,
      activeDisruption,
      impactResult,
      recoveryPlans,
    });

    return NextResponse.json({
      success: true,
      reply: responseText,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Assistant failed to generate response' },
      { status: 500 }
    );
  }
}
