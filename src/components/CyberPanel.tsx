import type { ReactNode } from 'react';

interface CyberPanelProps {
  children: ReactNode;
  variant?: 'cyan' | 'danger' | 'yellow' | 'success';
  coord?: string;
  tag?: string;
  className?: string;
  innerClassName?: string;
}

export function CyberPanel({
  children,
  variant = 'cyan',
  coord,
  tag,
  className = '',
  innerClassName = 'p-4 sm:p-6 lg:p-8',
}: CyberPanelProps) {
  const borderBg =
    variant === 'danger'
      ? 'bg-red-500/60 dark:bg-[#FF003C]/70'
      : variant === 'yellow'
      ? 'bg-amber-500/70 dark:bg-[#FCEE0A]/80'
      : variant === 'success'
      ? 'bg-emerald-500/60 dark:bg-emerald-400/65'
      : 'bg-cyan-600/45 dark:bg-[#00F0FF]/55';

  const bracketColor =
    variant === 'danger'
      ? 'border-red-600 dark:border-[#FF003C]'
      : variant === 'yellow'
      ? 'border-amber-600 dark:border-[#FCEE0A]'
      : variant === 'success'
      ? 'border-emerald-600 dark:border-emerald-400'
      : 'border-cyan-600 dark:border-[#00F0FF]';

  const readoutColor =
    variant === 'danger'
      ? 'text-red-700 dark:text-[#FF003C]'
      : variant === 'yellow'
      ? 'text-amber-700 dark:text-[#FCEE0A]'
      : variant === 'success'
      ? 'text-emerald-700 dark:text-emerald-400'
      : 'text-cyan-700 dark:text-[#00F0FF]';

  return (
    <div className={`relative min-w-0 max-w-full ${className}`}>
      {/* Corner HUD Brackets (inset on narrow mobile to stay inside viewport) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 sm:-top-1 sm:-left-1 w-3 h-3 sm:w-3.5 sm:h-3.5 border-t-2 border-l-2 z-10 ${bracketColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 right-0 sm:-bottom-1 sm:-right-1 w-3 h-3 sm:w-3.5 sm:h-3.5 border-b-2 border-r-2 z-10 ${bracketColor}`}
      />

      {/* Clipped 1px Glowing Perimeter + Inner Surface */}
      <div className={`cyber-clip p-[1px] h-full min-w-0 ${borderBg}`}>
        <div
          className={`cyber-clip h-full min-w-0 bg-white/90 dark:bg-[#0E111E]/92 backdrop-blur-md ${innerClassName}`}
        >
          {(coord || tag) && (
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pb-2.5 mb-4 border-b border-slate-200/80 dark:border-[#00F0FF]/20 text-[11px] sm:text-xs font-mono tabular-nums tracking-wide">
              <span className={`${readoutColor} font-medium min-w-0 break-words`}>
                {tag ?? 'CyberSafe'}
              </span>
              {coord && (
                <span className="text-slate-500 dark:text-slate-400 min-w-0 break-words">
                  {coord}
                </span>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
