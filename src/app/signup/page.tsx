'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  User,
  Mail,
  Phone,
  Globe,
  FileText,
  Lock,
  HeartHandshake,
  Award,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  Eye,
  EyeOff,
  CheckCircle2,
} from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();

  // Personal Details state
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [nationality, setNationality] = useState('India');
  const [passportNumber, setPassportNumber] = useState('');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [frequentFlyerProgram, setFrequentFlyerProgram] = useState('Star Alliance / Air India');
  const [frequentFlyerNumber, setFrequentFlyerNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !username.trim() || !email.trim() || !phone.trim()) {
      setError('Please fill in all primary personal contact details.');
      return;
    }

    if (!emergencyName.trim() || !emergencyPhone.trim()) {
      setError('Emergency contact name and phone are required for travel recovery safety.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please verify your password entry.');
      return;
    }

    if (!agreeTerms) {
      setError('Please accept the TravelGuard Resilience Service Agreement.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await signup({
        fullName,
        username,
        email,
        phone,
        nationality,
        passportNumber,
        emergencyContactName: emergencyName,
        emergencyContactPhone: emergencyPhone,
        frequentFlyerProgram,
        frequentFlyerNumber,
        password,
      });

      if (res.success) {
        router.push('/dashboard');
      } else {
        setError(res.error || 'Failed to create profile. Please check entered information.');
      }
    } catch {
      setError('Connection error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl h-96 bg-hero-glow pointer-events-none" />

      <div className="relative w-full max-w-2xl rounded-3xl glass-panel-elevated border border-card-border p-6 sm:p-10 shadow-2xl overflow-hidden">
        {/* Glow Header Flare */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-brand-red/20 rounded-full blur-3xl pointer-events-none" />

        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-red/15 border border-brand-accent/40 text-brand-accent text-xs font-bold tracking-wide uppercase mb-3">
            <ShieldCheck size={14} />
            <span>Traveler Resilience Profile Registration</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Create Your Traveler Account
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary mt-1.5 max-w-lg mx-auto">
            Provide your personal identity, travel documents, and emergency details to enable autonomous recovery & refund protection.
          </p>
        </div>

        {/* Error Callout Banner */}
        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-brand-red/15 border border-brand-accent/40 text-xs font-semibold text-red-200 flex items-center gap-2 animate-fadeIn">
            <AlertCircle size={16} className="text-brand-accent shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* SECTION 1: Personal & Contact Details */}
          <div className="p-5 rounded-2xl bg-card/60 border border-card-border/70 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
              <User size={15} className="text-brand-accent" />
              <span>1. Personal & Contact Details</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs text-text-secondary mb-1">Full Legal Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="e.g. Rushi Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-text-secondary mb-1">Preferred Username *</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="e.g. rushi_traveler"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs text-text-secondary mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="rushi@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-text-secondary mb-1">Mobile / Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none font-mono"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: Travel Documents & Loyalty */}
          <div className="p-5 rounded-2xl bg-card/60 border border-card-border/70 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
              <FileText size={15} className="text-status-blue" />
              <span>2. Travel Identification & Airline Loyalty</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs text-text-secondary mb-1">Nationality / Country</label>
                <input
                  type="text"
                  value={nationality}
                  onChange={e => setNationality(e.target.value)}
                  placeholder="e.g. India, United States, UK"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-text-secondary mb-1">Passport / Travel ID Number</label>
                <input
                  type="text"
                  value={passportNumber}
                  onChange={e => setPassportNumber(e.target.value)}
                  placeholder="e.g. Z8942109"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none font-mono uppercase"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs text-text-secondary mb-1">Frequent Flyer Program</label>
                <select
                  value={frequentFlyerProgram}
                  onChange={e => setFrequentFlyerProgram(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs focus:border-brand-accent outline-none"
                >
                  <option value="Star Alliance / Air India">Star Alliance / Air India</option>
                  <option value="SkyTeam / Air France-KLM">SkyTeam / Flying Blue (Air France)</option>
                  <option value="OneWorld / British Airways">OneWorld / British Airways</option>
                  <option value="Emirates Skywards">Emirates Skywards</option>
                  <option value="Singapore Airlines KrisFlyer">Singapore Airlines KrisFlyer</option>
                  <option value="Other Airline Alliance">Other Airline Alliance</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-text-secondary mb-1">Membership / Account Number</label>
                <input
                  type="text"
                  value={frequentFlyerNumber}
                  onChange={e => setFrequentFlyerNumber(e.target.value)}
                  placeholder="e.g. AI-GOLD-9921"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none font-mono"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: Emergency Safety Contact */}
          <div className="p-5 rounded-2xl bg-card/60 border border-card-border/70 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
              <HeartHandshake size={15} className="text-status-success" />
              <span>3. Emergency Contact Details</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs text-text-secondary mb-1">Emergency Contact Name *</label>
                <input
                  type="text"
                  required
                  value={emergencyName}
                  onChange={e => setEmergencyName(e.target.value)}
                  placeholder="e.g. Aarav Sharma (Brother)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-text-secondary mb-1">Emergency Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={emergencyPhone}
                  onChange={e => setEmergencyPhone(e.target.value)}
                  placeholder="+91 98765 11223"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none font-mono"
                />
              </div>
            </div>
          </div>

          {/* SECTION 4: Security Password & Terms */}
          <div className="p-5 rounded-2xl bg-card/60 border border-card-border/70 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
              <Lock size={15} className="text-status-warning" />
              <span>4. Security Password</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs text-text-secondary mb-1">Password * (min 6 chars)</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-white"
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs text-text-secondary mb-1">Confirm Password *</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none font-mono"
                />
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-start gap-2.5 text-xs text-text-secondary cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={e => setAgreeTerms(e.target.checked)}
                  className="rounded border-card-border bg-card-elevated text-brand-red focus:ring-brand-accent mt-0.5"
                />
                <span>
                  I authorize TravelGuard AI to monitor my multi-modal bookings and compute real-time disruption recovery plans under the Resilience Protection Protocol.
                </span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 px-6 rounded-2xl text-xs font-extrabold uppercase tracking-wider text-white bg-gradient-to-r from-brand-red to-brand-accent hover:opacity-95 shadow-glow transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Registering Traveler Profile...</span>
              </>
            ) : (
              <>
                <span>Complete Registration & Launch Engine</span>
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </form>

        {/* Footer Navigation Link to Login */}
        <div className="mt-8 pt-6 border-t border-card-border/60 text-center text-xs text-text-secondary">
          <span>Already registered with TravelGuard? </span>
          <Link
            href="/login"
            className="font-bold text-brand-accent hover:underline inline-flex items-center gap-1"
          >
            <span>Sign In with Username / Email</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </div>
  );
}
