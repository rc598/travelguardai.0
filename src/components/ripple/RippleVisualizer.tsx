'use client';

import React, { useState, useEffect } from 'react';
import { ImpactAnalysisResult, RecoveryPlan, Trip } from '@/types';
import {
  AlertTriangle,
  ArrowDown,
  CheckCircle2,
  Clock,
  Coins,
  ShieldCheck,
  Sparkles,
  Zap,
  Plane,
  Car,
  Hotel,
  Ticket,
  ChevronRight,
  TrendingDown,
  AlertOctagon,
} from 'lucide-react';

interface RippleVisualizerProps {
  impact: ImpactAnalysisResult;
  trip: Trip;
  recoveryPlans: RecoveryPlan[];
  onReviewPlans: () => void;
}

export const RippleVisualizer: React.FC<RippleVisualizerProps> = ({
  impact,
  trip,
  recoveryPlans,
  onReviewPlans,
}) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [tickerPhase, setTickerPhase] = useState<number>(1);
  const [isDoneAnimating, setIsDoneAnimating] = useState<boolean>(false);

  const totalSteps = impact.rippleSteps.length || 3;

  useEffect(() => {
    // Step by step cascade animation
    const stepInterval = setInterval(() => {
      setActiveStep(prev => {
        if (prev < totalSteps) {
          return prev + 1;
        }
        return prev;
      });
    }, 600);

    // Ticker phase transitions
    const tickerTimeout1 = setTimeout(() => setTickerPhase(2), 1200);
    const tickerTimeout2 = setTimeout(() => {
      setTickerPhase(3);
      setIsDoneAnimating(true);
    }, 2400);

    return () => {
      clearInterval(stepInterval);
      clearTimeout(tickerTimeout1);
      clearTimeout(tickerTimeout2);
    };
  }, [totalSteps]);

  const currency = trip.currency || '₹';

  return (
    <div className="relative rounded-3xl glass-panel border border-brand-red/40 p-6 sm:p-8 shadow-glow overflow-hidden mb-10">
      {/* Background glow orb */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-red/15 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-card-border/60">
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-11 rounded-2xl bg-brand-red/20 border border-brand-red flex items-center justify-center shadow-glow">
            <AlertOctagon className="text-brand-accent animate-pulse" size={22} />
            <div className="absolute inset-0 rounded-2xl border border-brand-accent animate-ping opacity-30" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                Disruption Ripple Cascade Detected
              </h2>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-brand-red text-white uppercase tracking-wider">
                Critical Impact
              </span>
            </div>
            <p className="text-xs text-text-secondary mt-0.5">
              {impact.disruptionReason} — Cascading through {trip.items.length} interconnected bookings
            </p>
          </div>
        </div>

        {/* Live Computational AI Status Ticker */}
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-card-elevated/90 border border-card-border text-xs font-mono">
          <Sparkles size={14} className="text-brand-accent animate-spin" />
          <span className="text-text-primary">
            {tickerPhase === 1 && `Analyzing ${trip.items.length} connected bookings...`}
            {tickerPhase === 2 && `Calculating ${recoveryPlans.length * 4} possible recovery actions...`}
            {tickerPhase === 3 && `3 optimized recovery strategies synthesized`}
          </span>
        </div>
      </div>

      {/* Step-by-Step Ripple Propagation Visualization */}
      <div className="py-8">
        <div className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-4 flex items-center gap-2">
          <Zap size={14} className="text-brand-accent" />
          <span>Itinerary Ripple Cascade Flow</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {/* Node 1: Primary Flight Delay */}
          <div
            className={`p-4 rounded-2xl border transition-all duration-500 relative ${
              activeStep >= 0
                ? 'border-status-danger bg-brand-red/20 shadow-glow text-white scale-[1.02]'
                : 'border-card-border bg-card/40 opacity-40'
            }`}
          >
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-mono text-[11px] text-text-muted">STAGE 1</span>
              <span className="px-1.5 py-0.5 rounded bg-brand-red text-white text-[10px] font-bold">
                ROOT DELAY
              </span>
            </div>
            <div className="flex items-center gap-2 font-bold text-sm text-white">
              <Plane size={16} className="text-brand-accent" />
              <span>Flight AI 204</span>
            </div>
            <p className="text-xs text-brand-accent font-semibold mt-1">
              +{Math.floor(impact.delayMinutes / 60)}h Delay Announced
            </p>
          </div>

          {/* Node 2: Transfer Missed */}
          <div
            className={`p-4 rounded-2xl border transition-all duration-500 relative ${
              activeStep >= 1
                ? 'border-status-danger bg-brand-red/20 shadow-glow text-white scale-[1.02]'
                : 'border-card-border bg-card/40 opacity-40'
            }`}
          >
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-mono text-[11px] text-text-muted">STAGE 2</span>
              <span className="px-1.5 py-0.5 rounded bg-brand-red text-white text-[10px] font-bold">
                MISSED
              </span>
            </div>
            <div className="flex items-center gap-2 font-bold text-sm text-white">
              <Car size={16} className="text-brand-accent" />
              <span>Airport Transfer</span>
            </div>
            <p className="text-xs text-red-300 font-semibold mt-1">
              18:30 Pickup Window Missed
            </p>
          </div>

          {/* Node 3: Hotel Late Check-in */}
          <div
            className={`p-4 rounded-2xl border transition-all duration-500 relative ${
              activeStep >= 2
                ? 'border-status-warning bg-status-warning/15 shadow-glow-amber text-white scale-[1.02]'
                : 'border-card-border bg-card/40 opacity-40'
            }`}
          >
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-mono text-[11px] text-text-muted">STAGE 3</span>
              <span className="px-1.5 py-0.5 rounded bg-status-warning text-black text-[10px] font-bold">
                DELAYED
              </span>
            </div>
            <div className="flex items-center gap-2 font-bold text-sm text-white">
              <Hotel size={16} className="text-status-warning" />
              <span>Hotel Check-in</span>
            </div>
            <p className="text-xs text-amber-300 font-semibold mt-1">
              Late Check-in past 21:00
            </p>
          </div>

          {/* Node 4: Museum / Next Connection at Risk */}
          <div
            className={`p-4 rounded-2xl border transition-all duration-500 relative ${
              activeStep >= 3
                ? 'border-status-warning bg-status-warning/15 shadow-glow-amber text-white scale-[1.02]'
                : 'border-card-border bg-card/40 opacity-40'
            }`}
          >
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-mono text-[11px] text-text-muted">STAGE 4</span>
              <span className="px-1.5 py-0.5 rounded bg-status-warning text-black text-[10px] font-bold">
                AT RISK
              </span>
            </div>
            <div className="flex items-center gap-2 font-bold text-sm text-white">
              <Ticket size={16} className="text-status-warning" />
              <span>Louvre VIP Tour</span>
            </div>
            <p className="text-xs text-amber-300 font-semibold mt-1">
              Rest buffer compressed
            </p>
          </div>
        </div>
      </div>

      {/* Impact Summary Statistics Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-card-border/60">
        <div className="p-3.5 rounded-2xl bg-card-elevated/80 border border-card-border">
          <div className="flex items-center gap-1.5 text-xs text-text-secondary">
            <Clock size={14} className="text-brand-accent" />
            <span>Time Lost</span>
          </div>
          <div className="text-lg sm:text-xl font-bold text-white mt-1">
            {Math.floor(impact.totalTimeLostMinutes / 60)}h {impact.totalTimeLostMinutes % 60 > 0 ? `${impact.totalTimeLostMinutes % 60}m` : ''}
          </div>
          <p className="text-[11px] text-text-muted mt-0.5">Primary schedule shift</p>
        </div>

        <div className="p-3.5 rounded-2xl bg-card-elevated/80 border border-card-border">
          <div className="flex items-center gap-1.5 text-xs text-text-secondary">
            <Coins size={14} className="text-status-warning" />
            <span>Additional Risk Cost</span>
          </div>
          <div className="text-lg sm:text-xl font-bold text-white mt-1">
            {currency}{impact.totalExtraCost.toLocaleString()}
          </div>
          <p className="text-[11px] text-text-muted mt-0.5">Estimated on-demand rebooking</p>
        </div>

        <div className="p-3.5 rounded-2xl bg-card-elevated/80 border border-card-border">
          <div className="flex items-center gap-1.5 text-xs text-text-secondary">
            <ShieldCheck size={14} className="text-status-success" />
            <span>Refund Available</span>
          </div>
          <div className="text-lg sm:text-xl font-bold text-status-success mt-1">
            {currency}{impact.totalRefundRecoverable.toLocaleString()}
          </div>
          <p className="text-[11px] text-text-muted mt-0.5">Recoverable via policy rules</p>
        </div>

        <div className="p-3.5 rounded-2xl bg-card-elevated/80 border border-card-border">
          <div className="flex items-center gap-1.5 text-xs text-text-secondary">
            <AlertTriangle size={14} className="text-status-warning" />
            <span>Bookings Affected</span>
          </div>
          <div className="text-lg sm:text-xl font-bold text-white mt-1">
            {impact.affectedItems.length} of {trip.items.length}
          </div>
          <p className="text-[11px] text-text-muted mt-0.5">
            {impact.activitiesPreservedCount}/{impact.totalActivitiesCount} activities intact
          </p>
        </div>
      </div>

      {/* Action CTA: Review Recovery Plans */}
      <div className="mt-6 pt-6 border-t border-card-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <CheckCircle2 size={16} className="text-status-success" />
          <span>
            3 AI Recovery Strategies generated and optimized for Cost, Speed, and Refund.
          </span>
        </div>

        <button
          onClick={onReviewPlans}
          className="w-full sm:w-auto px-6 py-3 rounded-2xl text-xs font-bold text-white bg-gradient-to-r from-brand-red to-brand-accent hover:opacity-95 shadow-glow transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <Sparkles size={15} />
          <span>Review AI Recovery Plans</span>
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};
