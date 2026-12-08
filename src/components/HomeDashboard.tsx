import {
  ArrowRight,
  KeyRound,
  Link2,
  MessageSquareWarning,
  ShieldAlert,
  Smartphone,
  Wifi,
} from 'lucide-react';
import { getAwarenessPillars } from '../data/safetyContent';
import type { TranslationCopy } from '../data/translations';
import type { ActiveView, Language } from '../types/cybersafe';
import { CyberPanel } from './CyberPanel';
import { SafeIllustration } from './SafeIllustration';

interface HomeDashboardProps {
  onNavigate: (view: ActiveView) => void;
  language: Language;
  copy: TranslationCopy;
  quizBestScore: number | null;
}

export function HomeDashboard({
  onNavigate,
  language,
  copy,
  quizBestScore,
}: HomeDashboardProps) {
  const awarenessPillars = getAwarenessPillars(language);

  const quickModules: Array<{
    id: ActiveView;
    code: string;
    title: string;
    desc: string;
    meta: string;
    Icon: typeof Link2;
  }> = [
    {
      id: 'url-checker',
      code: '01',
      title: copy.modules.urlTitle,
      desc: copy.modules.urlDesc,
      meta: copy.modules.urlMeta,
      Icon: Link2,
    },
    {
      id: 'message-analyzer',
      code: '02',
      title: copy.modules.scamTitle,
      desc: copy.modules.scamDesc,
      meta: copy.modules.scamMeta,
      Icon: MessageSquareWarning,
    },
    {
      id: 'password-checker',
      code: '03',
      title: copy.modules.passwordTitle,
      desc: copy.modules.passwordDesc,
      meta: copy.modules.passwordMeta,
      Icon: KeyRound,
    },
    {
      id: 'wifi-safety',
      code: '04',
      title: copy.modules.wifiTitle,
      desc: copy.modules.wifiDesc,
      meta: copy.modules.wifiMeta,
      Icon: Wifi,
    },
    {
      id: 'app-safety',
      code: '05',
      title: copy.modules.appTitle,
      desc: copy.modules.appDesc,
      meta:
        quizBestScore !== null
          ? `${copy.appGuide.tabQuiz} · ${copy.modules.quizBestLabel} ${quizBestScore}/10`
          : copy.modules.appMeta,
      Icon: Smartphone,
    },
    {
      id: 'emergency',
      code: '06',
      title: copy.modules.emergencyTitle,
      desc: copy.modules.emergencyDesc,
      meta: copy.modules.emergencyMeta,
      Icon: ShieldAlert,
    },
  ];

  const navLabelByTarget: Record<ActiveView, string> = {
    home: copy.nav.home,
    'url-checker': copy.nav.urlChecker,
    'message-analyzer': copy.nav.scamAnalyzer,
    'password-checker': copy.nav.passwordChecker,
    'wifi-safety': copy.nav.wifiSafety,
    'app-safety': copy.nav.appSafety,
    emergency: copy.nav.emergencyCta,
    account: copy.nav.accountBtn,
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-10 lg:py-12 space-y-10 sm:space-y-14">
      {/* Hero Section */}
      <section
        aria-labelledby="hero-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch"
      >
        <CyberPanel
          className="lg:col-span-7"
          tag="CyberSafe"
          coord="Local Analysis"
          innerClassName="p-4 sm:p-8 lg:p-10 flex flex-col justify-between"
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-mono font-semibold tracking-wide text-cyan-700 dark:text-[#00F0FF]">
                {copy.hero.kicker}
              </p>
              <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400">
                {copy.hero.statusActive}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-2xl sm:text-3xl lg:text-[2.5rem] font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.2] text-balance break-words"
            >
              {copy.hero.title}
            </h1>

            <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {copy.hero.subtitle}
            </p>
          </div>

          <div className="pt-6 sm:pt-8 space-y-5 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('url-checker')}
                className="cyber-cta-clip inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FCEE0A] hover:bg-[#ffe938] text-[#0A0A12] font-display font-bold tracking-wide text-xs sm:text-sm transition-transform duration-150 active:translate-y-px whitespace-normal sm:whitespace-nowrap text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('message-analyzer')}
                className="cyber-clip-sm inline-flex items-center justify-center gap-2 px-5 py-3 border border-cyan-600/50 dark:border-[#00F0FF]/60 bg-slate-50 hover:bg-cyan-50 dark:bg-[#0A0A12] dark:hover:bg-[#00F0FF]/10 text-slate-900 dark:text-[#00F0FF] font-display font-semibold tracking-wide text-xs sm:text-sm transition-colors duration-150 whitespace-normal sm:whitespace-nowrap text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                <span>{copy.hero.secondaryCta}</span>
              </button>
            </div>

            <div className="h-1.5 w-full cyber-hazard-stripe opacity-75" aria-hidden="true" />

            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 space-y-1">
              <div className="font-semibold tracking-wide text-slate-800 dark:text-[#FCEE0A]">
                {copy.hero.audienceLabel}
              </div>
              <div>{copy.hero.audienceList}</div>
            </div>
          </div>
        </CyberPanel>

        <CyberPanel
          className="lg:col-span-5 min-h-[210px] sm:min-h-[280px]"
          tag="Security Shield"
          coord="Active"
          innerClassName="p-0 flex flex-col"
        >
          <div className="relative flex-1 min-h-[210px] sm:min-h-[280px] bg-[#0A0A12] overflow-hidden">
            <SafeIllustration
              src="/src/assets/images/hero_cybersafe_shield_1795614747669.jpg"
              alt="CyberSafe protective shield guarding laptop, smartphone, and digital padlock"
              fallbackTitle="CyberSafe Digital Defense Overview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0A12] via-[#0A0A12]/70 to-transparent p-5 flex items-end justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[11px] font-mono tracking-wide text-[#00F0FF]">
                  {copy.hero.telemetryTag}
                </div>
                <div className="text-sm font-display font-bold text-white">
                  {copy.hero.telemetryTitle}
                </div>
              </div>
              <span className="text-xs font-mono text-[#FCEE0A] tabular-nums shrink-0">
                {copy.hero.telemetryModules}
              </span>
            </div>
          </div>
        </CyberPanel>
      </section>

      {/* Quick Access Module Cards */}
      <section aria-labelledby="quick-access-heading" className="space-y-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono font-semibold tracking-wide text-cyan-700 dark:text-[#00F0FF]">
            {copy.dashboard.tacticalTag}
          </div>
          <h2
            id="quick-access-heading"
            className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-slate-900 dark:text-white text-balance"
          >
            {copy.dashboard.quickAccessHeading}
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            {copy.dashboard.quickAccessSub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickModules.map((mod) => {
            const Icon = mod.Icon;
            return (
              <CyberPanel
                key={mod.id}
                tag={mod.code}
                coord={mod.meta}
                innerClassName="p-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 cyber-clip-sm bg-cyan-50 dark:bg-[#00F0FF]/10 border border-cyan-500/40 dark:border-[#00F0FF]/50 flex items-center justify-center text-cyan-700 dark:text-[#00F0FF]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base font-display font-bold tracking-wide text-slate-900 dark:text-white">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(mod.id)}
                    className="cyber-cta-clip inline-flex items-center gap-2 px-4 py-2 bg-[#FCEE0A] hover:bg-[#ffe938] text-[#0A0A12] font-display font-bold text-xs tracking-wide transition-transform active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                  >
                    <span>{copy.dashboard.openTool}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </CyberPanel>
            );
          })}
        </div>
      </section>

      {/* Cybersecurity Awareness Information */}
      <section aria-labelledby="awareness-heading" className="space-y-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono font-semibold tracking-wide text-rose-700 dark:text-[#FF003C]">
            {copy.dashboard.dossierTag}
          </div>
          <h2
            id="awareness-heading"
            className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-slate-900 dark:text-white text-balance"
          >
            {copy.dashboard.awarenessHeading}
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            {copy.dashboard.awarenessSub}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {awarenessPillars.map((pillar) => (
            <CyberPanel
              key={pillar.code}
              tag={pillar.code}
              coord={pillar.subtitle}
              innerClassName="p-0 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full bg-[#0A0A12] overflow-hidden border-b border-cyan-500/30 dark:border-[#00F0FF]/30">
                  <SafeIllustration
                    src={pillar.image}
                    alt={pillar.alt}
                    fallbackTitle={pillar.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span
                          className="text-cyan-700 dark:text-[#00F0FF] font-mono font-bold"
                          aria-hidden="true"
                        >
                          &gt;
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate(pillar.target)}
                  className="inline-flex items-center gap-1.5 text-xs font-display font-bold tracking-wide text-cyan-700 dark:text-[#FCEE0A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                >
                  <span>
                    {copy.dashboard.explorePrefix} {navLabelByTarget[pillar.target]}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </CyberPanel>
          ))}
        </div>
      </section>
    </div>
  );
}
