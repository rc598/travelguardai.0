'use client';

import React, { useState } from 'react';
import { Trip, ItineraryItem, DisruptionInput } from '@/types';
import {
  Zap,
  AlertTriangle,
  Clock,
  X,
  Play,
  CheckCircle2,
  Sparkles,
  Plane,
  Car,
  Hotel,
  Ticket,
  Train,
} from 'lucide-react';

interface DisruptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  trip: Trip;
  initialItem?: ItineraryItem;
  onAnalyzeImpact: (disruption: DisruptionInput) => void;
  isAnalyzing?: boolean;
}

export const DisruptionModal: React.FC<DisruptionModalProps> = ({
  isOpen,
  onClose,
  trip,
  initialItem,
  onAnalyzeImpact,
  isAnalyzing = false,
}) => {
  const [selectedItemId, setSelectedItemId] = useState<string>(
    initialItem?.id || trip.items[0]?.id || ''
  );
  const [disruptionType, setDisruptionType] = useState<'DELAY' | 'CANCELLATION' | 'OVERBOOKED'>('DELAY');
  const [delayMinutes, setDelayMinutes] = useState<number>(180); // Default to 3 hours for primary hackathon demo!
  const [customMinutes, setCustomMinutes] = useState<string>('180');
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [reason, setReason] = useState<string>(
    'Severe air traffic congestion & technical maintenance delay'
  );

  if (!isOpen) return null;

  const delayPresets = [
    { label: '15 min', minutes: 15 },
    { label: '30 min', minutes: 30 },
    { label: '1 hour', minutes: 60 },
    { label: '2 hours', minutes: 120 },
    { label: '3 hours (Demo)', minutes: 180, isPrimary: true },
    { label: '6 hours', minutes: 360 },
  ];

  const handlePresetSelect = (mins: number) => {
    setDelayMinutes(mins);
    setIsCustom(false);
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value) || 0;
    setCustomMinutes(e.target.value);
    setDelayMinutes(val);
  };

  const handleAnalyze = () => {
    const selectedItem = trip.items.find(i => i.id === selectedItemId);
    const finalDelay = disruptionType === 'CANCELLATION' ? 0 : delayMinutes;

    const payload: DisruptionInput = {
      itemId: selectedItemId,
      type: disruptionType,
      delayMinutes: finalDelay,
      reason:
        reason ||
        `${selectedItem?.title || 'Booking'} ${disruptionType === 'DELAY' ? `delayed by ${finalDelay} mins` : 'cancelled'}`,
    };

    onAnalyzeImpact(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl rounded-3xl glass-panel-elevated border border-card-border p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Glow effect at top */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-brand-red/20 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-6 border-b border-card-border/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-red flex items-center justify-center shadow-glow">
              <Zap size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <span>Disruption Simulator</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-brand-accent/20 border border-brand-accent/40 text-brand-accent">
                  Interactive Engine
                </span>
              </h2>
              <p className="text-xs text-text-secondary">
                Simulate real-world schedule changes to trigger dependency analysis & recovery plans.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-text-secondary hover:text-white hover:bg-card-elevated transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="mt-6 space-y-6 max-h-[65vh] overflow-y-auto pr-1">
          {/* 1. Target Itinerary Item Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-2">
              Select Disrupted Booking
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {trip.items.map(item => {
                const isSelected = item.id === selectedItemId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedItemId(item.id)}
                    className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-brand-accent bg-brand-red/15 text-white shadow-glow'
                        : 'border-card-border bg-card/60 text-text-secondary hover:border-card-border/90 hover:text-white'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="text-xs font-bold text-white truncate">{item.title}</div>
                      <div className="text-[11px] text-text-muted mt-0.5 truncate">
                        {item.type} • {item.providerOrOperator}
                      </div>
                    </div>
                    {isSelected && <CheckCircle2 size={16} className="text-brand-accent shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Disruption Type */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-2">
              Disruption Type
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'DELAY', label: 'Delay', icon: Clock },
                { id: 'CANCELLATION', label: 'Cancellation', icon: AlertTriangle },
                { id: 'OVERBOOKED', label: 'Overbooked / Missed', icon: Zap },
              ].map(type => {
                const isSelected = disruptionType === type.id;
                const IconComponent = type.icon;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setDisruptionType(type.id as any)}
                    className={`py-3 px-4 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${
                      isSelected
                        ? 'border-brand-red bg-brand-red/20 text-white shadow-glow'
                        : 'border-card-border bg-card/40 text-text-secondary hover:text-white'
                    }`}
                  >
                    <IconComponent size={16} className={isSelected ? 'text-brand-accent' : ''} />
                    <span>{type.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Delay Duration (If Delay selected) */}
          {disruptionType === 'DELAY' && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-2">
                Delay Duration
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {delayPresets.map(preset => {
                  const isSelected = !isCustom && delayMinutes === preset.minutes;
                  return (
                    <button
                      key={preset.minutes}
                      type="button"
                      onClick={() => handlePresetSelect(preset.minutes)}
                      className={`py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all relative ${
                        isSelected
                          ? 'border-brand-accent bg-brand-red text-white shadow-glow font-bold'
                          : preset.isPrimary
                          ? 'border-brand-accent/50 bg-brand-red/10 text-brand-accent hover:border-brand-accent'
                          : 'border-card-border bg-card/50 text-text-secondary hover:text-white'
                      }`}
                    >
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Custom input toggle */}
              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsCustom(!isCustom)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${
                    isCustom
                      ? 'border-brand-accent bg-brand-red/20 text-white'
                      : 'border-card-border bg-card/40 text-text-secondary hover:text-white'
                  }`}
                >
                  Custom Minutes
                </button>
                {isCustom && (
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={customMinutes}
                      onChange={handleCustomChange}
                      min="5"
                      max="1440"
                      className="w-24 px-3 py-1.5 rounded-lg bg-card-elevated border border-card-border text-white text-xs font-mono focus:border-brand-accent outline-none"
                    />
                    <span className="text-xs text-text-muted">minutes</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 4. Reason Note */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-2">
              Disruption Reason / Notice
            </label>
            <input
              type="text"
              value={reason}
              onChange={e => setReason(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none"
              placeholder="e.g. Airline operational delay, weather alert, mechanical issue"
            />
          </div>
        </div>

        {/* Modal Footer / Action */}
        <div className="mt-8 pt-6 border-t border-card-border/60 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-xs font-semibold text-text-secondary hover:text-white hover:bg-card-elevated transition-all"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isAnalyzing}
            onClick={handleAnalyze}
            className="px-6 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-red to-brand-accent hover:opacity-95 shadow-glow transition-all active:scale-95 flex items-center gap-2 disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Analyzing Ripple Effect...</span>
              </>
            ) : (
              <>
                <Play size={14} className="fill-white" />
                <span>Analyze Impact & Generate Plans</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
