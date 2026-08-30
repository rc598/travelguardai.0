'use client';

import React from 'react';
import { ItineraryItem, Dependency, ItemType } from '@/types';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatTimeOnly, formatDateWithDay } from '@/lib/engine/dependency-engine';
import {
  Plane,
  Car,
  Hotel,
  Ticket,
  Train,
  Calendar,
  Clock,
  MapPin,
  AlertCircle,
  Sparkles,
  ArrowDown,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface ItineraryTimelineProps {
  items: ItineraryItem[];
  dependencies: Dependency[];
  onSimulateDisruption?: (item: ItineraryItem) => void;
  highlightedItemIds?: string[];
  activeDisruptedId?: string;
}

export const ItineraryTimeline: React.FC<ItineraryTimelineProps> = ({
  items,
  dependencies,
  onSimulateDisruption,
  highlightedItemIds = [],
  activeDisruptedId,
}) => {
  const getItemIcon = (type: ItemType, className: string = '') => {
    switch (type) {
      case 'FLIGHT':
        return <Plane className={className} size={18} />;
      case 'TRANSFER':
        return <Car className={className} size={18} />;
      case 'HOTEL':
        return <Hotel className={className} size={18} />;
      case 'TRAIN':
        return <Train className={className} size={18} />;
      case 'ACTIVITY':
      case 'EVENT':
      default:
        return <Ticket className={className} size={18} />;
    }
  };

  const sortedItems = [...items].sort(
    (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
  );

  return (
    <div className="relative pl-4 sm:pl-8 space-y-6">
      {/* Vertical Connecting Line */}
      <div className="absolute left-[27px] sm:left-[43px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-brand-red via-card-border to-brand-accent/40" />

      {sortedItems.map((item, index) => {
        const isDisrupted = item.status === 'DISRUPTED' || item.id === activeDisruptedId;
        const isAtRisk = item.status === 'AT_RISK';
        const isAlternative = item.status === 'ALTERNATIVE';
        const isHighlighted = highlightedItemIds.includes(item.id);

        const dependencyWithNext = dependencies.find(
          d => d.fromItemId === item.id && index < sortedItems.length - 1 && d.toItemId === sortedItems[index + 1].id
        );

        // Card styling based on status
        const cardBorderColor = isDisrupted
          ? 'border-status-danger/70 shadow-glow bg-brand-red/10'
          : isAtRisk
          ? 'border-status-warning/70 shadow-glow-amber bg-status-warning/5'
          : isAlternative
          ? 'border-blue-500/60 shadow-glow-blue bg-blue-950/20'
          : 'border-card-border/70 hover:border-card-border bg-card/90';

        const nodeColor = isDisrupted
          ? 'bg-status-danger ring-4 ring-status-danger/30 text-white animate-pulse'
          : isAtRisk
          ? 'bg-status-warning ring-4 ring-status-warning/30 text-black'
          : isAlternative
          ? 'bg-blue-500 ring-4 ring-blue-500/30 text-white'
          : 'bg-card-elevated ring-4 ring-card-border text-text-secondary';

        return (
          <div key={item.id} className="relative group">
            {/* Timeline Node Icon */}
            <div
              className={`absolute -left-6 sm:-left-8 top-5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 z-10 ${nodeColor}`}
            >
              {getItemIcon(item.type)}
            </div>

            {/* Itinerary Card */}
            <div
              className={`ml-6 sm:ml-8 rounded-2xl p-5 border transition-all duration-300 ${cardBorderColor} ${
                isHighlighted ? 'scale-[1.01] ring-2 ring-brand-red' : ''
              }`}
            >
              {/* Top Row: Time, Type, Status Badge, Quick Simulate */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-card-border/50">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-white font-mono font-bold text-sm sm:text-base">
                    <Clock size={15} className="text-brand-accent" />
                    <span>{formatTimeOnly(item.startTime)}</span>
                    <span className="text-text-muted">→</span>
                    <span>{formatTimeOnly(item.endTime)}</span>
                  </div>
                  <span className="text-xs text-text-muted font-medium hidden sm:inline-block">
                    • {formatDateWithDay(item.startTime)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <StatusBadge status={item.status} size="sm" pulse={isDisrupted} />
                  {onSimulateDisruption && (
                    <button
                      onClick={() => onSimulateDisruption(item)}
                      className="text-[11px] font-semibold text-text-secondary hover:text-brand-accent px-2 py-1 rounded-lg bg-card-elevated hover:bg-card-elevated/90 border border-card-border transition-all flex items-center gap-1"
                      title="Simulate disruption on this component"
                    >
                      <Zap size={11} className="text-brand-accent" />
                      <span>Simulate</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Middle Row: Title, Route / Location */}
              <div className="pt-3 pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                      <span>{item.title}</span>
                      {item.identifier && (
                        <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-card-elevated border border-card-border text-text-secondary">
                          {item.identifier}
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-text-secondary mt-1 flex items-center gap-1.5">
                      <MapPin size={13} className="text-brand-accent shrink-0" />
                      <span>
                        {item.locationStart} {item.locationEnd ? `➔ ${item.locationEnd}` : ''}
                      </span>
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-white">
                      {item.currency}
                      {item.cost.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-text-muted font-mono">
                      Ref: {item.bookingRef}
                    </div>
                  </div>
                </div>

                {/* Disruption Alert Message Callout */}
                {item.disruptionReason && (
                  <div
                    className={`mt-3 p-3 rounded-xl flex items-start gap-2.5 text-xs font-medium ${
                      isDisrupted
                        ? 'bg-status-danger/20 border border-status-danger/50 text-red-200'
                        : 'bg-status-warning/20 border border-status-warning/50 text-amber-200'
                    }`}
                  >
                    <AlertCircle size={15} className="shrink-0 mt-0.5 text-brand-accent" />
                    <div>
                      <p className="font-semibold">{item.disruptionReason}</p>
                    </div>
                  </div>
                )}

                {/* Notes if recovered */}
                {isAlternative && item.notes && (
                  <div className="mt-3 p-3 rounded-xl flex items-start gap-2.5 text-xs font-medium bg-blue-950/40 border border-blue-500/40 text-blue-200">
                    <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-400" />
                    <div>
                      <p className="font-semibold">AI Recovery Applied: {item.notes}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Row: Cancellation Policy info & Operator */}
              <div className="pt-2 border-t border-card-border/40 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
                <div className="flex items-center gap-1.5">
                  <span className="text-text-secondary">Provider:</span>
                  <span className="text-text-primary font-medium">{item.providerOrOperator}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-status-success" />
                  <span className="text-text-secondary font-medium">
                    {item.cancellationPolicy?.description || 'Standard policy'}
                  </span>
                </div>
              </div>
            </div>

            {/* Inter-Item Connection Buffer Indicator */}
            {dependencyWithNext && (
              <div className="ml-12 sm:ml-16 py-1.5 flex items-center gap-2 text-xs text-text-muted font-mono">
                <ArrowDown size={13} className="text-brand-accent animate-bounce" />
                <span className="px-2 py-0.5 rounded-full bg-card-elevated/90 border border-card-border text-[11px]">
                  Connection Buffer: {dependencyWithNext.minBufferMinutes} mins ({dependencyWithNext.type.replace('_', ' ')})
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
