'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  Lock,
  Mail,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login, quickDemoLogin } = useAuth();

  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!usernameOrEmail.trim()) {
      setError('Please enter your username or email address.');
      return;
    }

    if (!password) {
      setError('Please enter your account password.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await login(usernameOrEmail, password);
      if (res.success) {
        router.push('/dashboard');
      } else {
        setError(res.error || 'Authentication failed. Please check credentials.');
      }
    } catch {
      setError('Connection error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    quickDemoLogin();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-10 px-4">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-96 bg-hero-glow pointer-events-none" />

      <div className="relative w-full max-w-md rounded-3xl glass-panel-elevated border border-card-border p-8 sm:p-10 shadow-2xl overflow-hidden">
        {/* Glow Header Flare */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-32 bg-brand-red/25 rounded-full blur-2xl pointer-events-none" />

        {/* Brand Icon & Heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-red text-white font-black text-2xl shadow-glow mb-4">
            TG
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Welcome Back
          </h1>
          <p className="text-xs text-text-secondary mt-1.5">
            Log in to your TravelGuard AI resilience command center.
          </p>
        </div>

        {/* Error Callout Banner */}
        {error && (
          <div className="mb-6 p-3 rounded-xl bg-brand-red/15 border border-brand-accent/40 text-xs font-semibold text-red-200 flex items-center gap-2 animate-fadeIn">
            <AlertCircle size={15} className="text-brand-accent shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* 1-Click Quick Demo Login Pill for Hackathon Judges */}
        <button
          type="button"
          onClick={handleDemoLogin}
          className="w-full mb-6 py-2.5 px-4 rounded-xl bg-brand-red/10 border border-brand-red/40 hover:bg-brand-red/20 text-xs font-bold text-brand-accent transition-all flex items-center justify-center gap-2 group"
        >
          <Zap size={14} className="fill-brand-accent group-hover:scale-110 transition-transform" />
          <span>Quick 1-Click Demo Login (Judge Mode)</span>
        </button>

        <div className="relative my-5 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-card-border/60" />
          </div>
          <span className="relative px-3 bg-card-elevated text-[11px] uppercase tracking-wider text-text-muted font-mono">
            Or continue with credentials
          </span>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username or Email Input */}
          <div>
            <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">
              Username or Email
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                <User size={15} />
              </div>
              <input
                type="text"
                value={usernameOrEmail}
                onChange={e => setUsernameOrEmail(e.target.value)}
                placeholder="rushi_traveler or rushi@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-card border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none transition-all"
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider">
                Password
              </label>
              <span className="text-[11px] text-brand-accent hover:underline cursor-pointer">
                Forgot password?
              </span>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                <Lock size={15} />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-card border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none transition-all font-mono"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-text-muted hover:text-white"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 text-xs text-text-secondary cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={e => setRememberMe(e.target.checked)}
                className="rounded border-card-border bg-card-elevated text-brand-red focus:ring-brand-accent"
              />
              <span>Remember session on this device</span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-4 py-3.5 px-4 rounded-xl text-xs font-extrabold uppercase tracking-wider text-white bg-gradient-to-r from-brand-red to-brand-accent hover:opacity-95 shadow-glow transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <span>Sign In to Engine</span>
                <ArrowRight size={14} />
              </>
            )}
          </button>
        </form>

        {/* Footer Navigation Link to Signup */}
        <div className="mt-8 pt-6 border-t border-card-border/60 text-center text-xs text-text-secondary">
          <span>Don't have a TravelGuard profile? </span>
          <Link
            href="/signup"
            className="font-bold text-brand-accent hover:underline inline-flex items-center gap-1"
          >
            <span>Create Account with Personal Details</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </div>
  );
}
