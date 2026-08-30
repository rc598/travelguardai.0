import { ItineraryItem, CancellationPolicy } from '@/types';

export interface RefundEvaluation {
  itemId: string;
  itemTitle: string;
  itemCost: number;
  currency: string;
  policyType: CancellationPolicy['type'];
  refundPercent: number;
  refundableAmount: number;
  isEligible: boolean;
  statusLabel: string;
  explanation: string;
}

export function evaluateRefundEligibility(item: ItineraryItem, referenceDateIso?: string): RefundEvaluation {
  const policy = item.cancellationPolicy;
  const cost = item.cost;
  const currency = item.currency || '₹';

  if (!policy) {
    return {
      itemId: item.id,
      itemTitle: item.title,
      itemCost: cost,
      currency,
      policyType: 'NON_REFUNDABLE',
      refundPercent: 0,
      refundableAmount: 0,
      isEligible: false,
      statusLabel: 'Non-Refundable',
      explanation: 'No cancellation policy specified. Booking is non-refundable.',
    };
  }

  const now = referenceDateIso ? new Date(referenceDateIso) : new Date();
  const itemStart = new Date(item.startTime);
  const hoursUntilStart = (itemStart.getTime() - now.getTime()) / (1000 * 60 * 60);

  switch (policy.type) {
    case 'FREE_UNTIL': {
      const deadline = policy.deadlineHoursBefore ?? 24;
      if (hoursUntilStart >= deadline || policy.isEligibleNow) {
        return {
          itemId: item.id,
          itemTitle: item.title,
          itemCost: cost,
          currency,
          policyType: 'FREE_UNTIL',
          refundPercent: 100,
          refundableAmount: cost,
          isEligible: true,
          statusLabel: 'Full Refund Available',
          explanation: `Eligible for 100% full refund (${currency}${cost.toLocaleString()}) within cancellation window.`,
        };
      } else {
        return {
          itemId: item.id,
          itemTitle: item.title,
          itemCost: cost,
          currency,
          policyType: 'FREE_UNTIL',
          refundPercent: 0,
          refundableAmount: 0,
          isEligible: false,
          statusLabel: 'Cancellation Deadline Passed',
          explanation: `Free cancellation window expired (${deadline}h deadline). Carrier discretion applies.`,
        };
      }
    }

    case 'PARTIAL': {
      const percent = policy.refundPercent || 50;
      const refundAmount = Math.round((cost * percent) / 100);
      return {
        itemId: item.id,
        itemTitle: item.title,
        itemCost: cost,
        currency,
        policyType: 'PARTIAL',
        refundPercent: percent,
        refundableAmount: refundAmount,
        isEligible: true,
        statusLabel: `Partial Refund (${percent}%)`,
        explanation: `Eligible for ${percent}% cash/credit refund (${currency}${refundAmount.toLocaleString()}) per operator terms.`,
      };
    }

    case 'CREDIT_ONLY': {
      const percent = policy.refundPercent || 100;
      const refundAmount = Math.round((cost * percent) / 100);
      return {
        itemId: item.id,
        itemTitle: item.title,
        itemCost: cost,
        currency,
        policyType: 'CREDIT_ONLY',
        refundPercent: percent,
        refundableAmount: refundAmount,
        isEligible: true,
        statusLabel: 'Airline / Travel Credit Voucher',
        explanation: `Carrier provides 100% travel credit voucher (${currency}${refundAmount.toLocaleString()}) for disrupted journey.`,
      };
    }

    case 'NON_REFUNDABLE':
    default: {
      return {
        itemId: item.id,
        itemTitle: item.title,
        itemCost: cost,
        currency,
        policyType: 'NON_REFUNDABLE',
        refundPercent: 0,
        refundableAmount: 0,
        isEligible: false,
        statusLabel: 'Non-Refundable Ticket',
        explanation: `Standard non-refundable booking. Disruption compensation can be claimed via travel insurance or carrier rebooking.`,
      };
    }
  }
}

export function calculateTotalRefundable(items: ItineraryItem[]): number {
  return items.reduce((sum, item) => {
    const evalResult = evaluateRefundEligibility(item);
    return sum + evalResult.refundableAmount;
  }, 0);
}
