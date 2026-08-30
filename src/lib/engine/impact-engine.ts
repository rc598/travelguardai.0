import {
  Trip,
  DisruptionInput,
  ImpactAnalysisResult,
  AffectedItemImpact,
  RippleStep,
  ItineraryItem,
} from '@/types';
import {
  buildDependencyGraph,
  addMinutesToIso,
  formatTimeOnly,
} from './dependency-engine';
import { evaluateRefundEligibility } from './refund-engine';

export function analyzeDisruptionImpact(
  trip: Trip,
  disruption: DisruptionInput
): ImpactAnalysisResult {
  const { itemMap, sortedItems, outgoing } = buildDependencyGraph(
    trip.items,
    trip.dependencies
  );

  const targetItem = itemMap.get(disruption.itemId);
  if (!targetItem) {
    throw new Error(`Item ${disruption.itemId} not found in trip.`);
  }

  const delayMinutes = disruption.delayMinutes || 0;
  const isCancellation = disruption.type === 'CANCELLATION';

  const affectedItems: AffectedItemImpact[] = [];
  const rippleSteps: RippleStep[] = [];

  // Track effective arrival/completion times as delay propagates
  const effectiveEndTimes = new Map<string, string>();
  const effectiveStartTimes = new Map<string, string>();
  const delayAccumulated = new Map<string, number>();

  // Initialize target disrupted item
  const newTargetEnd = isCancellation
    ? targetItem.endTime
    : addMinutesToIso(targetItem.endTime, delayMinutes);
  const newTargetStart = isCancellation
    ? targetItem.startTime
    : addMinutesToIso(targetItem.startTime, Math.min(delayMinutes, 60));

  effectiveEndTimes.set(targetItem.id, newTargetEnd);
  effectiveStartTimes.set(targetItem.id, newTargetStart);
  delayAccumulated.set(targetItem.id, delayMinutes);

  // Target item impact entry
  const targetRefund = evaluateRefundEligibility(targetItem);
  affectedItems.push({
    itemId: targetItem.id,
    title: targetItem.title,
    type: targetItem.type,
    status: 'DISRUPTED',
    impactReason: isCancellation
      ? 'Primary booking cancelled by operator.'
      : `Primary departure/arrival delayed by ${Math.floor(delayMinutes / 60)}h ${delayMinutes % 60 > 0 ? (delayMinutes % 60) + 'm' : ''} (${formatTimeOnly(targetItem.endTime)} → ${formatTimeOnly(newTargetEnd)}).`,
    severity: isCancellation ? 'CRITICAL' : delayMinutes >= 120 ? 'CRITICAL' : 'HIGH',
    delayMinutes,
    timeMissedMinutes: delayMinutes,
    extraCost: 0,
    refundEligibleAmount: targetRefund.refundableAmount,
    refundPolicySummary: targetRefund.statusLabel,
    startTime: targetItem.startTime,
    endTime: newTargetEnd,
  });

  // Breadth-first / Topological traversal down the DAG
  const queue: string[] = [targetItem.id];
  const visited = new Set<string>([targetItem.id]);
  let stepCounter = 1;

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    const currentItem = itemMap.get(currentId)!;
    const currentEffectiveEnd = effectiveEndTimes.get(currentId)!;
    const currentDelay = delayAccumulated.get(currentId) || 0;

    const outDeps = outgoing.get(currentId) || [];

    for (const dep of outDeps) {
      const downstreamItem = itemMap.get(dep.toItemId);
      if (!downstreamItem) continue;

      const requiredBuffer = dep.minBufferMinutes || 30;
      const scheduledStart = new Date(downstreamItem.startTime).getTime();
      const predecessorArrivalWithBuffer = new Date(currentEffectiveEnd).getTime() + requiredBuffer * 60 * 1000;

      const timeGapMinutes = Math.round((scheduledStart - predecessorArrivalWithBuffer) / (1000 * 60));

      // Calculate if disrupted
      const isMissed = timeGapMinutes < 0;
      const isAtRisk = timeGapMinutes >= 0 && timeGapMinutes < 45 && currentDelay > 30;

      let downstreamStatus: 'DISRUPTED' | 'AT_RISK' | 'SAFE' = 'SAFE';
      let impactReason = 'On track with adequate buffer.';
      let severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';
      let extraCost = 0;
      let downstreamDelay = 0;

      if (isMissed) {
        downstreamStatus = 'DISRUPTED';
        const minutesLate = Math.abs(timeGapMinutes);
        downstreamDelay = currentDelay;

        if (downstreamItem.type === 'TRANSFER') {
          severity = 'CRITICAL';
          impactReason = `Transfer missed: Flight lands at ${formatTimeOnly(currentEffectiveEnd)}, pickup was at ${formatTimeOnly(downstreamItem.startTime)}.`;
          extraCost = 1500; // estimated on-demand rebooking difference
        } else if (downstreamItem.type === 'HOTEL') {
          severity = 'MEDIUM';
          impactReason = `Check-in delayed to ${formatTimeOnly(currentEffectiveEnd)}. Hotel requires late check-in notification.`;
          extraCost = 0;
        } else if (downstreamItem.type === 'TRAIN') {
          severity = 'CRITICAL';
          impactReason = `Train missed: Connection window lapsed by ${minutesLate} mins. Rebooking required.`;
          extraCost = downstreamItem.cost;
        } else if (downstreamItem.type === 'ACTIVITY' || downstreamItem.type === 'EVENT') {
          severity = 'HIGH';
          impactReason = `Activity window compromised: Scheduled for ${formatTimeOnly(downstreamItem.startTime)}, arrival delayed.`;
          extraCost = downstreamItem.cost * 0.5;
        }

        rippleSteps.push({
          stepIndex: stepCounter++,
          fromId: currentItem.id,
          fromTitle: currentItem.title,
          toId: downstreamItem.id,
          toTitle: downstreamItem.title,
          fromType: currentItem.type,
          toType: downstreamItem.type,
          message: impactReason,
          severity,
        });
      } else if (isAtRisk) {
        downstreamStatus = 'AT_RISK';
        severity = 'MEDIUM';
        downstreamDelay = Math.max(0, currentDelay - timeGapMinutes);

        if (downstreamItem.type === 'ACTIVITY') {
          impactReason = `Activity at risk: Buffer reduced to ${timeGapMinutes} mins. Risk of missing scheduled slot.`;
        } else if (downstreamItem.type === 'TRAIN') {
          impactReason = `Tight connection: Only ${timeGapMinutes} mins transfer buffer remaining at station.`;
        } else {
          impactReason = `Schedule compression: Buffer reduced to ${timeGapMinutes} mins.`;
        }

        rippleSteps.push({
          stepIndex: stepCounter++,
          fromId: currentItem.id,
          fromTitle: currentItem.title,
          toId: downstreamItem.id,
          toTitle: downstreamItem.title,
          fromType: currentItem.type,
          toType: downstreamItem.type,
          message: impactReason,
          severity,
        });
      }

      const nextEffectiveStart = isMissed
        ? addMinutesToIso(downstreamItem.startTime, downstreamDelay)
        : downstreamItem.startTime;
      const nextEffectiveEnd = isMissed
        ? addMinutesToIso(downstreamItem.endTime, downstreamDelay)
        : downstreamItem.endTime;

      effectiveStartTimes.set(downstreamItem.id, nextEffectiveStart);
      effectiveEndTimes.set(downstreamItem.id, nextEffectiveEnd);
      delayAccumulated.set(downstreamItem.id, downstreamDelay);

      if (downstreamStatus !== 'SAFE') {
        const itemRefund = evaluateRefundEligibility(downstreamItem);
        affectedItems.push({
          itemId: downstreamItem.id,
          title: downstreamItem.title,
          type: downstreamItem.type,
          status: downstreamStatus,
          impactReason,
          severity,
          delayMinutes: downstreamDelay,
          timeMissedMinutes: isMissed ? Math.abs(timeGapMinutes) : 0,
          extraCost,
          refundEligibleAmount: itemRefund.refundableAmount,
          refundPolicySummary: itemRefund.statusLabel,
          startTime: nextEffectiveStart,
          endTime: nextEffectiveEnd,
        });
      }

      if (!visited.has(downstreamItem.id)) {
        visited.add(downstreamItem.id);
        queue.push(downstreamItem.id);
      }
    }
  }

  // Calculate totals
  const totalExtraCost = affectedItems.reduce((sum, item) => sum + item.extraCost, 0);
  const totalRefundRecoverable = affectedItems.reduce(
    (sum, item) => sum + item.refundEligibleAmount,
    0
  );
  const totalTimeLostMinutes = delayMinutes;

  const activityItems = trip.items.filter(
    i => i.type === 'ACTIVITY' || i.type === 'EVENT'
  );
  const totalActivitiesCount = activityItems.length;
  const affectedActivityIds = new Set(
    affectedItems
      .filter(i => (i.type === 'ACTIVITY' || i.type === 'EVENT') && i.status === 'DISRUPTED')
      .map(i => i.itemId)
  );
  const activitiesPreservedCount = totalActivitiesCount - affectedActivityIds.size;

  return {
    disruptedItem: targetItem,
    delayMinutes,
    disruptionReason: disruption.reason || `Disruption on ${targetItem.title}`,
    affectedItems,
    totalTimeLostMinutes,
    totalExtraCost,
    totalRefundRecoverable,
    activitiesPreservedCount,
    totalActivitiesCount,
    rippleSteps,
  };
}
