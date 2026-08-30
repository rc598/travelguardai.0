import React from 'react';
import { Shield, Sparkles, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full border-t border-card-border/60 bg-background/90 py-10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-brand-red flex items-center justify-center text-white font-bold text-xs">
            TG
          </div>
          <div>
            <span className="text-sm font-bold text-white">TravelGuard AI</span>
            <p className="text-xs text-text-secondary">
              Intelligent Travel Disruption Recovery Engine
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs text-text-secondary">
          <div className="flex items-center gap-1.5">
            <Shield size={14} className="text-status-success" />
            <span>Deterministic DAG Solver</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles size={14} className="text-brand-accent" />
            <span>AI Multi-Plan Optimization</span>
          </div>
        </div>

        <div className="text-xs text-text-muted">
          <span>Travel Disruption Recovery Hackathon Project</span>
        </div>
      </div>
    </footer>
  );
};
