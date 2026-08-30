import {
  Trip,
  ItineraryItem,
  DisruptionInput,
  ImpactAnalysisResult,
  RecoveryPlan,
} from '@/types';
import { INITIAL_TRIPS } from '@/lib/data/mock-trips';
import { analyzeDisruptionImpact } from '@/lib/engine/impact-engine';
import { generateRecoveryPlans } from '@/lib/engine/recovery-engine';
import { calculateResilienceScore } from '@/lib/engine/resilience-engine';

// In-memory persistent store across requests for runtime session
let tripsStore: Trip[] = JSON.parse(JSON.stringify(INITIAL_TRIPS));

export function getTrips(): Trip[] {
  return tripsStore;
}

export function getTripById(id: string): Trip | undefined {
  return tripsStore.find(t => t.id === id);
}

export function createTrip(newTrip: Omit<Trip, 'id' | 'resilienceScore' | 'resilienceFactors' | 'status'>): Trip {
  const id = `trip-${Date.now()}`;
  const initialResilience = calculateResilienceScore({
    id,
    ...newTrip,
    resilienceScore: 80,
    resilienceFactors: { dependencies: 75, timeBuffers: 80, cancellationFlexibility: 80, alternativeAvailability: 85 },
    status: 'ACTIVE',
    items: newTrip.items || [],
    dependencies: newTrip.dependencies || [],
  });

  const trip: Trip = {
    id,
    ...newTrip,
    resilienceScore: initialResilience.overallScore,
    resilienceFactors: initialResilience.factors,
    status: 'ACTIVE',
    items: newTrip.items || [],
    dependencies: newTrip.dependencies || [],
  };

  tripsStore.unshift(trip);
  return trip;
}

export function addItemToTrip(tripId: string, item: Omit<ItineraryItem, 'id' | 'tripId'>): Trip {
  const tripIndex = tripsStore.findIndex(t => t.id === tripId);
  if (tripIndex === -1) throw new Error('Trip not found');

  const trip = tripsStore[tripIndex];
  const newItem: ItineraryItem = {
    id: `item-${Date.now()}`,
    tripId,
    ...item,
  };

  trip.items.push(newItem);

  // Recalculate resilience
  const res = calculateResilienceScore(trip);
  trip.resilienceScore = res.overallScore;
  trip.resilienceFactors = res.factors;

  tripsStore[tripIndex] = { ...trip };
  return tripsStore[tripIndex];
}

export function simulateDisruptionOnTrip(
  tripId: string,
  disruption: DisruptionInput
): {
  trip: Trip;
  impactResult: ImpactAnalysisResult;
  recoveryPlans: RecoveryPlan[];
} {
  const trip = getTripById(tripId);
  if (!trip) throw new Error('Trip not found');

  const impactResult = analyzeDisruptionImpact(trip, disruption);
  const recoveryPlans = generateRecoveryPlans(trip, disruption, impactResult);

  // Mark items status in trip
  const updatedItems = trip.items.map(item => {
    const affected = impactResult.affectedItems.find(a => a.itemId === item.id);
    if (affected) {
      return {
        ...item,
        status: affected.status,
        disruptionReason: affected.impactReason,
        delayMinutes: affected.delayMinutes,
      };
    }
    return {
      ...item,
      status: 'SAFE' as const,
      disruptionReason: undefined,
      delayMinutes: undefined,
    };
  });

  trip.items = updatedItems;
  trip.activeDisruption = disruption;
  trip.status = 'DISRUPTED';

  // Temporarily lower resilience score during active disruption
  trip.resilienceScore = Math.max(35, trip.resilienceScore - 28);

  return {
    trip,
    impactResult,
    recoveryPlans,
  };
}

export function applyRecoveryPlanToTrip(tripId: string, plan: RecoveryPlan): Trip {
  const tripIndex = tripsStore.findIndex(t => t.id === tripId);
  if (tripIndex === -1) throw new Error('Trip not found');

  const trip = tripsStore[tripIndex];

  // Update schedule of items based on plan
  trip.items = trip.items.map(originalItem => {
    const scheduled = plan.updatedSchedule.find(s => s.itemId === originalItem.id);
    if (scheduled) {
      return {
        ...originalItem,
        startTime: scheduled.startTime,
        endTime: scheduled.endTime,
        status: 'ALTERNATIVE',
        notes: scheduled.note || originalItem.notes,
        disruptionReason: undefined,
      };
    }
    return {
      ...originalItem,
      status: 'SAFE',
      disruptionReason: undefined,
    };
  });

  trip.activeRecoveryPlan = plan;
  trip.status = 'RECOVERED';

  // Recalculate resilience after recovery
  const res = calculateResilienceScore(trip);
  trip.resilienceScore = Math.min(95, res.overallScore + 15);
  trip.resilienceFactors = res.factors;

  tripsStore[tripIndex] = { ...trip };
  return tripsStore[tripIndex];
}

export function resetTripToDemo(tripId: string): Trip {
  const originalDemo = INITIAL_TRIPS.find(t => t.id === tripId);
  const tripIndex = tripsStore.findIndex(t => t.id === tripId);
  if (originalDemo && tripIndex !== -1) {
    tripsStore[tripIndex] = JSON.parse(JSON.stringify(originalDemo));
    return tripsStore[tripIndex];
  }
  return tripsStore[0];
}
