import {
  Trip,
  DisruptionInput,
  ImpactAnalysisResult,
  RecoveryPlan,
  RecoveryAction,
  UpdatedScheduleItem,
  ItineraryItem,
} from '@/types';
import { addMinutesToIso, formatTimeOnly } from './dependency-engine';

export function generateRecoveryPlans(
  trip: Trip,
  disruption: DisruptionInput,
  impact: ImpactAnalysisResult
): RecoveryPlan[] {
  const delay = disruption.delayMinutes || 180;
  const currency = trip.currency || '₹';

  // Base items map
  const itemMap = new Map<string, ItineraryItem>();
  trip.items.forEach(i => itemMap.set(i.id, i));

  // --- PLAN A: LOWEST COST ---
  const planAActions: RecoveryAction[] = [];
  const planASchedule: UpdatedScheduleItem[] = [];

  // Transfer action: Shared Shuttle or scheduled reschedule
  const transferItem = trip.items.find(i => i.type === 'TRANSFER');
  if (transferItem) {
    const originalTransferStart = transferItem.startTime;
    const newTransferStart = addMinutesToIso(originalTransferStart, delay + 15);
    const newTransferEnd = addMinutesToIso(transferItem.endTime, delay + 15);
    planAActions.push({
      id: 'act-a-transfer',
      targetItemId: transferItem.id,
      targetItemTitle: transferItem.title,
      itemType: 'TRANSFER',
      actionType: 'RESCHEDULE',
      originalTime: formatTimeOnly(transferItem.startTime),
      newStartTime: newTransferStart,
      newEndTime: newTransferEnd,
      costDelta: 650,
      refundAmount: 0,
      description: `Rebook to Next Scheduled Shuttle at ${formatTimeOnly(newTransferStart)}. Standard luggage handling.`,
      provider: 'Paris City Connect Shuttle',
    });
  }

  // Hotel late check-in action
  const hotelItem = trip.items.find(i => i.type === 'HOTEL');
  if (hotelItem) {
    const newCheckinTime = addMinutesToIso(hotelItem.startTime, Math.min(delay + 30, 240));
    planAActions.push({
      id: 'act-a-hotel',
      targetItemId: hotelItem.id,
      targetItemTitle: hotelItem.title,
      itemType: 'HOTEL',
      actionType: 'LATE_CHECKIN',
      originalTime: formatTimeOnly(hotelItem.startTime),
      newStartTime: newCheckinTime,
      newEndTime: hotelItem.endTime,
      costDelta: 0,
      refundAmount: 0,
      description: `Auto-dispatch Late Check-in Notice (${formatTimeOnly(newCheckinTime)}). Room guarantee locked.`,
    });
  }

  // Activity reschedule
  const activityItems = trip.items.filter(i => i.type === 'ACTIVITY');
  if (activityItems.length > 0) {
    const firstActivity = activityItems[0];
    const newActivityStart = addMinutesToIso(firstActivity.startTime, 60);
    const newActivityEnd = addMinutesToIso(firstActivity.endTime, 60);
    planAActions.push({
      id: 'act-a-activity',
      targetItemId: firstActivity.id,
      targetItemTitle: firstActivity.title,
      itemType: 'ACTIVITY',
      actionType: 'RESCHEDULE',
      originalTime: formatTimeOnly(firstActivity.startTime),
      newStartTime: newActivityStart,
      newEndTime: newActivityEnd,
      costDelta: 400,
      refundAmount: 0,
      description: `Reschedule to Afternoon Slot (${formatTimeOnly(newActivityStart)}). Skip-the-line status preserved.`,
    });
  }

  // Build Plan A Schedule
  trip.items.forEach(item => {
    const action = planAActions.find(a => a.targetItemId === item.id);
    if (action) {
      planASchedule.push({
        itemId: item.id,
        title: item.title,
        type: item.type,
        startTime: action.newStartTime,
        endTime: action.newEndTime,
        status: 'ALTERNATIVE',
        note: action.description,
      });
    } else if (item.id === disruption.itemId) {
      planASchedule.push({
        itemId: item.id,
        title: item.title,
        type: item.type,
        startTime: item.startTime,
        endTime: addMinutesToIso(item.endTime, delay),
        status: 'DISRUPTED',
        note: `Delayed by ${Math.floor(delay / 60)}h ${delay % 60 > 0 ? (delay % 60) + 'm' : ''}`,
      });
    } else {
      planASchedule.push({
        itemId: item.id,
        title: item.title,
        type: item.type,
        startTime: item.startTime,
        endTime: item.endTime,
        status: 'SAFE',
        note: 'Confirmed on schedule',
      });
    }
  });

  const planACost = 1850;
  const planARefund = 0;
  const planA: RecoveryPlan = {
    id: 'plan-a-lowest-cost',
    tripId: trip.id,
    title: 'Plan A — Lowest Cost',
    planCode: 'PLAN_A',
    tagline: 'Cost-optimized recovery using scheduled shuttle and free flexible slot transfers.',
    type: 'LOWEST_COST',
    additionalCost: planACost,
    refundRecovered: planARefund,
    netFinancialImpact: planACost - planARefund,
    timeLostMinutes: Math.round(delay * 0.75),
    timeSavedMinutes: Math.round(delay * 0.25),
    activitiesPreserved: Math.max(1, impact.totalActivitiesCount - 1),
    totalActivities: impact.totalActivitiesCount,
    riskScore: 'Low',
    convenienceScore: 78,
    isRecommended: false,
    aiExplanation: `Plan A minimizes your out-of-pocket expenses to just ${currency}${planACost.toLocaleString()} by utilizing pre-scheduled shuttle transit and shifting flexible activity slots.`,
    actions: planAActions,
    updatedSchedule: planASchedule,
  };

  // --- PLAN B: FASTEST (RECOMMENDED) ---
  const planBActions: RecoveryAction[] = [];
  const planBSchedule: UpdatedScheduleItem[] = [];

  if (transferItem) {
    const adjustedArrival = addMinutesToIso(trip.items[0].endTime, delay);
    const newTransferEnd = addMinutesToIso(adjustedArrival, 45);
    planBActions.push({
      id: 'act-b-transfer',
      targetItemId: transferItem.id,
      targetItemTitle: transferItem.title,
      itemType: 'TRANSFER',
      actionType: 'EXPRESS_TRANSFER',
      originalTime: formatTimeOnly(transferItem.startTime),
      newStartTime: adjustedArrival,
      newEndTime: newTransferEnd,
      costDelta: 2400,
      refundAmount: 0,
      description: `Dispatch VIP On-Demand Chauffeur waiting at Gate on Arrival (${formatTimeOnly(adjustedArrival)}). Express highway transit.`,
      provider: 'Blacklane Paris VIP Chauffeur',
    });
  }

  if (hotelItem) {
    planBActions.push({
      id: 'act-b-hotel',
      targetItemId: hotelItem.id,
      targetItemTitle: hotelItem.title,
      itemType: 'HOTEL',
      actionType: 'LATE_CHECKIN',
      originalTime: formatTimeOnly(hotelItem.startTime),
      newStartTime: addMinutesToIso(trip.items[0].endTime, delay + 50),
      newEndTime: hotelItem.endTime,
      costDelta: 0,
      refundAmount: 0,
      description: `Digital Key Auto-Activation & Priority Express Check-in ready in room.`,
    });
  }

  // Preserve all activities in Plan B
  trip.items
    .filter(i => i.type === 'ACTIVITY' || i.type === 'EVENT' || i.type === 'TRAIN')
    .forEach(item => {
      planBActions.push({
        id: `act-b-${item.id}`,
        targetItemId: item.id,
        targetItemTitle: item.title,
        itemType: item.type,
        actionType: 'KEEP',
        originalTime: formatTimeOnly(item.startTime),
        newStartTime: item.startTime,
        newEndTime: item.endTime,
        costDelta: 0,
        refundAmount: 0,
        description: `100% Preserved: Express transfer ensures you arrive smoothly with full itinerary intact.`,
      });
    });

  // Build Plan B Schedule
  trip.items.forEach(item => {
    const action = planBActions.find(a => a.targetItemId === item.id);
    if (action && (action.actionType === 'EXPRESS_TRANSFER' || action.actionType === 'LATE_CHECKIN')) {
      planBSchedule.push({
        itemId: item.id,
        title: item.title,
        type: item.type,
        startTime: action.newStartTime,
        endTime: action.newEndTime,
        status: 'ALTERNATIVE',
        note: action.description,
      });
    } else if (item.id === disruption.itemId) {
      planBSchedule.push({
        itemId: item.id,
        title: item.title,
        type: item.type,
        startTime: item.startTime,
        endTime: addMinutesToIso(item.endTime, delay),
        status: 'DISRUPTED',
        note: `Delayed by ${Math.floor(delay / 60)}h ${delay % 60 > 0 ? (delay % 60) + 'm' : ''}`,
      });
    } else {
      planBSchedule.push({
        itemId: item.id,
        title: item.title,
        type: item.type,
        startTime: item.startTime,
        endTime: item.endTime,
        status: 'SAFE',
        note: 'Confirmed — Fully Preserved',
      });
    }
  });

  const planBCost = 3900;
  const planBRefund = 0;
  const planB: RecoveryPlan = {
    id: 'plan-b-fastest',
    tripId: trip.id,
    title: 'Plan B — Fastest & Maximum Preservation',
    planCode: 'PLAN_B',
    tagline: 'Zero-compromise express recovery. Preserves all 4/4 activities and eliminates cascading delays.',
    type: 'FASTEST',
    additionalCost: planBCost,
    refundRecovered: planBRefund,
    netFinancialImpact: planBCost - planBRefund,
    timeLostMinutes: 30,
    timeSavedMinutes: Math.max(60, delay - 30),
    activitiesPreserved: impact.totalActivitiesCount,
    totalActivities: impact.totalActivitiesCount,
    riskScore: 'Very Low',
    convenienceScore: 96,
    isRecommended: true,
    aiExplanation: `Although Plan B costs ${currency}${planBCost.toLocaleString()}, it preserves 100% of your activities (${impact.totalActivitiesCount}/${impact.totalActivitiesCount}), provides door-to-door VIP transit upon landing, and eliminates all subsequent ripple delays.`,
    actions: planBActions,
    updatedSchedule: planBSchedule,
  };

  // --- PLAN C: MAXIMUM REFUND / BALANCED ---
  const planCActions: RecoveryAction[] = [];
  const planCSchedule: UpdatedScheduleItem[] = [];

  if (transferItem) {
    planCActions.push({
      id: 'act-c-transfer-cancel',
      targetItemId: transferItem.id,
      targetItemTitle: transferItem.title,
      itemType: 'TRANSFER',
      actionType: 'REFUND',
      originalTime: formatTimeOnly(transferItem.startTime),
      newStartTime: transferItem.startTime,
      newEndTime: transferItem.endTime,
      costDelta: 0,
      refundAmount: transferItem.cost,
      description: `Cancel Transfer with 100% Full Refund (+${currency}${transferItem.cost.toLocaleString()}). Replace with direct Paris RER B Express Train.`,
    });
  }

  // Build Plan C Schedule
  trip.items.forEach(item => {
    if (item.type === 'TRANSFER') {
      planCSchedule.push({
        itemId: item.id,
        title: 'Paris RER B Train + Metro to Opera (Alternative Transit)',
        type: 'TRANSFER',
        startTime: addMinutesToIso(trip.items[0].endTime, delay + 20),
        endTime: addMinutesToIso(trip.items[0].endTime, delay + 75),
        status: 'ALTERNATIVE',
        note: `Cancelled private transfer for ${currency}${item.cost.toLocaleString()} refund. Metro pass ticket: ${currency}1,200.`,
      });
    } else if (item.id === disruption.itemId) {
      planCSchedule.push({
        itemId: item.id,
        title: item.title,
        type: item.type,
        startTime: item.startTime,
        endTime: addMinutesToIso(item.endTime, delay),
        status: 'DISRUPTED',
        note: `Delayed by ${Math.floor(delay / 60)}h`,
      });
    } else {
      planCSchedule.push({
        itemId: item.id,
        title: item.title,
        type: item.type,
        startTime: item.startTime,
        endTime: item.endTime,
        status: 'SAFE',
        note: 'Confirmed',
      });
    }
  });

  const planCCost = 1200;
  const planCRefund = transferItem ? transferItem.cost : 2400;
  const planC: RecoveryPlan = {
    id: 'plan-c-max-refund',
    tripId: trip.id,
    title: 'Plan C — Maximum Refund',
    planCode: 'PLAN_C',
    tagline: 'Claim maximum cash refunds on disrupted items and replace with budget express public transit.',
    type: 'MAX_REFUND',
    additionalCost: planCCost,
    refundRecovered: planCRefund,
    netFinancialImpact: planCCost - planCRefund, // Negative = net positive cash!
    timeLostMinutes: Math.round(delay * 0.6),
    timeSavedMinutes: Math.round(delay * 0.4),
    activitiesPreserved: Math.max(1, impact.totalActivitiesCount - 1),
    totalActivities: impact.totalActivitiesCount,
    riskScore: 'Medium',
    convenienceScore: 72,
    isRecommended: false,
    aiExplanation: `Plan C recovers ${currency}${planCRefund.toLocaleString()} in refunds by cancelling the missed transfer and switching to direct public rail transit, netting a positive cash recovery.`,
    actions: planCActions,
    updatedSchedule: planCSchedule,
  };

  return [planA, planB, planC];
}
