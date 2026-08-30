'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Zap,
  ArrowRight,
  ShieldCheck,
  Clock,
  Coins,
  AlertTriangle,
  Plane,
  Car,
  Hotel,
  Ticket,
  Train,
  CheckCircle2,
  TrendingDown,
  RotateCcw,
  Bot,
  Compass,
} from 'lucide-react';

export default function LandingPage() {
  // Animated Hero Journey simulation state
  const [heroStep, setHeroStep] = useState<number>(0);
  const [isDisrupted, setIsDisrupted] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroStep(prev => (prev + 1) % 6);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const journeySteps = [
    { title: 'Flight AI 204', icon: Plane, normal: 'On Time (18:00)', disrupted: 'Delayed to 21:00 (+3h)' },
    { title: 'Airport Transfer', icon: Car, normal: 'Pickup (18:30)', disrupted: 'Pickup Missed' },
    { title: 'Hotel Check-in', icon: Hotel, normal: 'Arrival (20:00)', disrupted: 'Late Notice Sent (21:45)' },
    { title: 'Louvre VIP Tour', icon: Ticket, normal: 'Day 2 (10:00)', disrupted: 'Buffer Compressed' },
    { title: 'Eurostar Train', icon: Train, normal: 'Day 2 (16:00)', disrupted: 'Connection Protected' },
    { title: 'Canal Cruise', icon: Ticket, normal: 'Day 3 (11:00)', disrupted: '100% Preserved' },
  ];

  return (
    <div className="space-y-24">
      {/* 1. HERO SECTION */}
      <section className="relative pt-6 sm:pt-12 pb-16 flex flex-col items-center text-center">
        {/* Glow backdrop */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-hero-glow pointer-events-none" />

        {/* Top Feature Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel-elevated border border-brand-accent/40 text-brand-accent text-xs font-bold tracking-wide uppercase shadow-glow mb-6 animate-pulseSlow">
          <Zap size={13} />
          <span>Intelligent Travel Resilience Engine • Hackathon 2026</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white max-w-4xl leading-[1.08]">
          Your Trip Changed.{' '}
          <span className="text-gradient-red block mt-1 sm:mt-2">
            Your Plan Shouldn’t Fall Apart.
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="mt-6 text-base sm:text-xl text-text-secondary max-w-2xl leading-relaxed">
          AI-powered travel disruption recovery that understands your entire itinerary, calculates cascading ripple effects, and automatically finds the smartest way forward.
        </p>

        {/* Hero Call to Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/trips/trip-europe-2026"
            className="px-8 py-4 rounded-2xl text-sm font-extrabold text-white bg-gradient-to-r from-brand-red to-brand-accent hover:opacity-95 shadow-glow-lg transition-all duration-300 active:scale-95 flex items-center gap-2.5 group"
          >
            <Zap size={18} />
            <span>Try Disruption Simulator</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/dashboard"
            className="px-8 py-4 rounded-2xl text-sm font-bold text-white glass-panel-elevated border border-card-border hover:border-brand-accent/60 transition-all duration-300 active:scale-95 flex items-center gap-2"
          >
            <Compass size={18} className="text-text-secondary" />
            <span>Build My Trip</span>
          </Link>
        </div>

        {/* 2. ANIMATED TRAVEL JOURNEY VISUALIZER HERO DEMO */}
        <div className="mt-16 w-full max-w-5xl rounded-3xl glass-panel-elevated border border-card-border p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          {/* Visualizer Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-card-border/60">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-2xl bg-brand-red flex items-center justify-center shadow-glow">
                <Sparkles size={20} className="text-white" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Live Itinerary Journey & Ripple Visualizer
                </h3>
                <p className="text-xs text-text-secondary">
                  Interactive multi-modal chain: Delhi ➔ Paris ➔ Amsterdam
                </p>
              </div>
            </div>

            {/* Toggle Disruption Simulation */}
            <button
              onClick={() => setIsDisrupted(!isDisrupted)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                isDisrupted
                  ? 'bg-status-success text-white shadow-glow-green'
                  : 'bg-brand-red text-white shadow-glow'
              }`}
            >
              {isDisrupted ? (
                <>
                  <CheckCircle2 size={14} />
                  <span>Disruption Resolved (Reset)</span>
                </>
              ) : (
                <>
                  <AlertTriangle size={14} />
                  <span>Simulate 3-Hour Flight Delay</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive Flow Nodes */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {journeySteps.map((step, idx) => {
              const IconComponent = step.icon;
              const isAffected = isDisrupted && idx < 4;
              const isRootDelay = isDisrupted && idx === 0;

              return (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border transition-all duration-500 relative flex flex-col justify-between text-left ${
                    isRootDelay
                      ? 'border-status-danger bg-brand-red/20 text-white shadow-glow scale-[1.03]'
                      : isAffected
                      ? 'border-status-warning bg-status-warning/10 text-white'
                      : isDisrupted
                      ? 'border-blue-500/50 bg-blue-950/20 text-white'
                      : 'border-card-border bg-card/60 text-text-secondary'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                        isRootDelay
                          ? 'bg-status-danger text-white'
                          : isAffected
                          ? 'bg-status-warning text-black'
                          : isDisrupted
                          ? 'bg-blue-500 text-white'
                          : 'bg-card-elevated text-text-secondary'
                      }`}
                    >
                      <IconComponent size={16} />
                    </div>
                    <span className="text-[10px] font-mono text-text-muted">#0{idx + 1}</span>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white">{step.title}</h4>
                    <p
                      className={`text-[11px] font-semibold mt-1 ${
                        isRootDelay
                          ? 'text-brand-accent'
                          : isAffected
                          ? 'text-status-warning'
                          : isDisrupted
                          ? 'text-blue-400'
                          : 'text-text-muted'
                      }`}
                    >
                      {isDisrupted ? step.disrupted : step.normal}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Cascade Alert Banner */}
          {isDisrupted ? (
            <div className="mt-6 p-4 rounded-2xl bg-brand-red/15 border border-brand-accent/40 flex flex-wrap items-center justify-between gap-4 text-left animate-fadeIn">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-red flex items-center justify-center shrink-0">
                  <Sparkles size={18} className="text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <span>AI Recovery Plan Found: Plan B (Fastest Recovery)</span>
                    <span className="px-2 py-0.5 rounded bg-status-success text-white text-[10px]">
                      Recommended
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary mt-0.5">
                    Dispatches VIP express chauffeur on landing, activates digital key at hotel, and preserves 100% of museum & train connections.
                  </p>
                </div>
              </div>

              <Link
                href="/trips/trip-europe-2026"
                className="px-4 py-2 rounded-xl bg-brand-red text-white text-xs font-bold shadow-glow hover:opacity-95 flex items-center gap-1.5"
              >
                <span>Launch Full Engine</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          ) : (
            <div className="mt-6 text-xs text-text-muted flex items-center justify-center gap-2">
              <CheckCircle2 size={14} className="text-status-success" />
              <span>All 6 interconnected bookings operating on schedule with active buffer monitoring.</span>
            </div>
          )}
        </div>
      </section>

      {/* 3. CORE PROBLEM & ARCHITECTURE PILLARS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-7 rounded-3xl glass-panel border border-card-border relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-accent mb-5">
            <TrendingDown size={22} />
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight">The Modern Travel Trap</h3>
          <p className="text-xs sm:text-sm text-text-secondary mt-2 leading-relaxed">
            Modern travel connects flights, trains, transfers, hotels, and activities. A 2-hour flight delay causes missed transfers, late hotel check-ins, and lapsed non-refundable event tickets.
          </p>
        </div>

        <div className="p-7 rounded-3xl glass-panel border border-card-border relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-status-warning/10 border border-status-warning/30 flex items-center justify-center text-status-warning mb-5">
            <Zap size={22} />
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight">Deterministic Impact Engine</h3>
          <p className="text-xs sm:text-sm text-text-secondary mt-2 leading-relaxed">
            Instead of manual panic, TravelGuard AI maps dependencies as a directed acyclic graph (DAG), automatically pinpointing critical path bottlenecks, tight buffers, and missed connection risks.
          </p>
        </div>

        <div className="p-7 rounded-3xl glass-panel border border-card-border relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-status-success/10 border border-status-success/30 flex items-center justify-center text-status-success mb-5">
            <ShieldCheck size={22} />
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight">Multi-Plan AI Recovery</h3>
          <p className="text-xs sm:text-sm text-text-secondary mt-2 leading-relaxed">
            Instantly generates 3 actionable recovery plans (Lowest Cost, Fastest / Max Preservation, Maximum Refund), evaluates refund rules, and applies your chosen plan to your live schedule with one click.
          </p>
        </div>
      </section>

      {/* 4. KEY FEATURES SHOWCASE */}
      <section className="rounded-3xl glass-panel-elevated border border-card-border p-8 sm:p-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-accent mb-2">
            <Sparkles size={13} />
            <span>Intelligent Resilience Architecture</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Built for Autonomous Disruption Resolution
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary mt-2">
            Deterministic mathematics for time and refund calculations paired with conversational intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 rounded-2xl bg-card-elevated/60 border border-card-border">
            <div className="text-brand-accent font-bold text-xs uppercase tracking-wider mb-2">
              01 • Ripple Simulation
            </div>
            <h4 className="text-base font-bold text-white">Cascade Engine</h4>
            <p className="text-xs text-text-secondary mt-1">
              Simulate flight, train, or hotel delays from 15 mins to 6 hours and watch the animated domino impact propagate.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-card-elevated/60 border border-card-border">
            <div className="text-status-success font-bold text-xs uppercase tracking-wider mb-2">
              02 • Policy Solver
            </div>
            <h4 className="text-base font-bold text-white">Refund Engine</h4>
            <p className="text-xs text-text-secondary mt-1">
              Evaluates free cancellation deadlines, carrier credit vouchers, and non-refundable penalties in real time.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-card-elevated/60 border border-card-border">
            <div className="text-status-warning font-bold text-xs uppercase tracking-wider mb-2">
              03 • 0–100 Rating
            </div>
            <h4 className="text-base font-bold text-white">Resilience Score</h4>
            <p className="text-xs text-text-secondary mt-1">
              Evaluates dependency depth, buffer margins, flexibility, and redundancy to score your itinerary vulnerability.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-card-elevated/60 border border-card-border">
            <div className="text-blue-400 font-bold text-xs uppercase tracking-wider mb-2">
              04 • Contextual LLM
            </div>
            <h4 className="text-base font-bold text-white">AI Travel Assistant</h4>
            <p className="text-xs text-text-secondary mt-1">
              Ask natural questions about your live trip, compare recovery trade-offs, and receive reasoned advice.
            </p>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="text-center py-12 px-6 rounded-3xl bg-gradient-to-b from-brand-red/20 via-card to-background border border-brand-red/30 shadow-glow relative overflow-hidden">
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Experience Autonomous Travel Recovery
        </h2>
        <p className="mt-4 text-xs sm:text-base text-text-secondary max-w-xl mx-auto">
          Explore the European Summer Escape primary hackathon demo with preloaded flights, transfers, hotels, and train connections.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/trips/trip-europe-2026"
            className="px-8 py-4 rounded-2xl text-sm font-extrabold text-white bg-gradient-to-r from-brand-red to-brand-accent shadow-glow-lg hover:opacity-95 transition-all flex items-center gap-2"
          >
            <span>Launch Primary Hackathon Demo</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
