'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import {
  User,
  Mail,
  Phone,
  Globe,
  FileText,
  HeartHandshake,
  Award,
  ShieldCheck,
  Sparkles,
  LogOut,
  Calendar,
  Zap,
  CheckCircle2,
} from 'lucide-react';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [isSaved, setIsSaved] = useState(false);

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-white">Please sign in to view your profile</h2>
        <p className="text-xs text-text-secondary mt-2">Access your personal travel details and documents.</p>
        <Link
          href="/login"
          className="mt-6 inline-block px-6 py-2.5 rounded-xl bg-brand-red text-white text-xs font-bold shadow-glow"
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel-elevated border border-card-border flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <div className="w-20 h-20 rounded-2xl bg-brand-red text-white font-black text-3xl flex items-center justify-center shadow-glow shrink-0">
            {user.fullName.charAt(0)}
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-extrabold text-white tracking-tight">{user.fullName}</h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-status-success/15 border border-status-success/40 text-status-success font-semibold">
                {user.loyaltyTier || 'Verified Traveler'}
              </span>
            </div>
            <p className="text-xs text-text-secondary mt-1">
              @{user.username} • {user.email}
            </p>
            <div className="flex items-center gap-3 mt-3 text-xs text-text-muted">
              <span className="flex items-center gap-1">
                <Globe size={13} className="text-brand-accent" />
                <span>{user.nationality}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone size={13} className="text-status-success" />
                <span>{user.phone}</span>
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={logout}
          className="px-4 py-2 rounded-xl bg-card-elevated hover:bg-brand-red/20 border border-card-border hover:border-brand-accent/50 text-text-secondary hover:text-brand-accent text-xs font-semibold transition-all flex items-center gap-2"
        >
          <LogOut size={14} />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Profile Details Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Travel Documents & Passport */}
        <div className="p-6 rounded-3xl glass-panel border border-card-border space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
            <FileText size={16} className="text-brand-accent" />
            <span>Travel Identification & Documents</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-card-elevated/70 border border-card-border/60">
              <span className="text-text-secondary">Passport / National ID:</span>
              <span className="font-mono font-bold text-white uppercase">
                {user.passportNumber || 'Z8942109'}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-card-elevated/70 border border-card-border/60">
              <span className="text-text-secondary">Nationality / Citizenship:</span>
              <span className="font-semibold text-white">{user.nationality}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-card-elevated/70 border border-card-border/60">
              <span className="text-text-secondary">Disruption Refund Auto-Claim:</span>
              <span className="text-status-success font-semibold flex items-center gap-1">
                <CheckCircle2 size={13} />
                <span>Active Protection</span>
              </span>
            </div>
          </div>
        </div>

        {/* 2. Airline Loyalty & Frequent Flyer */}
        <div className="p-6 rounded-3xl glass-panel border border-card-border space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
            <Award size={16} className="text-status-warning" />
            <span>Airline Alliance & Loyalty</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-card-elevated/70 border border-card-border/60">
              <span className="text-text-secondary">Program:</span>
              <span className="font-semibold text-white">
                {user.frequentFlyerProgram || 'Star Alliance'}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-card-elevated/70 border border-card-border/60">
              <span className="text-text-secondary">Membership Number:</span>
              <span className="font-mono font-bold text-white">
                {user.frequentFlyerNumber || 'AI-GOLD-9921'}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-card-elevated/70 border border-card-border/60">
              <span className="text-text-secondary">Priority Rebooking Tier:</span>
              <span className="text-brand-accent font-bold">Gold Priority</span>
            </div>
          </div>
        </div>

        {/* 3. Emergency & Resilience Contact */}
        <div className="p-6 rounded-3xl glass-panel border border-card-border space-y-4 md:col-span-2">
          <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
            <HeartHandshake size={16} className="text-status-success" />
            <span>Emergency Contacts & Recovery Notifications</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-card-elevated/70 border border-card-border/60">
              <span className="text-text-secondary block">Primary Emergency Contact:</span>
              <span className="font-bold text-white mt-1 block">
                {user.emergencyContactName}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-card-elevated/70 border border-card-border/60">
              <span className="text-text-secondary block">Emergency Phone Number:</span>
              <span className="font-mono font-bold text-status-success mt-1 block">
                {user.emergencyContactPhone}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
