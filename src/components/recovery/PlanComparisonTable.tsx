'use client';

import React from 'react';
import { RecoveryPlan, Trip } from '@/types';
import { Check, X, Sparkles, Shield, Clock, Coins, ThumbsUp } from 'lucide-react';

interface PlanComparisonTableProps {
  plans: RecoveryPlan[];
  trip: Trip;
  onApplyPlan: (plan: RecoveryPlan) => void;
  isApplying?: boolean;
}

export const PlanComparisonTable: React.FC<PlanComparisonTableProps> = ({
  plans,
  trip,
  onApplyPlan,
  isApplying = false,
}) => {
  const currency = trip.currency || '₹';

  return (
    <div className="w-full overflow-x-auto rounded-3xl glass-panel border border-card-border p-6 shadow-xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
            <Sparkles size={18} className="text-brand-accent" />
            <span>Multi-Plan Recovery Matrix</span>
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Side-by-side technical and financial breakdown across all generated recovery strategies.
          </p>
        </div>
      </div>

      <table className="w-full min-w-[640px] text-left border-collapse">
        <thead>
          <tr className="border-b border-card-border/80 text-xs uppercase tracking-wider text-text-secondary">
            <th className="py-4 px-4 font-semibold">Evaluation Metric</th>
            <th className="py-4 px-4 font-semibold text-text-muted">Current Disrupted</th>
            {plans.map(plan => (
              <th
                key={plan.id}
                className={`py-4 px-4 font-bold ${
                  plan.isRecommended
                    ? 'text-brand-accent bg-brand-red/10 rounded-t-2xl border-t border-x border-brand-accent/40'
                    : 'text-white'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span>{plan.title.split('—')[0]}</span>
                  {plan.isRecommended && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-red text-white uppercase">
                      Best
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-card-border/40 text-xs">
          {/* Row 1: Additional Cost */}
          <tr className="hover:bg-card-elevated/40 transition-colors">
            <td className="py-3.5 px-4 font-medium text-text-primary flex items-center gap-1.5">
              <Coins size={14} className="text-status-warning" />
              <span>Additional Cost</span>
            </td>
            <td className="py-3.5 px-4 text-text-muted font-mono">₹0 (Unmitigated)</td>
            {plans.map(plan => (
              <td
                key={plan.id}
                className={`py-3.5 px-4 font-mono font-bold ${
                  plan.isRecommended ? 'bg-brand-red/5 text-white' : 'text-text-primary'
                }`}
              >
                {currency}
                {plan.additionalCost.toLocaleString()}
              </td>
            ))}
          </tr>

          {/* Row 2: Refund Recovered */}
          <tr className="hover:bg-card-elevated/40 transition-colors">
            <td className="py-3.5 px-4 font-medium text-text-primary flex items-center gap-1.5">
              <Shield size={14} className="text-status-success" />
              <span>Refund Recovered</span>
            </td>
            <td className="py-3.5 px-4 text-text-muted font-mono">₹0</td>
            {plans.map(plan => (
              <td
                key={plan.id}
                className={`py-3.5 px-4 font-mono font-bold ${
                  plan.refundRecovered > 0 ? 'text-status-success' : 'text-text-muted'
                } ${plan.isRecommended ? 'bg-brand-red/5' : ''}`}
              >
                {plan.refundRecovered > 0 ? `+${currency}${plan.refundRecovered.toLocaleString()}` : '—'}
              </td>
            ))}
          </tr>

          {/* Row 3: Time Lost */}
          <tr className="hover:bg-card-elevated/40 transition-colors">
            <td className="py-3.5 px-4 font-medium text-text-primary flex items-center gap-1.5">
              <Clock size={14} className="text-brand-accent" />
              <span>Net Time Lost</span>
            </td>
            <td className="py-3.5 px-4 text-status-danger font-mono font-semibold">3h 00m (Severe)</td>
            {plans.map(plan => (
              <td
                key={plan.id}
                className={`py-3.5 px-4 font-mono font-semibold ${
                  plan.timeLostMinutes <= 30 ? 'text-status-success' : 'text-text-primary'
                } ${plan.isRecommended ? 'bg-brand-red/5 font-bold' : ''}`}
              >
                {Math.floor(plan.timeLostMinutes / 60)}h{' '}
                {plan.timeLostMinutes % 60 > 0 ? `${plan.timeLostMinutes % 60}m` : '00m'}
              </td>
            ))}
          </tr>

          {/* Row 4: Activities Preserved */}
          <tr className="hover:bg-card-elevated/40 transition-colors">
            <td className="py-3.5 px-4 font-medium text-text-primary">Activities Preserved</td>
            <td className="py-3.5 px-4 text-text-muted">1 of {trip.items.filter(i => i.type === 'ACTIVITY').length || 2}</td>
            {plans.map(plan => (
              <td
                key={plan.id}
                className={`py-3.5 px-4 font-semibold ${
                  plan.activitiesPreserved === plan.totalActivities
                    ? 'text-status-success'
                    : 'text-text-primary'
                } ${plan.isRecommended ? 'bg-brand-red/5 font-bold' : ''}`}
              >
                {plan.activitiesPreserved} / {plan.totalActivities} (
                {Math.round((plan.activitiesPreserved / (plan.totalActivities || 1)) * 100)}%)
              </td>
            ))}
          </tr>

          {/* Row 5: Hotel Impact */}
          <tr className="hover:bg-card-elevated/40 transition-colors">
            <td className="py-3.5 px-4 font-medium text-text-primary">Hotel Impact</td>
            <td className="py-3.5 px-4 text-status-danger">Unannounced Late Check-in</td>
            <td className="py-3.5 px-4 text-status-success">Late Notice Token</td>
            <td className="py-3.5 px-4 text-status-success bg-brand-red/5 font-bold">
              Digital Key Auto-Locked
            </td>
            <td className="py-3.5 px-4 text-status-success">Late Notice Token</td>
          </tr>

          {/* Row 6: Transport Impact */}
          <tr className="hover:bg-card-elevated/40 transition-colors">
            <td className="py-3.5 px-4 font-medium text-text-primary">Transport Impact</td>
            <td className="py-3.5 px-4 text-status-danger">Transfer Lapsed / Stranded</td>
            <td className="py-3.5 px-4 text-text-primary">Rebooked Shuttle (+15m)</td>
            <td className="py-3.5 px-4 text-status-success bg-brand-red/5 font-bold">
              VIP Gate Pick-up
            </td>
            <td className="py-3.5 px-4 text-blue-400">RER B Express Metro Rail</td>
          </tr>

          {/* Row 7: Risk Score */}
          <tr className="hover:bg-card-elevated/40 transition-colors">
            <td className="py-3.5 px-4 font-medium text-text-primary">Risk Level</td>
            <td className="py-3.5 px-4 text-status-danger font-semibold">Critical</td>
            {plans.map(plan => (
              <td
                key={plan.id}
                className={`py-3.5 px-4 font-semibold ${
                  plan.riskScore === 'Very Low' || plan.riskScore === 'Low'
                    ? 'text-status-success'
                    : 'text-status-warning'
                } ${plan.isRecommended ? 'bg-brand-red/5' : ''}`}
              >
                {plan.riskScore}
              </td>
            ))}
          </tr>

          {/* Row 8: Convenience Score */}
          <tr className="hover:bg-card-elevated/40 transition-colors">
            <td className="py-3.5 px-4 font-medium text-text-primary">Convenience Rating</td>
            <td className="py-3.5 px-4 text-text-muted">25 / 100</td>
            {plans.map(plan => (
              <td
                key={plan.id}
                className={`py-3.5 px-4 font-bold ${
                  plan.convenienceScore >= 90 ? 'text-status-success' : 'text-text-primary'
                } ${plan.isRecommended ? 'bg-brand-red/5 text-brand-accent' : ''}`}
              >
                {plan.convenienceScore} / 100
              </td>
            ))}
          </tr>

          {/* Row 9: Action CTA */}
          <tr>
            <td className="py-4 px-4 font-medium text-text-muted">Apply Recovery Plan</td>
            <td className="py-4 px-4 text-text-muted">—</td>
            {plans.map(plan => (
              <td
                key={plan.id}
                className={`py-4 px-4 ${plan.isRecommended ? 'bg-brand-red/10 rounded-b-2xl border-b border-x border-brand-accent/40' : ''}`}
              >
                <button
                  type="button"
                  disabled={isApplying}
                  onClick={() => onApplyPlan(plan)}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                    plan.isRecommended
                      ? 'bg-gradient-to-r from-brand-red to-brand-accent text-white shadow-glow hover:opacity-95'
                      : 'bg-card-elevated border border-card-border text-white hover:border-text-secondary'
                  }`}
                >
                  Apply {plan.planCode.replace('_', ' ')}
                </button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};
