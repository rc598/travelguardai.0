'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import {
  Trip,
  ItineraryItem,
  DisruptionInput,
  ImpactAnalysisResult,
  RecoveryPlan,
} from '@/types';
import { INITIAL_TRIPS } from '@/lib/data/mock-trips';
import { ItineraryTimeline } from '@/components/timeline/ItineraryTimeline';
import { DisruptionModal } from '@/components/simulator/DisruptionModal';
import { RippleVisualizer } from '@/components/ripple/RippleVisualizer';
import { RecoveryPlansView } from '@/components/recovery/RecoveryPlansView';
import { ResilienceBadge } from '@/components/ui/ResilienceBadge';
import { TripMapView } from '@/components/map/TripMapView';
import { AIAssistantDrawer } from '@/components/assistant/AIAssistantDrawer';
import { TripBuilderModal } from '@/components/trip-builder/TripBuilderModal';
import {
  Zap,
  RotateCcw,
  Sparkles,
  Navigation,
  MessageSquareQuote,
  PlusCircle,
  Clock,
  ShieldCheck,
  Coins,
  CheckCircle2,
  AlertOctagon,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';

export default function TripWorkspacePage() {
  const params = useParams();
  const tripId = (params?.id as string) || 'trip-europe-2026';

  const [trip, setTrip] = useState<Trip | null>(null);
  const [activeTab, setActiveTab] = useState<'TIMELINE' | 'MAP' | 'RECOVERY'>('TIMELINE');
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [targetSimulateItem, setTargetSimulateItem] = useState<ItineraryItem | undefined>(undefined);

  // Disruption & Recovery state
  const [activeDisruption, setActiveDisruption] = useState<DisruptionInput | null>(null);
  const [impactResult, setImpactResult] = useState<ImpactAnalysisResult | null>(null);
  const [recoveryPlans, setRecoveryPlans] = useState<RecoveryPlan[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isApplyingPlan, setIsApplyingPlan] = useState(false);
  const [appliedNotification, setAppliedNotification] = useState<string | null>(null);

  // Load trip on mount
  useEffect(() => {
    fetch(`/api/trips/${tripId}`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.trip) {
          setTrip(data.trip);
        } else {
          // Fallback to demo trip
          const fallback = INITIAL_TRIPS.find(t => t.id === tripId) || INITIAL_TRIPS[0];
          setTrip(fallback);
        }
      })
      .catch(() => {
        const fallback = INITIAL_TRIPS.find(t => t.id === tripId) || INITIAL_TRIPS[0];
        setTrip(fallback);
      });
  }, [tripId]);

  if (!trip) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <div className="w-10 h-10 border-4 border-brand-red border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm text-text-secondary font-mono">Loading Resilience Workspace...</p>
      </div>
    );
  }

  // Trigger impact analysis from simulator
  const handleAnalyzeImpact = async (disruption: DisruptionInput) => {
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/disruptions/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tripId: trip.id, disruption }),
      });
      const data = await res.json();
      if (data.success) {
        setTrip(data.trip);
        setImpactResult(data.impactResult);
        setRecoveryPlans(data.recoveryPlans);
        setActiveDisruption(disruption);
        setIsSimulatorOpen(false);
        setActiveTab('TIMELINE');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Quick Trigger for the Primary Hackathon Demo (Flight AI 204 delayed 3h)
  const handlePrimaryHackathonDemo = () => {
    const flightItem = trip.items.find(i => i.type === 'FLIGHT') || trip.items[0];
    handleAnalyzeImpact({
      itemId: flightItem.id,
      type: 'DELAY',
      delayMinutes: 180,
      reason: 'Flight AI 204 delayed by 3 hours due to air traffic control & technical inspection',
    });
  };

  // Apply Recovery Plan
  const handleApplyPlan = async (plan: RecoveryPlan) => {
    setIsApplyingPlan(true);
    try {
      const res = await fetch('/api/recovery-plans/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tripId: trip.id, plan }),
      });
      const data = await res.json();
      if (data.success) {
        setTrip(data.trip);
        setAppliedNotification(
          `🎉 ${plan.title} applied! Timeline updated, saving ${Math.floor(plan.timeSavedMinutes / 60)}h ${plan.timeSavedMinutes % 60}m and preserving ${plan.activitiesPreserved}/${plan.totalActivities} activities.`
        );
        // Switch view back to timeline to see updated items
        setActiveTab('TIMELINE');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsApplyingPlan(false);
    }
  };

  // Reset trip to clean demo state
  const handleResetTrip = async () => {
    try {
      const res = await fetch(`/api/trips/${trip.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success && data.trip) {
        setTrip(data.trip);
        setImpactResult(null);
        setActiveDisruption(null);
        setRecoveryPlans([]);
        setAppliedNotification('Trip reset to default on-time baseline state.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Add Item
  const handleAddItem = async (itemPayload: Omit<ItineraryItem, 'id' | 'tripId'>) => {
    try {
      const res = await fetch(`/api/trips/${trip.id}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(itemPayload),
      });
      const data = await res.json();
      if (data.success && data.trip) {
        setTrip(data.trip);
        setAppliedNotification(`Added ${itemPayload.title} to itinerary.`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. TOP HEADER & RESILIENCE SUMMARY */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-card-border/60">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-brand-accent uppercase tracking-wider mb-1">
            <span>{trip.destination}</span>
            <span>•</span>
            <span>{trip.items.length} Itinerary Bookings</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            {trip.title}
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary mt-1">
            Autonomous disruption solver, dependency ripple engine, and multi-plan recovery matrix.
          </p>
        </div>

        {/* Resilience Metric Gauge */}
        <div className="w-full lg:w-80 shrink-0">
          <ResilienceBadge
            score={trip.resilienceScore}
            factors={trip.resilienceFactors}
            showDetails={true}
          />
        </div>
      </div>

      {/* 2. ACTION CONTROL BAR */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl glass-panel border border-card-border">
        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 bg-card/80 p-1 rounded-xl border border-card-border">
          <button
            onClick={() => setActiveTab('TIMELINE')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'TIMELINE'
                ? 'bg-card-elevated text-white shadow-sm'
                : 'text-text-secondary hover:text-white'
            }`}
          >
            Visual Timeline
          </button>

          <button
            onClick={() => setActiveTab('MAP')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'MAP'
                ? 'bg-card-elevated text-white shadow-sm'
                : 'text-text-secondary hover:text-white'
            }`}
          >
            <Navigation size={13} />
            <span>Route Map</span>
          </button>

          {recoveryPlans.length > 0 && (
            <button
              onClick={() => setActiveTab('RECOVERY')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'RECOVERY'
                  ? 'bg-brand-red text-white shadow-glow'
                  : 'text-brand-accent hover:text-white'
              }`}
            >
              <Sparkles size={13} />
              <span>3 Recovery Plans</span>
            </button>
          )}
        </div>

        {/* Quick Action Triggers */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Primary Demo Button */}
          <button
            type="button"
            onClick={handlePrimaryHackathonDemo}
            className="px-4 py-2.5 rounded-xl text-xs font-black text-white bg-gradient-to-r from-brand-red to-brand-accent hover:opacity-95 shadow-glow transition-all active:scale-95 flex items-center gap-1.5"
          >
            <Zap size={14} className="fill-white" />
            <span>Simulate 3h Flight Delay (Primary Demo)</span>
          </button>

          {/* Custom Simulator Trigger */}
          <button
            type="button"
            onClick={() => {
              setTargetSimulateItem(undefined);
              setIsSimulatorOpen(true);
            }}
            className="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white bg-card-elevated hover:bg-card-elevated/80 border border-card-border transition-all flex items-center gap-1.5"
          >
            <span>Custom Disruption</span>
          </button>

          {/* Add Item Trigger */}
          <button
            type="button"
            onClick={() => setIsBuilderOpen(true)}
            className="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white bg-card-elevated hover:bg-card-elevated/80 border border-card-border transition-all flex items-center gap-1.5"
          >
            <PlusCircle size={14} className="text-text-secondary" />
            <span>Add Item</span>
          </button>

          {/* AI Assistant Drawer Trigger */}
          <button
            type="button"
            onClick={() => setIsAssistantOpen(true)}
            className="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-brand-accent bg-brand-red/10 border border-brand-red/30 hover:bg-brand-red/20 transition-all flex items-center gap-1.5"
          >
            <MessageSquareQuote size={14} />
            <span>AI Assistant</span>
          </button>

          {/* Reset Baseline */}
          <button
            type="button"
            onClick={handleResetTrip}
            title="Reset to default baseline on-time schedule"
            className="p-2.5 rounded-xl text-text-secondary hover:text-white bg-card-elevated hover:bg-card-elevated/80 border border-card-border transition-all"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* Applied Notification Banner */}
      {appliedNotification && (
        <div className="p-4 rounded-2xl bg-status-success/15 border border-status-success/40 text-xs font-bold text-status-success flex items-center justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 size={16} className="text-status-success shrink-0" />
            <span>{appliedNotification}</span>
          </div>
          <button
            onClick={() => setAppliedNotification(null)}
            className="text-text-muted hover:text-white text-xs font-mono"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 3. DISRUPTION RIPPLE VISUALIZER (WOW FACTOR) */}
      {impactResult && (
        <RippleVisualizer
          impact={impactResult}
          trip={trip}
          recoveryPlans={recoveryPlans}
          onReviewPlans={() => setActiveTab('RECOVERY')}
        />
      )}

      {/* 4. MAIN CONTENT TABS */}
      {activeTab === 'TIMELINE' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <Clock size={18} className="text-brand-accent" />
              <span>Itinerary Visual Timeline</span>
            </h2>
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <span>Status:</span>
              <span className="font-semibold text-text-primary">{trip.status}</span>
            </div>
          </div>

          <ItineraryTimeline
            items={trip.items}
            dependencies={trip.dependencies}
            activeDisruptedId={activeDisruption?.itemId}
            onSimulateDisruption={item => {
              setTargetSimulateItem(item);
              setIsSimulatorOpen(true);
            }}
          />
        </div>
      )}

      {activeTab === 'MAP' && <TripMapView trip={trip} />}

      {activeTab === 'RECOVERY' && recoveryPlans.length > 0 && (
        <RecoveryPlansView
          plans={recoveryPlans}
          trip={trip}
          onApplyPlan={handleApplyPlan}
          isApplying={isApplyingPlan}
        />
      )}

      {/* 5. MODALS & DRAWERS */}
      <DisruptionModal
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        trip={trip}
        initialItem={targetSimulateItem}
        onAnalyzeImpact={handleAnalyzeImpact}
        isAnalyzing={isAnalyzing}
      />

      <AIAssistantDrawer
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        trip={trip}
        activeDisruption={activeDisruption}
        impactResult={impactResult}
        recoveryPlans={recoveryPlans}
      />

      <TripBuilderModal
        isOpen={isBuilderOpen}
        onClose={() => setIsBuilderOpen(false)}
        onAddItem={handleAddItem}
        tripId={trip.id}
      />
    </div>
  );
}
