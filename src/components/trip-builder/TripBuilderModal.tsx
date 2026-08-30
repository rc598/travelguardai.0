'use client';

import React, { useState } from 'react';
import { ItemType, PolicyType, ItineraryItem, CancellationPolicy } from '@/types';
import {
  PlusCircle,
  X,
  Plane,
  Car,
  Hotel,
  Ticket,
  Train,
  Calendar,
  CheckCircle2,
} from 'lucide-react';

interface TripBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItem: (item: Omit<ItineraryItem, 'id' | 'tripId'>) => void;
  tripId: string;
}

export const TripBuilderModal: React.FC<TripBuilderModalProps> = ({
  isOpen,
  onClose,
  onAddItem,
  tripId,
}) => {
  const [type, setType] = useState<ItemType>('FLIGHT');
  const [title, setTitle] = useState('');
  const [operator, setOperator] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [locStart, setLocStart] = useState('');
  const [locEnd, setLocEnd] = useState('');
  const [startTime, setStartTime] = useState('2026-06-12T14:00');
  const [endTime, setEndTime] = useState('2026-06-12T17:00');
  const [cost, setCost] = useState('5000');
  const [policyType, setPolicyType] = useState<PolicyType>('FREE_UNTIL');
  const [policyDesc, setPolicyDesc] = useState('Free cancellation up to 24 hours prior');
  const [bookingRef, setBookingRef] = useState(`REF-${Math.floor(1000 + Math.random() * 9000)}`);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cancellationPolicy: CancellationPolicy = {
      type: policyType,
      refundPercent: policyType === 'FREE_UNTIL' ? 100 : policyType === 'PARTIAL' ? 50 : policyType === 'CREDIT_ONLY' ? 100 : 0,
      description: policyDesc,
      deadlineHoursBefore: 24,
      isEligibleNow: true,
    };

    onAddItem({
      type,
      title: title || `${type} Booking`,
      providerOrOperator: operator || 'Standard Carrier',
      identifier,
      locationStart: locStart || 'Departure Hub',
      locationEnd: locEnd || undefined,
      latStart: 48.8566,
      lngStart: 2.3522,
      latEnd: locEnd ? 52.3676 : undefined,
      lngEnd: locEnd ? 4.9041 : undefined,
      startTime: new Date(startTime).toISOString(),
      endTime: new Date(endTime).toISOString(),
      cost: parseFloat(cost) || 0,
      currency: '₹',
      status: 'SAFE',
      cancellationPolicy,
      bookingRef,
      notes: 'Added via Trip Builder Engine',
    });

    onClose();
  };

  const itemTypes: { id: ItemType; label: string; icon: any }[] = [
    { id: 'FLIGHT', label: 'Flight', icon: Plane },
    { id: 'TRAIN', label: 'Train', icon: Train },
    { id: 'HOTEL', label: 'Hotel', icon: Hotel },
    { id: 'TRANSFER', label: 'Transfer', icon: Car },
    { id: 'ACTIVITY', label: 'Activity', icon: Ticket },
    { id: 'EVENT', label: 'Event', icon: Ticket },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl rounded-3xl glass-panel-elevated border border-card-border p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-card-border/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-red flex items-center justify-center shadow-glow">
              <PlusCircle size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">Add Itinerary Component</h3>
              <p className="text-xs text-text-secondary">
                Add flights, trains, stays, transfers or tickets with resilience policies.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-text-secondary hover:text-white hover:bg-card-elevated"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 max-h-[65vh] overflow-y-auto pr-1">
          {/* Type Selector */}
          <div>
            <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
              Component Type
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {itemTypes.map(t => {
                const IconComponent = t.icon;
                const isSelected = type === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setType(t.id)}
                    className={`py-2 px-1.5 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                      isSelected
                        ? 'border-brand-red bg-brand-red/20 text-white shadow-glow'
                        : 'border-card-border bg-card/50 text-text-secondary hover:text-white'
                    }`}
                  >
                    <IconComponent size={15} />
                    <span className="text-[11px]">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title & Operator */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-text-secondary mb-1">Title / Name</label>
              <input
                type="text"
                required
                placeholder={type === 'FLIGHT' ? 'Flight AI 204' : type === 'HOTEL' ? 'Luxury Boutique Hotel' : 'Itinerary Item'}
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-card-elevated border border-card-border text-white text-xs outline-none focus:border-brand-accent"
              />
            </div>

            <div>
              <label className="block text-xs text-text-secondary mb-1">Provider / Carrier</label>
              <input
                type="text"
                placeholder="e.g. Air India, Eurostar, Marriott"
                value={operator}
                onChange={e => setOperator(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-card-elevated border border-card-border text-white text-xs outline-none focus:border-brand-accent"
              />
            </div>
          </div>

          {/* Identifier & Cost */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-text-secondary mb-1">Booking / Flight Number</label>
              <input
                type="text"
                placeholder="e.g. AI-204, Eurostar 9042"
                value={identifier}
                onChange={e => setIdentifier(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-card-elevated border border-card-border text-white text-xs outline-none focus:border-brand-accent"
              />
            </div>

            <div>
              <label className="block text-xs text-text-secondary mb-1">Cost (₹)</label>
              <input
                type="number"
                required
                placeholder="5000"
                value={cost}
                onChange={e => setCost(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-card-elevated border border-card-border text-white text-xs outline-none focus:border-brand-accent font-mono"
              />
            </div>
          </div>

          {/* Start and End Locations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-text-secondary mb-1">Departure / Pickup Location</label>
              <input
                type="text"
                placeholder="e.g. Paris CDG Airport"
                value={locStart}
                onChange={e => setLocStart(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-card-elevated border border-card-border text-white text-xs outline-none focus:border-brand-accent"
              />
            </div>

            <div>
              <label className="block text-xs text-text-secondary mb-1">Arrival / Drop Location</label>
              <input
                type="text"
                placeholder="e.g. Hotel Opera Paris"
                value={locEnd}
                onChange={e => setLocEnd(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-card-elevated border border-card-border text-white text-xs outline-none focus:border-brand-accent"
              />
            </div>
          </div>

          {/* Start and End Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-text-secondary mb-1">Start / Departure Time</label>
              <input
                type="datetime-local"
                value={startTime}
                onChange={e => setStartTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-card-elevated border border-card-border text-white text-xs outline-none focus:border-brand-accent font-mono"
              />
            </div>

            <div>
              <label className="block text-xs text-text-secondary mb-1">End / Arrival Time</label>
              <input
                type="datetime-local"
                value={endTime}
                onChange={e => setEndTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-card-elevated border border-card-border text-white text-xs outline-none focus:border-brand-accent font-mono"
              />
            </div>
          </div>

          {/* Cancellation Policy */}
          <div className="p-3 rounded-2xl bg-card-elevated/50 border border-card-border/60 space-y-2">
            <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider">
              Cancellation / Refund Policy
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'FREE_UNTIL', label: '100% Free Cancel' },
                { id: 'PARTIAL', label: 'Partial Refund' },
                { id: 'CREDIT_ONLY', label: 'Voucher Credit' },
                { id: 'NON_REFUNDABLE', label: 'Non-Refundable' },
              ].map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPolicyType(p.id as PolicyType)}
                  className={`py-1.5 px-2 rounded-lg border text-[11px] font-semibold transition-all ${
                    policyType === p.id
                      ? 'border-brand-accent bg-brand-red/20 text-white'
                      : 'border-card-border bg-card/60 text-text-secondary'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={policyDesc}
              onChange={e => setPolicyDesc(e.target.value)}
              placeholder="e.g. Free cancellation until 24 hours before pickup."
              className="w-full px-3 py-1.5 rounded-lg bg-card border border-card-border text-white text-xs outline-none focus:border-brand-accent"
            />
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-card-border/60 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-text-secondary hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-red to-brand-accent shadow-glow hover:opacity-95"
            >
              Add to Itinerary
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
