'use client';

import React from 'react';
import { RecoveryPlan, Trip } from '@/types';
import { PlanComparisonTable } from './PlanComparisonTable';
import {
  Sparkles,
  Zap,
  CheckCircle2,
  Clock,
  Coins,
  ShieldCheck,
  ArrowRight,
  TrendingDown,
  ThumbsUp,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RecoveryPlansViewProps {
  plans: RecoveryPlan[];
  trip: Trip;
  onApplyPlan: (plan: RecoveryPlan) => void;
  isApplying?: boolean;
}

export const RecoveryPlansView: React.FC<RecoveryPlansViewProps> = ({
  plans,
  trip,
  onApplyPlan,
  isApplying = false,
}) => {
  const currency = trip.currency || '₹';

  const handleApplyWithConfetti = (plan: RecoveryPlan) => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#E50920', '#FF3045', '#22C55E', '#FFFFFF'],
      });
    } catch (e) {
      // Ignore if confetti context missing
    }
    onApplyPlan(plan);
  };

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-accent mb-1">
            <Sparkles size={14} />
            <span>AI Resilience Recovery Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Optimized Recovery Strategies
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary mt-1">
            AI synthesized 3 distinct recovery models based on cost minimization, journey speed, and refund maximization.
          </p>
        </div>
      </div>

      {/* 3 Strategy Cards Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {plans.map(plan => {
          const isRec = plan.isRecommended;

          return (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                isRec
                  ? 'glass-panel-elevated border-2 border-brand-red shadow-glow ring-1 ring-brand-accent/50 scale-[1.02]'
                  : 'glass-panel border border-card-border hover:border-card-border/90'
              }`}
            >
              {/* Recommended Floating Badge */}
              {isRec && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-brand-red to-brand-accent text-white text-xs font-extrabold tracking-wide uppercase shadow-glow flex items-center gap-1.5">
                  <ThumbsUp size={12} className="fill-white" />
                  <span>AI Recommended Plan</span>
                </div>
              )}

              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-text-muted">{plan.planCode.replace('_', ' ')}</span>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                      plan.riskScore === 'Very Low' || plan.riskScore === 'Low'
                        ? 'bg-status-success/15 text-status-success border border-status-success/40'
                        : 'bg-status-warning/15 text-status-warning border border-status-warning/40'
                    }`}
                  >
                    {plan.riskScore} Risk
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white tracking-tight">{plan.title}</h3>
                <p className="text-xs text-text-secondary mt-1.5 leading-relaxed">{plan.tagline}</p>

                {/* Key Metrics Grid */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-card-elevated/70 border border-card-border/60">
                    <span className="text-[11px] text-text-muted block">Additional Cost</span>
                    <span className="text-base font-bold text-white font-mono mt-0.5 block">
                      {currency}
                      {plan.additionalCost.toLocaleString()}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-card-elevated/70 border border-card-border/60">
                    <span className="text-[11px] text-text-muted block">Refund Recovered</span>
                    <span
                      className={`text-base font-bold font-mono mt-0.5 block ${
                        plan.refundRecovered > 0 ? 'text-status-success' : 'text-text-muted'
                      }`}
                    >
                      {plan.refundRecovered > 0 ? `+${currency}${plan.refundRecovered.toLocaleString()}` : '—'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-card-elevated/70 border border-card-border/60">
                    <span className="text-[11px] text-text-muted block">Time Lost</span>
                    <span
                      className={`text-base font-bold font-mono mt-0.5 block ${
                        plan.timeLostMinutes <= 30 ? 'text-status-success' : 'text-text-primary'
                      }`}
                    >
                      {Math.floor(plan.timeLostMinutes / 60)}h{' '}
                      {plan.timeLostMinutes % 60 > 0 ? `${plan.timeLostMinutes % 60}m` : '00m'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-card-elevated/70 border border-card-border/60">
                    <span className="text-[11px] text-text-muted block">Activities Preserved</span>
                    <span className="text-base font-bold text-status-success font-mono mt-0.5 block">
                      {plan.activitiesPreserved} / {plan.totalActivities}
                    </span>
                  </div>
                </div>

                {/* Actions Checklist */}
                <div className="mt-6 space-y-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary block">
                    Executed Recovery Actions
                  </span>
                  {plan.actions.map(action => (
                    <div
                      key={action.id}
                      className="p-2.5 rounded-xl bg-card-elevated/40 border border-card-border/40 flex items-start gap-2.5 text-xs text-text-primary"
                    >
                      <CheckCircle2 size={14} className="text-status-success shrink-0 mt-0.5" />
                      <span className="leading-snug">{action.description}</span>
                    </div>
                  ))}
                </div>

                {/* AI Explanation Callout */}
                <div
                  className={`mt-6 p-3.5 rounded-2xl text-xs leading-relaxed ${
                    isRec
                      ? 'bg-brand-red/10 border border-brand-accent/30 text-white'
                      : 'bg-card-elevated/40 border border-card-border text-text-secondary'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-brand-accent mb-1">
                    <Sparkles size={13} />
                    <span>AI Engine Rationale:</span>
                  </div>
                  <p>{plan.aiExplanation}</p>
                </div>
              </div>

              {/* Card Footer / Apply Button */}
              <div className="mt-8 pt-4 border-t border-card-border/50">
                <button
                  type="button"
                  disabled={isApplying}
                  onClick={() => handleApplyWithConfetti(plan)}
                  className={`w-full py-3.5 px-4 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-2 ${
                    isRec
                      ? 'bg-gradient-to-r from-brand-red to-brand-accent text-white shadow-glow hover:opacity-95'
                      : 'bg-card-elevated border border-card-border text-white hover:bg-card-elevated/80'
                  }`}
                >
                  <span>Apply {plan.planCode.replace('_', ' ')}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Multi-Plan Comparison Matrix */}
      <PlanComparisonTable
        plans={plans}
        trip={trip}
        onApplyPlan={handleApplyWithConfetti}
        isApplying={isApplying}
      />
    </div>
  );
};
