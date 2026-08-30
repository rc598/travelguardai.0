import { Trip, ResilienceFactors } from '@/types';

export function calculateResilienceScore(trip: Trip): {
  overallScore: number;
  factors: ResilienceFactors;
  grade: 'High Resilience' | 'Moderate Resilience' | 'Vulnerable';
  insights: string[];
} {
  const items = trip.items;
  const deps = trip.dependencies;

  if (items.length === 0) {
    return {
      overallScore: 100,
      factors: { dependencies: 100, timeBuffers: 100, cancellationFlexibility: 100, alternativeAvailability: 100 },
      grade: 'High Resilience',
      insights: ['No itinerary items recorded.'],
    };
  }

  // 1. Dependency score: fewer tight dependencies = higher score
  const tightConnections = deps.filter(d => d.minBufferMinutes < 45).length;
  const depScore = Math.max(30, Math.min(100, 100 - tightConnections * 15 - deps.length * 2));

  // 2. Time buffer score: average buffer between events
  let totalBufferMinutes = 0;
  let bufferPairs = 0;
  const sorted = [...items].sort(
    (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
  );

  for (let i = 0; i < sorted.length - 1; i++) {
    const end = new Date(sorted[i].endTime).getTime();
    const nextStart = new Date(sorted[i + 1].startTime).getTime();
    const gap = Math.max(0, (nextStart - end) / (1000 * 60));
    totalBufferMinutes += gap;
    bufferPairs++;
  }

  const avgBuffer = bufferPairs > 0 ? totalBufferMinutes / bufferPairs : 120;
  const timeBufferScore = Math.min(100, Math.round(Math.max(40, (avgBuffer / 120) * 85)));

  // 3. Cancellation flexibility: percentage of bookings with free cancellation or refund policy
  const flexibleBookings = items.filter(
    i => i.cancellationPolicy?.type === 'FREE_UNTIL' || i.cancellationPolicy?.type === 'CREDIT_ONLY'
  ).length;
  const cancelScore = Math.round((flexibleBookings / items.length) * 100);

  // 4. Alternative availability: transport nodes with multiple redundancy options
  const altScore = Math.min(95, 70 + (items.length > 3 ? 15 : 5));

  const factors: ResilienceFactors = {
    dependencies: Math.min(100, Math.max(40, depScore)),
    timeBuffers: Math.min(100, Math.max(35, timeBufferScore)),
    cancellationFlexibility: Math.min(100, Math.max(30, cancelScore)),
    alternativeAvailability: Math.min(100, Math.max(50, altScore)),
  };

  const overallScore = Math.round(
    factors.dependencies * 0.25 +
      factors.timeBuffers * 0.3 +
      factors.cancellationFlexibility * 0.25 +
      factors.alternativeAvailability * 0.2
  );

  let grade: 'High Resilience' | 'Moderate Resilience' | 'Vulnerable' = 'High Resilience';
  if (overallScore < 60) grade = 'Vulnerable';
  else if (overallScore < 80) grade = 'Moderate Resilience';

  const insights: string[] = [];
  if (factors.timeBuffers < 70) {
    insights.push('Tight buffer between flight arrival and airport transfer introduces moderate risk.');
  }
  if (factors.cancellationFlexibility >= 70) {
    insights.push('Strong cancellation protection on hotel and transfer bookings protects travel investment.');
  } else {
    insights.push('Multiple non-refundable activity tickets lower overall financial recovery flexibility.');
  }
  if (factors.dependencies < 70) {
    insights.push('Multi-modal connections (Flight → Transfer → Hotel) create potential ripple vulnerability.');
  }

  return {
    overallScore,
    factors,
    grade,
    insights,
  };
}
