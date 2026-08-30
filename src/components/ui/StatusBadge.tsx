import React from 'react';
import { ItemStatus } from '@/types';
import { ShieldCheck, AlertTriangle, AlertOctagon, RefreshCw, CheckCircle2 } from 'lucide-react';

interface StatusBadgeProps {
  status: ItemStatus;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  pulse?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  showIcon = true,
  pulse = false,
}) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-xs font-semibold gap-1.5',
    lg: 'px-3 py-1.5 text-sm font-semibold gap-2',
  };

  const iconSize = size === 'sm' ? 12 : size === 'md' ? 14 : 16;

  switch (status) {
    case 'SAFE':
    case 'CONFIRMED':
      return (
        <span
          className={`inline-flex items-center rounded-full bg-status-success/15 border border-status-success/40 text-status-success ${sizeClasses[size]}`}
        >
          {showIcon && <CheckCircle2 size={iconSize} className="text-status-success" />}
          <span>ON TIME</span>
        </span>
      );

    case 'AT_RISK':
      return (
        <span
          className={`inline-flex items-center rounded-full bg-status-warning/15 border border-status-warning/40 text-status-warning ${sizeClasses[size]} ${pulse ? 'animate-pulse' : ''}`}
        >
          {showIcon && <AlertTriangle size={iconSize} className="text-status-warning" />}
          <span>AT RISK</span>
        </span>
      );

    case 'DISRUPTED':
    case 'CANCELLED':
      return (
        <span
          className={`inline-flex items-center rounded-full bg-status-danger/20 border border-status-danger/50 text-brand-accent ${sizeClasses[size]} ${pulse ? 'animate-pulse' : ''}`}
        >
          {showIcon && <AlertOctagon size={iconSize} className="text-brand-accent animate-bounce" />}
          <span>DISRUPTED</span>
        </span>
      );

    case 'ALTERNATIVE':
      return (
        <span
          className={`inline-flex items-center rounded-full bg-status-blue/20 border border-status-blue/50 text-blue-400 ${sizeClasses[size]}`}
        >
          {showIcon && <RefreshCw size={iconSize} className="text-blue-400" />}
          <span>RECOVERED</span>
        </span>
      );

    default:
      return (
        <span
          className={`inline-flex items-center rounded-full bg-card-border/60 text-text-secondary border border-card-border ${sizeClasses[size]}`}
        >
          {status}
        </span>
      );
  }
};
