import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ShieldAlert,
  Smartphone,
  Star,
  Trash2,
} from 'lucide-react';
import {
  getAppCategoryProfiles,
  getAppPermissions,
  getDeveloperChecklist,
  getReviewChecklist,
  getSafeRemovalSteps,
} from '../data/safetyContent';
import type { TranslationCopy } from '../data/translations';
import type { Language, QuizProgress } from '../types/cybersafe';
import { CyberPanel } from './CyberPanel';
import { RiskIndicator } from './RiskIndicator';
import { SafeIllustration } from './SafeIllustration';
import { SafetyQuiz } from './SafetyQuiz';

type GuidePart = 'guide' | 'quiz';

interface AppSafetyGuideProps {
  language: Language;
  copy: TranslationCopy;
  quizProgress: QuizProgress;
  onUpdateQuizProgress: (next: QuizProgress) => void;
  onResetQuizProgress: () => void;
}

export function AppSafetyGuide({
  language,
  copy,
  quizProgress,
  onUpdateQuizProgress,
  onResetQuizProgress,
}: AppSafetyGuideProps) {
  const [activePart, setActivePart] = useState<GuidePart>('guide');
  const appCategories = getAppCategoryProfiles(language);
  const appPermissions = getAppPermissions(language);
  const developerChecklist = getDeveloperChecklist(language);
  const reviewChecklist = getReviewChecklist(language);
  const safeRemovalSteps = getSafeRemovalSteps(language);

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(appCategories[0].id);
  const [selectedPermissionId, setSelectedPermissionId] = useState<string>(appPermissions[0].id);

  const selectedCategory =
    appCategories.find((c) => c.id === selectedCategoryId) ?? appCategories[0];

  const selectedPermission =
    appPermissions.find((p) => p.id === selectedPermissionId) ?? appPermissions[0];

  const partTabs: Array<{ id: GuidePart; label: string; Icon: typeof BookOpen }> = [
    { id: 'guide', label: copy.appGuide.tabGuide, Icon: BookOpen },
    { id: 'quiz', label: copy.appGuide.tabQuiz, Icon: ClipboardCheck },
  ];

  const guideAnchors: Array<{ id: string; num: string; label: string; Icon: typeof ShieldAlert }> = [
    { id: 'guide-permissions', num: '01', label: copy.appGuide.tabPermissions, Icon: ShieldAlert },
    { id: 'guide-developers', num: '02', label: copy.appGuide.tabDevelopers, Icon: BadgeCheck },
    { id: 'guide-reviews', num: '03', label: copy.appGuide.tabReviews, Icon: Star },
    { id: 'guide-removal', num: '04', label: copy.appGuide.tabRemoval, Icon: Trash2 },
  ];

  const jumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openQuizPart = () => {
    setActivePart('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-8 sm:space-y-10">
      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        <CyberPanel
          className="lg:col-span-7"
          tag="Mobile App Safety"
          coord="Guide + Quiz"
          innerClassName="p-4 sm:p-8 flex flex-col justify-between space-y-5 sm:space-y-6"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wide text-cyan-700 dark:text-[#00F0FF]">
              <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.appGuide.kicker}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white break-words">
              {copy.appGuide.heading}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {copy.appGuide.intro}
            </p>
          </div>

          {/* 2-Part Switcher: Complete Safety Guide vs Safety Quiz */}
          <div className="space-y-3 pt-2">
            <div
              role="tablist"
              aria-label="App safety and quiz sections"
              className="flex flex-wrap gap-2.5"
            >
              {partTabs.map((tab) => {
                const Icon = tab.Icon;
                const isSelected = activePart === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePart(tab.id)}
                    className={`cyber-clip-sm inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-display font-bold tracking-wide whitespace-normal sm:whitespace-nowrap text-left max-w-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
                      isSelected
                        ? 'bg-[#FCEE0A] text-[#0A0A12]'
                        : 'border border-slate-300 dark:border-[#00F0FF]/40 bg-slate-50 dark:bg-[#0A0A12] text-slate-700 dark:text-slate-200 hover:border-cyan-600 dark:hover:border-[#00F0FF]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {activePart === 'guide' && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {guideAnchors.map((sec) => {
                  const Icon = sec.Icon;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => jumpToSection(sec.id)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono border border-slate-200 dark:border-[#00F0FF]/25 bg-slate-50/80 dark:bg-[#0A0A12]/70 text-slate-600 dark:text-slate-300 hover:border-cyan-600 dark:hover:border-[#00F0FF] hover:text-cyan-800 dark:hover:text-[#00F0FF] transition-colors"
                    >
                      <Icon className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>
                        {sec.num}. {sec.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </CyberPanel>

        <CyberPanel
          className="lg:col-span-5 min-h-[200px] sm:min-h-[240px]"
          tag="App Permissions"
          coord="Overview"
          innerClassName="p-0 flex flex-col"
        >
          <div className="flex-1 bg-[#0A0A12] overflow-hidden min-h-[200px] sm:min-h-[240px]">
            <SafeIllustration
              src="/src/assets/images/guide_app_permissions_1795614750196.jpg"
              alt="Mobile phone showing app security layers and permission verification"
              fallbackTitle="Mobile App Safety & Permission Guide"
              className="w-full h-full object-cover"
            />
          </div>
        </CyberPanel>
      </div>

      {/* Part 1: All 4 App Safety Guides in One Engaging Read */}
      {activePart === 'guide' && (
        <div className="space-y-6 sm:space-y-8">
          {/* Section 01: Interactive Permission X-Ray */}
          <div id="guide-permissions" className="scroll-mt-28">
            <CyberPanel
              tag="01 · Permission X-Ray"
              coord={selectedCategory.name}
            >
              <div className="space-y-5">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
                  <div>
                    <h2 className="text-lg sm:text-2xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
                      {copy.appGuide.permTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                      {copy.appGuide.permSub}
                    </p>
                  </div>

                  {/* Category Selector */}
                  <div className="flex flex-wrap gap-1.5">
                    {appCategories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategoryId(cat.id)}
                        className={`cyber-clip-sm px-3 py-1.5 text-xs font-mono tracking-wide border transition-colors ${
                          selectedCategoryId === cat.id
                            ? 'border-cyan-600 bg-cyan-50 text-cyan-900 dark:border-[#FCEE0A] dark:bg-[#FCEE0A]/15 dark:text-[#FCEE0A] font-bold'
                            : 'border-slate-300 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] text-slate-700 dark:text-slate-300 hover:border-cyan-500'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Compact Category + Permission Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
                  <div className="lg:col-span-5 min-w-0 cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/35 bg-slate-50 dark:bg-[#0A0A12]/80 p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-display font-bold text-slate-900 dark:text-white">
                        {selectedCategory.name}
                      </h3>
                      <span className="text-[11px] font-mono text-cyan-700 dark:text-[#00F0FF] truncate">
                        {selectedCategory.example}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selectedCategory.guidance}
                    </p>

                    <div className="pt-2 border-t border-slate-200 dark:border-[#00F0FF]/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-xs">
                      <div>
                        <div className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                          {copy.appGuide.reasonablePerms}
                        </div>
                        {selectedCategory.expectedPermissions.length === 0 ? (
                          <p className="text-slate-600 dark:text-slate-400">
                            {copy.appGuide.noneNeeded}
                          </p>
                        ) : (
                          <div className="flex flex-wrap gap-x-3 gap-y-1">
                            {selectedCategory.expectedPermissions.map((pid) => {
                              const perm = appPermissions.find((p) => p.id === pid);
                              return (
                                <span
                                  key={pid}
                                  className="inline-flex items-center gap-1 font-medium text-emerald-800 dark:text-emerald-400"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>{perm?.name ?? pid}</span>
                                </span>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div>
                        <div className="text-[11px] font-mono uppercase text-rose-700 dark:text-[#FF003C] mb-1">
                          {copy.appGuide.redFlagPerms}
                        </div>
                        <div className="flex flex-wrap gap-x-3 gap-y-1">
                          {selectedCategory.dangerousPermissions.map((pid) => {
                            const perm = appPermissions.find((p) => p.id === pid);
                            return (
                              <span
                                key={pid}
                                className="inline-flex items-center gap-1 font-medium text-rose-700 dark:text-[#FF003C]"
                              >
                                <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>{perm?.name ?? pid}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Permission Selector + Insight Card */}
                  <div className="lg:col-span-7 min-w-0 space-y-3">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-[#00F0FF]">
                      {copy.appGuide.selectPermHint}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {appPermissions.map((perm) => {
                        const isSelected = perm.id === selectedPermissionId;
                        const isRedFlagForCat = selectedCategory.dangerousPermissions.includes(
                          perm.id
                        );
                        return (
                          <button
                            key={perm.id}
                            type="button"
                            onClick={() => setSelectedPermissionId(perm.id)}
                            className={`cyber-clip-sm text-left border p-2.5 transition-colors min-w-0 flex flex-col justify-between gap-1.5 ${
                              isSelected
                                ? 'border-cyan-600 bg-cyan-50/70 dark:border-[#FCEE0A] dark:bg-[#FCEE0A]/10'
                                : 'border-slate-200 dark:border-[#00F0FF]/25 bg-slate-50/50 dark:bg-[#0A0A12]/70 hover:border-cyan-500'
                            }`}
                          >
                            <span className="text-xs font-display font-bold text-slate-900 dark:text-white leading-snug break-words">
                              {perm.name}
                            </span>
                            <div className="flex items-center justify-between gap-1">
                              <RiskIndicator level={perm.riskLevel} compact labels={copy.risk} />
                              {isRedFlagForCat && (
                                <AlertTriangle
                                  className="w-3.5 h-3.5 text-rose-600 dark:text-[#FF003C] shrink-0"
                                  aria-label={copy.appGuide.flaggedForPrefix}
                                />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Selected Permission Detail */}
                    <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/35 bg-slate-50 dark:bg-[#0A0A12]/90 p-3.5 sm:p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm sm:text-base font-display font-bold uppercase text-slate-900 dark:text-white">
                          {selectedPermission.name}
                        </h4>
                        <RiskIndicator
                          level={selectedPermission.riskLevel}
                          compact
                          labels={copy.risk}
                        />
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {selectedPermission.summary}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs leading-relaxed">
                        <div className="border border-slate-200 dark:border-[#00F0FF]/25 bg-white dark:bg-[#0E111E] p-2.5">
                          <span className="font-mono uppercase text-cyan-700 dark:text-[#00F0FF] block mb-0.5">
                            {copy.appGuide.legitUse}
                          </span>
                          <span className="text-slate-600 dark:text-slate-300">
                            {selectedPermission.legitimateUse}
                          </span>
                        </div>
                        <div className="border border-slate-200 dark:border-[#FF003C]/35 bg-white dark:bg-[#0E111E] p-2.5">
                          <span className="font-mono uppercase text-rose-700 dark:text-[#FF003C] block mb-0.5">
                            {copy.appGuide.warningSign}
                          </span>
                          <span className="text-slate-600 dark:text-slate-300">
                            {selectedPermission.redFlag}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CyberPanel>
          </div>

          {/* Sections 02 & 03 Side-by-Side: Verify Publishers + Audit Reviews */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div id="guide-developers" className="scroll-mt-28">
              <CyberPanel tag="02 · Publisher Check" coord="4 Clues" className="h-full">
                <div className="space-y-4">
                  <div>
                    <h2 className="text-lg sm:text-xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
                      {copy.appGuide.devTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                      {copy.appGuide.devSub}
                    </p>
                  </div>

                  <div className="divide-y divide-slate-200 dark:divide-[#00F0FF]/15">
                    {developerChecklist.map((item, idx) => (
                      <div key={item.title} className="py-3 first:pt-1 last:pb-0 flex gap-3 items-start">
                        <span className="text-xs font-mono tabular-nums font-bold text-cyan-700 dark:text-[#FCEE0A] pt-0.5 shrink-0">
                          0{idx + 1}
                        </span>
                        <div className="space-y-0.5 min-w-0">
                          <h3 className="text-sm font-display font-bold text-slate-900 dark:text-white">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CyberPanel>
            </div>

            <div id="guide-reviews" className="scroll-mt-28">
              <CyberPanel tag="03 · Review Radar" coord="4 Signals" className="h-full">
                <div className="space-y-4">
                  <div>
                    <h2 className="text-lg sm:text-xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
                      {copy.appGuide.revTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                      {copy.appGuide.revSub}
                    </p>
                  </div>

                  <div className="divide-y divide-slate-200 dark:divide-[#00F0FF]/15">
                    {reviewChecklist.map((item, idx) => (
                      <div key={item.title} className="py-3 first:pt-1 last:pb-0 flex gap-3 items-start">
                        <span className="text-xs font-mono tabular-nums font-bold text-cyan-700 dark:text-[#FCEE0A] pt-0.5 shrink-0">
                          0{idx + 1}
                        </span>
                        <div className="space-y-0.5 min-w-0">
                          <h3 className="text-sm font-display font-bold text-slate-900 dark:text-white">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CyberPanel>
            </div>
          </div>

          {/* Section 04: 4-Step Safe Removal Strip */}
          <div id="guide-removal" className="scroll-mt-28">
            <CyberPanel
              variant="danger"
              tag="04 · Kill Switch"
              coord="4 Steps"
            >
              <div className="space-y-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
                    {copy.appGuide.remTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                    {copy.appGuide.remSub}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {safeRemovalSteps.map((item) => (
                    <div
                      key={item.step}
                      className="cyber-clip-sm border border-slate-200 dark:border-[#FF003C]/35 bg-slate-50/70 dark:bg-[#0A0A12]/80 p-3.5 space-y-1.5"
                    >
                      <h3 className="text-sm font-display font-bold text-slate-900 dark:text-[#FCEE0A]">
                        {item.step}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CyberPanel>
          </div>

          {/* Next Step CTA: Switch to Part 2 (Safety Quiz) */}
          <div className="cyber-clip-sm border border-cyan-500/40 dark:border-[#FCEE0A]/45 bg-cyan-50/70 dark:bg-[#0A0A12]/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white">
                {copy.quiz.heading}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
                {copy.quiz.intro}
              </p>
            </div>
            <button
              type="button"
              onClick={openQuizPart}
              className="cyber-clip-sm shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FCEE0A] text-[#0A0A12] font-display font-bold text-xs sm:text-sm tracking-wide hover:bg-yellow-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.appGuide.tabQuiz}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Part 2: Embedded Safety Readiness Quiz */}
      {activePart === 'quiz' && (
        <SafetyQuiz
          embedded
          language={language}
          copy={copy}
          progress={quizProgress}
          onUpdateProgress={onUpdateQuizProgress}
          onResetProgress={onResetQuizProgress}
        />
      )}
    </div>
  );
}
