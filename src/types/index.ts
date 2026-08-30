export type ItemType = 'FLIGHT' | 'TRAIN' | 'HOTEL' | 'TRANSFER' | 'ACTIVITY' | 'EVENT';

export type ItemStatus = 'SAFE' | 'AT_RISK' | 'DISRUPTED' | 'ALTERNATIVE' | 'CONFIRMED' | 'CANCELLED';

export type PolicyType = 'FREE_UNTIL' | 'PARTIAL' | 'CREDIT_ONLY' | 'NON_REFUNDABLE';

export interface CancellationPolicy {
  type: PolicyType;
  deadlineHoursBefore?: number;
  refundPercent: number;
  description: string;
  isEligibleNow?: boolean;
}

export interface ItineraryItem {
  id: string;
  tripId: string;
  type: ItemType;
  title: string;
  providerOrOperator: string;
  identifier?: string; // e.g. "AI 204", "Eurostar 9042"
  locationStart: string;
  locationEnd?: string;
  latStart: number;
  lngStart: number;
  latEnd?: number;
  lngEnd?: number;
  startTime: string; // ISO format or 2026-06-12T10:00:00
  endTime: string;
  cost: number;
  currency: string;
  status: ItemStatus;
  disruptionReason?: string;
  delayMinutes?: number;
  cancellationPolicy: CancellationPolicy;
  bookingRef: string;
  notes?: string;
}

export interface Dependency {
  id: string;
  fromItemId: string;
  toItemId: string;
  minBufferMinutes: number;
  type: 'DIRECT_TRANSFER' | 'CHECKIN_REQUIRED' | 'PREREQUISITE' | 'TIGHT_CONNECTION';
}

export interface DisruptionInput {
  itemId: string;
  type: 'DELAY' | 'CANCELLATION' | 'OVERBOOKED';
  delayMinutes: number;
  reason: string;
}

export interface AffectedItemImpact {
  itemId: string;
  title: string;
  type: ItemType;
  status: ItemStatus;
  impactReason: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  delayMinutes: number;
  timeMissedMinutes: number;
  extraCost: number;
  refundEligibleAmount: number;
  refundPolicySummary: string;
  startTime: string;
  endTime: string;
}

export interface RippleStep {
  stepIndex: number;
  fromId: string;
  fromTitle: string;
  toId: string;
  toTitle: string;
  fromType: ItemType;
  toType: ItemType;
  message: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface ImpactAnalysisResult {
  disruptedItem: ItineraryItem;
  delayMinutes: number;
  disruptionReason: string;
  affectedItems: AffectedItemImpact[];
  totalTimeLostMinutes: number;
  totalExtraCost: number;
  totalRefundRecoverable: number;
  activitiesPreservedCount: number;
  totalActivitiesCount: number;
  rippleSteps: RippleStep[];
}

export type ActionType = 'REBOOK' | 'RESCHEDULE' | 'REPLACE' | 'REFUND' | 'KEEP' | 'EXPRESS_TRANSFER' | 'LATE_CHECKIN';

export interface RecoveryAction {
  id: string;
  targetItemId: string;
  targetItemTitle: string;
  itemType: ItemType;
  actionType: ActionType;
  originalTime: string;
  newStartTime: string;
  newEndTime: string;
  costDelta: number;
  refundAmount: number;
  description: string;
  provider?: string;
}

export interface UpdatedScheduleItem {
  itemId: string;
  title: string;
  type: ItemType;
  startTime: string;
  endTime: string;
  status: ItemStatus;
  note?: string;
  provider?: string;
}

export interface RecoveryPlan {
  id: string;
  tripId: string;
  title: string;
  planCode: 'PLAN_A' | 'PLAN_B' | 'PLAN_C';
  tagline: string;
  type: 'LOWEST_COST' | 'FASTEST' | 'MAX_REFUND';
  additionalCost: number;
  refundRecovered: number;
  netFinancialImpact: number;
  timeLostMinutes: number;
  timeSavedMinutes: number;
  activitiesPreserved: number;
  totalActivities: number;
  riskScore: 'Low' | 'Very Low' | 'Medium' | 'High';
  convenienceScore: number;
  isRecommended: boolean;
  aiExplanation: string;
  actions: RecoveryAction[];
  updatedSchedule: UpdatedScheduleItem[];
}

export interface ResilienceFactors {
  dependencies: number;
  timeBuffers: number;
  cancellationFlexibility: number;
  alternativeAvailability: number;
}

export interface Trip {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  coverImage?: string;
  resilienceScore: number;
  resilienceFactors: ResilienceFactors;
  status: 'ACTIVE' | 'DISRUPTED' | 'RECOVERED' | 'UPCOMING';
  currency: string;
  items: ItineraryItem[];
  dependencies: Dependency[];
  activeDisruption?: DisruptionInput | null;
  activeRecoveryPlan?: RecoveryPlan | null;
}

export interface UserProfile {
  id: string;
  fullName: string;
  username: string;
  email: string;
  phone: string;
  nationality: string;
  passportNumber?: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  frequentFlyerProgram?: string;
  frequentFlyerNumber?: string;
  loyaltyTier?: string;
  avatar?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  suggestedActions?: { label: string; action: string }[];
}

