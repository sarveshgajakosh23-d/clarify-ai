
import React from 'react';
import { RiskLevel, AlertLevel } from '../types';

interface RiskBadgeProps {
  level?: RiskLevel;
  alert?: AlertLevel;
  score?: number;
  size?: 'sm' | 'md' | 'lg';
}

const RiskBadge: React.FC<RiskBadgeProps> = ({ level, alert, score, size = 'md' }) => {
  const getColors = () => {
    switch (level) {
      case RiskLevel.HIGH:
        return 'bg-red-100 text-red-700 border-red-200';
      case RiskLevel.MEDIUM:
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case RiskLevel.LOW:
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-500 border-slate-200';
    }
  };

  const getSize = () => {
    switch (size) {
      case 'sm': return 'text-xs px-2 py-0.5';
      case 'lg': return 'text-lg px-4 py-2 font-bold';
      default: return 'text-sm px-3 py-1 font-medium';
    }
  };

  if (!level) return <span className={`inline-flex rounded-full border ${getSize()} bg-slate-100 text-slate-400`}>N/A</span>;

  return (
    <div className="flex items-center gap-2">
      <span className={`inline-flex items-center rounded-full border ${getColors()} ${getSize()} transition-all shadow-sm`}>
        {level}
        {score !== undefined && <span className="ml-2 font-bold opacity-80">{score}%</span>}
      </span>
      {alert === AlertLevel.CRITICAL && (
        <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-red-400 opacity-75"></span>
      )}
    </div>
  );
};

export default RiskBadge;
