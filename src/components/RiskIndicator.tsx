import { AlertTriangle, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { RiskLevel } from '../types/cybersafe';

interface RiskIndicatorProps {
  level: RiskLevel;
  score?: number;
  compact?: boolean;
  labels?: {
    low: string;
    medium: string;
    high: string;
  };
}

const CONFIG: Record<
  RiskLevel,
  {
    defaultLabel: string;
    containerClass: string;
    Icon: typeof ShieldCheck;
  }
> = {
  low: {
    defaultLabel: 'Low Risk',
    containerClass:
      'bg-emerald-50 text-emerald-900 border-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-400/60',
    Icon: ShieldCheck,
  },
  medium: {
    defaultLabel: 'Medium Risk',
    containerClass:
      'bg-amber-50 text-amber-900 border-amber-500 dark:bg-[#FCEE0A]/15 dark:text-[#FCEE0A] dark:border-[#FCEE0A]/70',
    Icon: AlertTriangle,
  },
  high: {
    defaultLabel: 'High Risk',
    containerClass:
      'bg-rose-50 text-rose-900 border-rose-500 dark:bg-[#FF003C]/18 dark:text-[#FF003C] dark:border-[#FF003C]/80',
    Icon: ShieldAlert,
  },
};

export function RiskIndicator({ level, score, compact = false, labels }: RiskIndicatorProps) {
  const { defaultLabel, containerClass, Icon } = CONFIG[level];
  const label = labels?.[level] ?? defaultLabel;

  return (
    <span
      className={`cyber-clip-sm inline-flex items-center gap-1.5 sm:gap-2 border font-mono font-semibold tracking-wide max-w-full whitespace-normal sm:whitespace-nowrap shrink-0 ${
        compact ? 'px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs' : 'px-2.5 sm:px-3.5 py-1.5 text-xs'
      } ${containerClass}`}
    >
      <Icon className={compact ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'} aria-hidden="true" />
      <span>{label}</span>
      {typeof score === 'number' && (
        <span className="tabular-nums opacity-90">({score}/100)</span>
      )}
    </span>
  );
}
