import React from 'react';
import { ResilienceFactors } from '@/types';
import { ShieldCheck, ShieldAlert, Sparkles } from 'lucide-react';

interface ResilienceBadgeProps {
  score: number;
  factors?: ResilienceFactors;
  size?: 'compact' | 'standard' | 'large';
  showDetails?: boolean;
}

export const ResilienceBadge: React.FC<ResilienceBadgeProps> = ({
  score,
  factors,
  size = 'standard',
  showDetails = false,
}) => {
  // Score styling
  const getColor = (s: number) => {
    if (s >= 80) return { stroke: '#22C55E', text: 'text-status-success', bg: 'bg-status-success/10', glow: 'shadow-glow-green' };
    if (s >= 65) return { stroke: '#F59E0B', text: 'text-status-warning', bg: 'bg-status-warning/10', glow: 'shadow-glow-amber' };
    return { stroke: '#EF4444', text: 'text-brand-accent', bg: 'bg-brand-red/10', glow: 'shadow-glow' };
  };

  const { stroke, text, bg, glow } = getColor(score);
  const radius = size === 'large' ? 44 : size === 'standard' ? 32 : 20;
  const strokeWidth = size === 'large' ? 8 : size === 'standard' ? 6 : 4;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  if (size === 'compact') {
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${bg} border border-card-border`}>
        <ShieldCheck size={14} className={text} />
        <span className="text-xs text-text-secondary font-medium">Resilience:</span>
        <span className={`text-xs font-bold ${text}`}>{score}/100</span>
      </div>
    );
  }

  return (
    <div className={`glass-panel rounded-2xl p-5 border border-card-border flex flex-col justify-between ${glow}`}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-text-secondary font-semibold">
            <Sparkles size={13} className="text-brand-accent" />
            <span>Trip Resilience Score</span>
          </div>
          <p className="text-xs text-text-muted mt-0.5">
            {score >= 80 ? 'Robust against multi-booking delays' : score >= 65 ? 'Moderate ripple vulnerability' : 'High disruption sensitivity'}
          </p>
        </div>

        {/* Circular Progress Meter */}
        <div className="relative flex items-center justify-center shrink-0">
          <svg
            className="transform -rotate-90"
            width={radius * 2 + strokeWidth * 2}
            height={radius * 2 + strokeWidth * 2}
          >
            <circle
              cx={radius + strokeWidth}
              cy={radius + strokeWidth}
              r={radius}
              stroke="#222234"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            <circle
              cx={radius + strokeWidth}
              cy={radius + strokeWidth}
              r={radius}
              stroke={stroke}
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`font-bold leading-none ${size === 'large' ? 'text-2xl' : 'text-lg'} ${text}`}>
              {score}
            </span>
            <span className="text-[10px] text-text-muted font-medium">/100</span>
          </div>
        </div>
      </div>

      {showDetails && factors && (
        <div className="mt-4 pt-4 border-t border-card-border/60 grid grid-cols-2 gap-3">
          <div className="bg-card-elevated/70 rounded-xl p-2.5 border border-card-border/40">
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="text-text-secondary text-[11px]">Dependencies</span>
              <span className="font-semibold text-text-primary text-xs">{factors.dependencies}%</span>
            </div>
            <div className="w-full bg-card-border h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-brand-accent h-full rounded-full transition-all duration-700"
                style={{ width: `${factors.dependencies}%` }}
              />
            </div>
          </div>

          <div className="bg-card-elevated/70 rounded-xl p-2.5 border border-card-border/40">
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="text-text-secondary text-[11px]">Time Buffers</span>
              <span className="font-semibold text-text-primary text-xs">{factors.timeBuffers}%</span>
            </div>
            <div className="w-full bg-card-border h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-status-success h-full rounded-full transition-all duration-700"
                style={{ width: `${factors.timeBuffers}%` }}
              />
            </div>
          </div>

          <div className="bg-card-elevated/70 rounded-xl p-2.5 border border-card-border/40">
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="text-text-secondary text-[11px]">Cancellation Flex</span>
              <span className="font-semibold text-text-primary text-xs">{factors.cancellationFlexibility}%</span>
            </div>
            <div className="w-full bg-card-border h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-status-warning h-full rounded-full transition-all duration-700"
                style={{ width: `${factors.cancellationFlexibility}%` }}
              />
            </div>
          </div>

          <div className="bg-card-elevated/70 rounded-xl p-2.5 border border-card-border/40">
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="text-text-secondary text-[11px]">Alt Availability</span>
              <span className="font-semibold text-text-primary text-xs">{factors.alternativeAvailability}%</span>
            </div>
            <div className="w-full bg-card-border h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-status-blue h-full rounded-full transition-all duration-700"
                style={{ width: `${factors.alternativeAvailability}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
