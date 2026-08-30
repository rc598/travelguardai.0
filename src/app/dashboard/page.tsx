'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Trip } from '@/types';
import { INITIAL_TRIPS } from '@/lib/data/mock-trips';
import { ResilienceBadge } from '@/components/ui/ResilienceBadge';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatDateWithDay } from '@/lib/engine/dependency-engine';
import {
  Compass,
  Zap,
  AlertTriangle,
  Coins,
  ShieldCheck,
  Plane,
  PlusCircle,
  ArrowRight,
  Sparkles,
  Clock,
  Calendar,
  Layers,
  Search,
} from 'lucide-react';

export default function DashboardPage() {
  const [trips, setTrips] = useState<Trip[]>(INITIAL_TRIPS);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Fetch live trips from API
    fetch('/api/trips')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.trips) {
          setTrips(data.trips);
        }
      })
      .catch(() => {
        // Fallback to initial trips
      });
  }, []);

  const activeTripsCount = trips.filter(t => t.status === 'ACTIVE' || t.status === 'DISRUPTED').length;
  const upcomingCount = trips.filter(t => t.status === 'UPCOMING').length;
  const activeDisruptionsCount = trips.filter(t => t.status === 'DISRUPTED').length;
  const totalMoneySaved = 8400; // Aggregated saved cost from recovery optimizations

  const filteredTrips = trips.filter(
    t =>
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-10">
      {/* Dashboard Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-accent mb-1">
            <Compass size={14} />
            <span>Operations Command Center</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Travel Resilience Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary mt-1">
            Real-time multi-trip monitoring, dependency graphs, and autonomous disruption recovery.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/trips/trip-europe-2026"
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-red to-brand-accent hover:opacity-95 shadow-glow transition-all flex items-center gap-2"
          >
            <Zap size={14} />
            <span>Open European Demo</span>
          </Link>
        </div>
      </div>

      {/* 4 Key Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl glass-panel border border-card-border">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-secondary">Active Trips</span>
            <div className="w-8 h-8 rounded-xl bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-accent">
              <Compass size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white mt-2">{activeTripsCount}</div>
          <p className="text-[11px] text-text-muted mt-1">Monitored in real-time</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-card-border">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-secondary">Upcoming Travel</span>
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Calendar size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white mt-2">{upcomingCount}</div>
          <p className="text-[11px] text-text-muted mt-1">Next 90 days</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-card-border">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-secondary">Active Disruptions</span>
            <div className="w-8 h-8 rounded-xl bg-status-danger/10 border border-status-danger/30 flex items-center justify-center text-brand-accent">
              <AlertTriangle size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-brand-accent mt-2">
            {activeDisruptionsCount > 0 ? activeDisruptionsCount : '0 Active'}
          </div>
          <p className="text-[11px] text-text-muted mt-1">
            {activeDisruptionsCount > 0 ? 'Requires attention' : 'All systems nominal'}
          </p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-card-border">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-secondary">Money Saved</span>
            <div className="w-8 h-8 rounded-xl bg-status-success/10 border border-status-success/30 flex items-center justify-center text-status-success">
              <Coins size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-status-success mt-2">
            ₹{totalMoneySaved.toLocaleString()}
          </div>
          <p className="text-[11px] text-text-muted mt-1">Recovered via AI optimizations</p>
        </div>
      </div>

      {/* Trips Section Header with Search */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-bold text-white tracking-tight">Active & Upcoming Trips</h2>
          <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-card-elevated text-text-secondary border border-card-border">
            {filteredTrips.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search destination or trip..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none w-64"
            />
          </div>
        </div>
      </div>

      {/* Trips Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTrips.map(trip => {
          const isDemo = trip.id === 'trip-europe-2026';

          return (
            <div
              key={trip.id}
              className={`rounded-3xl glass-panel border p-6 flex flex-col justify-between transition-all duration-300 hover:border-brand-accent/50 group ${
                isDemo ? 'border-brand-red/50 shadow-glow bg-brand-red/5' : 'border-card-border'
              }`}
            >
              <div>
                {/* Trip Card Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-brand-accent uppercase tracking-wider">
                      {trip.destination}
                    </span>
                    <h3 className="text-lg font-bold text-white tracking-tight mt-0.5 group-hover:text-brand-accent transition-colors">
                      {trip.title}
                    </h3>
                  </div>

                  <StatusBadge status={trip.status === 'DISRUPTED' ? 'DISRUPTED' : 'SAFE'} size="sm" />
                </div>

                {/* Dates & Items */}
                <div className="flex items-center gap-4 text-xs text-text-secondary mt-2 pb-4 border-b border-card-border/60">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-text-muted" />
                    <span>{formatDateWithDay(trip.startDate)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Layers size={13} className="text-text-muted" />
                    <span>{trip.items.length} Itinerary Bookings</span>
                  </div>
                </div>

                {/* Resilience Score Section */}
                <div className="my-5">
                  <ResilienceBadge
                    score={trip.resilienceScore}
                    factors={trip.resilienceFactors}
                    size="compact"
                  />
                </div>

                {/* Itinerary Preview Chips */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-semibold text-text-muted tracking-wider block">
                    Key Travel Nodes:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {trip.items.slice(0, 4).map(item => (
                      <span
                        key={item.id}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-card-elevated border border-card-border text-text-secondary truncate max-w-[140px]"
                      >
                        {item.type}: {item.title}
                      </span>
                    ))}
                    {trip.items.length > 4 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-card-elevated text-text-muted">
                        +{trip.items.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card CTA Footer */}
              <div className="mt-6 pt-4 border-t border-card-border/60 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-text-secondary">
                  {isDemo ? '⭐ Hackathon Demo Trip' : 'Autonomous Engine'}
                </span>

                <Link
                  href={`/trips/${trip.id}`}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-card-elevated hover:bg-brand-red border border-card-border hover:border-brand-accent transition-all flex items-center gap-1.5 group-hover:shadow-glow"
                >
                  <span>Open Engine</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
