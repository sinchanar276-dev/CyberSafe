import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Circle,
  Copy,
  ExternalLink,
  Phone,
  PhoneCall,
  ShieldAlert,
} from 'lucide-react';
import { getEmergencyHelplines } from '../data/safetyContent';
import type { TranslationCopy } from '../data/translations';
import type { Language } from '../types/cybersafe';
import { CyberPanel } from './CyberPanel';

interface EmergencySectionProps {
  language: Language;
  copy: TranslationCopy;
  standalone?: boolean;
}

export function EmergencySection({
  language,
  copy,
  standalone = false,
}: EmergencySectionProps) {
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const helplines = getEmergencyHelplines(language);

  const quickNumbers = helplines.flatMap((item) =>
    (item.phoneNumbers ?? []).map((phone) => ({
      ...phone,
      region: item.region,
    }))
  );

  const toggleStep = (index: number) => {
    setCompletedSteps((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const handleCopyNumber = async (displayNumber: string) => {
    try {
      await navigator.clipboard.writeText(displayNumber);
      setCopiedNumber(displayNumber);
      setTimeout(() => {
        setCopiedNumber((prev) => (prev === displayNumber ? null : prev));
      }, 2000);
    } catch {
      // ignore clipboard permission issues gracefully
    }
  };

  const steps = [
    { title: copy.emergency.step1Title, desc: copy.emergency.step1Desc },
    { title: copy.emergency.step2Title, desc: copy.emergency.step2Desc },
    { title: copy.emergency.step3Title, desc: copy.emergency.step3Desc },
  ];

  return (
    <section
      aria-labelledby="emergency-heading"
      className={standalone ? 'max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10' : ''}
    >
      <CyberPanel
        variant="danger"
        tag="Emergency Response"
        coord="Priority Action"
        innerClassName="p-0"
      >
        {/* Yellow-black hazard warning stripe */}
        <div className="h-2 w-full cyber-hazard-stripe" aria-hidden="true" />

        <div className="p-4 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 border-b border-slate-200 dark:border-[#FF003C]/30">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wide text-red-700 dark:text-[#FF003C]">
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.emergency.badge}</span>
              </div>
              <h2
                id="emergency-heading"
                className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-slate-900 dark:text-white text-balance break-words"
              >
                {copy.emergency.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {copy.emergency.subheading}
              </p>
            </div>

            <div className="cyber-clip-sm border border-amber-400/60 dark:border-[#FCEE0A]/60 bg-amber-50 dark:bg-[#FCEE0A]/10 px-4 sm:px-5 py-3.5 sm:py-4 shrink-0 w-full lg:w-auto lg:max-w-xs">
              <p className="text-xs font-mono tracking-wide text-amber-800 dark:text-[#FCEE0A]">
                {copy.emergency.goldenTitle}
              </p>
              <p className="text-base font-display font-bold text-slate-900 dark:text-white mt-1">
                {copy.emergency.goldenHeadline}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                {copy.emergency.goldenSub}
              </p>
            </div>
          </div>

          {/* Direct Access Official Security Numbers */}
          <div className="cyber-clip-sm border border-rose-500/45 dark:border-[#FF003C]/55 bg-rose-50/70 dark:bg-[#170D16] p-4 sm:p-5 space-y-3.5">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-display font-bold tracking-wide text-rose-800 dark:text-[#FCEE0A]">
                <Phone className="w-4 h-4 text-rose-700 dark:text-[#FF003C] shrink-0" aria-hidden="true" />
                <span>{copy.emergency.quickDialHeading}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {copy.emergency.quickDialSub}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {quickNumbers.map((item) => {
                const isCopied = copiedNumber === item.displayNumber;
                return (
                  <div
                    key={`${item.telHref}-${item.label}`}
                    className="cyber-clip-sm border border-rose-300/70 dark:border-[#FF003C]/40 bg-white dark:bg-[#0A0A12] p-3 flex flex-col justify-between gap-2.5"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                        {item.label}
                      </div>
                      <div className="text-base sm:text-lg font-display font-extrabold font-mono tabular-nums text-slate-900 dark:text-white mt-0.5">
                        {item.displayNumber}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <a
                        href={item.telHref}
                        className="cyber-cta-clip flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 bg-[#FCEE0A] hover:bg-[#ffe938] text-[#0A0A12] font-display font-bold text-xs tracking-wide transition-transform active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                      >
                        <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{copy.emergency.callNowBtn}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          void handleCopyNumber(item.displayNumber);
                        }}
                        aria-label={`${copy.emergency.copyNumberBtn} ${item.displayNumber}`}
                        className="cyber-clip-sm inline-flex items-center justify-center gap-1 px-2 py-1.5 border border-slate-300 dark:border-[#00F0FF]/40 bg-slate-50 dark:bg-[#0E111E] text-slate-700 dark:text-[#00F0FF] hover:border-cyan-600 dark:hover:border-[#FCEE0A] text-[11px] font-mono shrink-0"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span className="sr-only sm:not-sr-only">
                          {isCopied ? copy.emergency.copiedNumberBtn : copy.emergency.copyNumberBtn}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3-Step Interactive Checklist */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {steps.map((step, idx) => {
              const checked = Boolean(completedSteps[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleStep(idx)}
                  aria-pressed={checked}
                  className={`cyber-clip-sm text-left border p-5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
                    checked
                      ? 'border-emerald-500 bg-emerald-50/70 dark:border-emerald-400 dark:bg-emerald-500/12'
                      : 'border-slate-200 dark:border-[#FF003C]/35 bg-slate-50/70 dark:bg-[#131626] hover:border-red-500 dark:hover:border-[#FCEE0A]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-display font-bold tracking-wide text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                    {checked ? (
                      <CheckCircle2
                        className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                    {step.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Helplines Directory with Direct Links & Dial Actions */}
          <div className="pt-6 border-t border-slate-200 dark:border-[#FF003C]/25">
            <div className="flex items-center gap-2 text-xs font-display font-bold tracking-wide text-slate-900 dark:text-[#FCEE0A] mb-4">
              <PhoneCall className="w-4 h-4 text-cyan-700 dark:text-[#00F0FF]" aria-hidden="true" />
              <span>{copy.emergency.helplineLabel}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {helplines.map((item) => (
                <div
                  key={item.region}
                  className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0B0D18] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-mono tracking-wide text-cyan-700 dark:text-[#00F0FF]">
                      {item.region}
                    </div>
                    <h4 className="text-sm font-display font-bold text-slate-900 dark:text-white">
                      {item.service}
                    </h4>
                    <div className="text-sm font-mono font-bold text-slate-900 dark:text-[#FCEE0A] tabular-nums">
                      {item.contact}
                    </div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {item.portal}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                      {item.note}
                    </p>
                  </div>

                  {(item.phoneNumbers?.length || item.portalUrl) && (
                    <div className="pt-2 border-t border-slate-200 dark:border-[#00F0FF]/20 flex flex-wrap gap-2">
                      {item.phoneNumbers?.map((phone) => (
                        <a
                          key={phone.telHref}
                          href={phone.telHref}
                          className="cyber-clip-sm inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-emerald-500/60 dark:border-emerald-400/60 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 text-xs font-mono font-semibold"
                        >
                          <Phone className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{phone.displayNumber}</span>
                        </a>
                      ))}
                      {item.portalUrl && (
                        <a
                          href={item.portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cyber-clip-sm inline-flex items-center gap-1 px-2.5 py-1.5 border border-cyan-600/50 dark:border-[#00F0FF]/45 bg-white dark:bg-[#0A0A12] text-cyan-800 dark:text-[#00F0FF] hover:border-cyan-700 dark:hover:border-[#FCEE0A] text-xs font-mono"
                        >
                          <span>{copy.emergency.openPortalBtn}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CyberPanel>
    </section>
  );
}
