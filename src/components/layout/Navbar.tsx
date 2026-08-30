'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  Compass,
  Zap,
  User,
  ArrowRight,
  Sparkles,
  LogOut,
  ShieldCheck,
} from 'lucide-react';

export const Navbar = () => {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-card-border/60 bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-xl bg-brand-red flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform duration-300">
            <span className="text-white font-black text-xl tracking-tighter">TG</span>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-brand-accent rounded-full animate-ping opacity-75" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg tracking-tight text-white">TravelGuard</span>
              <span className="text-xs font-black px-1.5 py-0.5 rounded bg-brand-red text-white">AI</span>
            </div>
            <p className="text-[10px] text-text-secondary tracking-wide hidden sm:block">
              Disruption Recovery Engine
            </p>
          </div>
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-card/60 p-1 rounded-full border border-card-border/60">
          <Link
            href="/"
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              pathname === '/' ? 'bg-card-elevated text-white shadow-sm' : 'text-text-secondary hover:text-white'
            }`}
          >
            Overview
          </Link>
          <Link
            href="/dashboard"
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              pathname === '/dashboard' ? 'bg-card-elevated text-white shadow-sm' : 'text-text-secondary hover:text-white'
            }`}
          >
            Dashboard
          </Link>
          <Link
            href="/trips/trip-europe-2026"
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
              pathname.startsWith('/trips/trip-europe-2026')
                ? 'bg-brand-red text-white shadow-glow'
                : 'text-brand-accent hover:text-white'
            }`}
          >
            <Zap size={13} />
            <span>Hackathon Demo</span>
          </Link>
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <div className="flex items-center gap-2">
              <Link
                href="/profile"
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all ${
                  pathname === '/profile'
                    ? 'border-brand-accent bg-brand-red/20 text-white'
                    : 'border-card-border bg-card-elevated/70 text-text-secondary hover:text-white'
                }`}
              >
                <div className="w-6 h-6 rounded-lg bg-brand-red text-white text-[11px] font-bold flex items-center justify-center">
                  {user.fullName.charAt(0)}
                </div>
                <span className="text-xs font-semibold hidden sm:inline-block truncate max-w-[110px]">
                  {user.fullName.split(' ')[0]}
                </span>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-text-secondary hover:text-white bg-card-elevated border border-card-border transition-all"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-brand-red hover:bg-brand-accent shadow-glow transition-all"
              >
                Sign Up
              </Link>
            </div>
          )}

          <Link
            href="/trips/trip-europe-2026"
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-brand-red to-brand-accent hover:opacity-95 shadow-glow transition-all duration-300 active:scale-95"
          >
            <span>Live Simulator</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </header>
  );
};

