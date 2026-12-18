import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Eraser,
  Info,
  Link2,
  Lock,
  SearchCheck,
  ShieldAlert,
} from 'lucide-react';
import {
  getLocalizedUrlFinding,
  getLocalizedUrlParseError,
  getLocalizedUrlPassedChecks,
  getLocalizedUrlPrecautions,
  getUrlSamplePresets,
} from '../data/localizedRules';
import type { TranslationCopy } from '../data/translations';
import type {
  Language,
  RiskLevel,
  UrlAnalysisResult,
  UrlCheckHistoryItem,
} from '../types/cybersafe';
import { sanitizeFormInput } from '../utils/sanitize';
import { analyzeUrl } from '../utils/urlAnalyzer';
import { CyberPanel } from './CyberPanel';
import { ModelBenchmarkPanel } from './ModelBenchmarkPanel';
import { RiskIndicator } from './RiskIndicator';

interface UrlCheckerProps {
  language: Language;
  copy: TranslationCopy;
  onRecordScan?: (entry: {
    scanType: 'url';
    targetSummary: string;
    channel: string;
    riskLevel: RiskLevel;
    score: number;
    findingsCount: number;
  }) => void;
}

export function UrlChecker({ language, copy, onRecordScan }: UrlCheckerProps) {
  const [urlInput, setUrlInput] = useState('');
  const [result, setResult] = useState<UrlAnalysisResult | null>(null);
  const [history, setHistory] = useState<UrlCheckHistoryItem[]>([]);

  const samplePresets = getUrlSamplePresets(language);

  const runCheck = (targetUrl: string) => {
    const sanitized = sanitizeFormInput(targetUrl, 2000, false);
    const analysis = analyzeUrl(sanitized);
    setResult(analysis);
    if (analysis.isValidSyntax && sanitized) {
      setHistory((prev) => {
        const next: UrlCheckHistoryItem = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          url: sanitized,
          score: analysis.score,
          riskLevel: analysis.riskLevel,
          checkedAt: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        };
        return [next, ...prev.slice(0, 4)];
      });
      onRecordScan?.({
        scanType: 'url',
        targetSummary: sanitized.slice(0, 220),
        channel: 'URL',
        riskLevel: analysis.riskLevel,
        score: analysis.score,
        findingsCount: analysis.findings.length,
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCheck(urlInput);
  };

  const handleClear = () => {
    setUrlInput('');
    setResult(null);
  };

  const handleSample = (sampleUrl: string) => {
    setUrlInput(sampleUrl);
    runCheck(sampleUrl);
  };

  const localizedParseError = result
    ? getLocalizedUrlParseError(result.parseError, language)
    : undefined;
  const localizedPassedChecks = result
    ? getLocalizedUrlPassedChecks(result, language)
    : [];
  const localizedPrecautions = result
    ? getLocalizedUrlPrecautions(result, language)
    : [];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wide text-cyan-700 dark:text-[#00F0FF]">
          <Link2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.urlChecker.kicker}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white break-words">
          {copy.urlChecker.heading}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {copy.urlChecker.intro}
        </p>
      </div>

      {/* Safety Notice */}
      <div className="cyber-clip-sm border border-emerald-500/50 dark:border-emerald-400/50 bg-emerald-50/70 dark:bg-emerald-500/10 px-3 sm:px-4 py-3 flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-slate-800 dark:text-slate-100">
        <Lock className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="font-display text-xs tracking-wide mr-1.5 text-emerald-800 dark:text-emerald-300">
            {copy.urlChecker.guaranteeTitle}
          </strong>
          {copy.urlChecker.guaranteeBody}
        </p>
      </div>

      {/* Input Panel */}
      <CyberPanel tag="Check a Link" coord="Text-Only Inspection">
        <form onSubmit={handleSubmit} className="space-y-4">
          <label
            htmlFor="url-input"
            className="block text-xs font-display font-bold tracking-wide text-slate-900 dark:text-[#00F0FF]"
          >
            {copy.urlChecker.inputLabel}
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="url-input"
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder={copy.urlChecker.placeholder}
              spellCheck={false}
              autoCapitalize="none"
              autoCorrect="off"
              className="w-full min-w-0 flex-1 cyber-clip-sm border border-slate-300 dark:border-[#00F0FF]/45 bg-slate-50 dark:bg-[#0A0A12] px-3 sm:px-4 py-3 text-base sm:text-sm font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
            />
            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto sm:shrink-0">
              <button
                type="submit"
                className="cyber-cta-clip flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 bg-[#FCEE0A] hover:bg-[#ffe938] text-[#0A0A12] font-display font-bold tracking-wide text-xs sm:text-sm whitespace-normal sm:whitespace-nowrap text-center transition-transform active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                <SearchCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.urlChecker.checkBtn}</span>
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="cyber-clip-sm flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-3 border border-slate-300 dark:border-[#00F0FF]/40 bg-white dark:bg-[#0A0A12] text-slate-700 dark:text-slate-200 hover:border-cyan-600 dark:hover:border-[#00F0FF] font-mono text-xs whitespace-normal sm:whitespace-nowrap text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                <Eraser className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.urlChecker.clearBtn}</span>
              </button>
            </div>
          </div>
        </form>

        {/* Quick Test Examples */}
        <div className="pt-5 mt-5 border-t border-slate-200 dark:border-[#00F0FF]/20 flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400 mr-1">
            {copy.urlChecker.presetsLabel}
          </span>
          {samplePresets.map((sample) => (
            <button
              key={sample.url + sample.label}
              type="button"
              onClick={() => handleSample(sample.url)}
              className="cyber-clip-sm px-3 py-1.5 border border-slate-300 dark:border-[#00F0FF]/35 bg-slate-50 dark:bg-[#0A0A12] hover:border-cyan-600 dark:hover:border-[#FCEE0A] text-xs font-mono text-slate-700 dark:text-slate-200 transition-colors whitespace-normal sm:whitespace-nowrap text-left max-w-full"
            >
              {sample.label}
            </button>
          ))}
        </div>
      </CyberPanel>

      {/* Results View */}
      {result ? (
        <div className="space-y-6">
          {localizedParseError && (
            <div className="cyber-clip-sm border border-rose-500/60 dark:border-[#FF003C]/70 bg-rose-50 dark:bg-[#FF003C]/15 p-4 text-sm text-rose-900 dark:text-rose-200 flex items-start gap-3">
              <Info className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{localizedParseError}</span>
            </div>
          )}

          {/* Score & Anatomy Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <CyberPanel
              className="lg:col-span-5"
              variant={
                result.riskLevel === 'high'
                  ? 'danger'
                  : result.riskLevel === 'medium'
                  ? 'yellow'
                  : 'success'
              }
              tag="Risk Assessment"
              coord={`${result.score}/100`}
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <h2 className="text-base font-display font-bold tracking-wide text-slate-900 dark:text-white">
                    {copy.urlChecker.riskAssessment}
                  </h2>
                  <RiskIndicator level={result.riskLevel} labels={copy.risk} />
                </div>

                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-display font-extrabold font-mono tabular-nums text-slate-900 dark:text-white">
                    {result.score}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    {copy.urlChecker.riskIndexSuffix}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="h-2.5 w-full bg-slate-200 dark:bg-[#0A0A12] border border-slate-300 dark:border-[#00F0FF]/30 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        result.riskLevel === 'high'
                          ? 'bg-rose-600 dark:bg-[#FF003C]'
                          : result.riskLevel === 'medium'
                          ? 'bg-amber-500 dark:bg-[#FCEE0A]'
                          : 'bg-emerald-600 dark:bg-emerald-400'
                      }`}
                      style={{ width: `${Math.max(4, result.score)}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap justify-between gap-1 text-[10px] sm:text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    <span>{copy.urlChecker.scaleLow}</span>
                    <span>{copy.urlChecker.scaleMed}</span>
                    <span>{copy.urlChecker.scaleHigh}</span>
                  </div>
                </div>

                {result.mlAssessment && (
                  <div className="pt-4 border-t border-slate-200 dark:border-[#00F0FF]/20 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="font-semibold text-slate-900 dark:text-[#00F0FF]">
                        ML Probability: {result.mlAssessment.percent}%
                      </span>
                      <span className="tabular-nums text-slate-500 dark:text-slate-400">
                        Rule {result.ruleScore ?? result.score} · Hybrid {result.score}
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {result.mlAssessment.modelName}
                    </p>
                    {result.mlAssessment.topSignals.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {result.mlAssessment.topSignals.map((sig) => {
                          const isRisk = sig.contribution >= 0;
                          return (
                            <span
                              key={sig.feature}
                              className={`px-2 py-0.5 text-[11px] font-mono tabular-nums border ${
                                isRisk
                                  ? 'border-rose-300 dark:border-[#FF003C]/40 bg-rose-50 dark:bg-[#FF003C]/10 text-rose-800 dark:text-rose-200'
                                  : 'border-emerald-300 dark:border-emerald-400/40 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                              }`}
                            >
                              {sig.feature} ({isRisk ? '+' : ''}
                              {sig.contribution.toFixed(2)})
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-4 border-t border-slate-200 dark:border-[#00F0FF]/20 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                  <div className="font-display font-semibold text-slate-900 dark:text-[#00F0FF]">
                    {copy.urlChecker.scoringTitle}
                  </div>
                  <p>{copy.urlChecker.scoringBody}</p>
                </div>
              </div>
            </CyberPanel>

            <CyberPanel
              className="lg:col-span-7"
              tag="Link Breakdown"
              coord={result.isValidSyntax ? result.protocol : 'Invalid'}
            >
              <div className="space-y-4">
                <h2 className="text-base font-display font-bold tracking-wide text-slate-900 dark:text-white">
                  {copy.urlChecker.breakdownTitle}
                </h2>

                {result.isValidSyntax ? (
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3.5">
                      <dt className="text-[11px] font-mono uppercase text-slate-500 dark:text-[#00F0FF]">
                        {copy.urlChecker.hostnameLabel}
                      </dt>
                      <dd className="font-mono text-slate-900 dark:text-white break-all mt-1">
                        {result.hostname}
                      </dd>
                    </div>
                    <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3.5">
                      <dt className="text-[11px] font-mono uppercase text-slate-500 dark:text-[#00F0FF]">
                        {copy.urlChecker.protocolLabel}
                      </dt>
                      <dd className="font-mono text-slate-900 dark:text-white mt-1">
                        {result.protocol}
                      </dd>
                    </div>
                    <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3.5">
                      <dt className="text-[11px] font-mono uppercase text-slate-500 dark:text-[#00F0FF]">
                        {copy.urlChecker.subdomainLabel}
                      </dt>
                      <dd className="font-mono tabular-nums text-slate-900 dark:text-white mt-1">
                        {result.subdomainCount}
                      </dd>
                    </div>
                    <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3.5">
                      <dt className="text-[11px] font-mono uppercase text-slate-500 dark:text-[#00F0FF]">
                        {copy.urlChecker.lengthLabel}
                      </dt>
                      <dd className="font-mono tabular-nums text-slate-900 dark:text-white mt-1">
                        {result.urlLength} {copy.urlChecker.charsUnit}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {copy.urlChecker.invalidMsg}
                  </p>
                )}

                {localizedPassedChecks.length > 0 && (
                  <div className="pt-2 space-y-2">
                    <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                      {copy.urlChecker.passedChecksTitle}
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {localizedPassedChecks.map((check) => (
                        <li
                          key={check}
                          className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{check}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </CyberPanel>
          </div>

          {/* Identified Warning Signs */}
          <CyberPanel
            variant={result.findings.length > 0 ? 'danger' : 'success'}
            tag="Warning Signs"
            coord={`${result.findings.length}`}
          >
            <div className="space-y-5">
              <h2 className="text-lg sm:text-xl font-display font-bold tracking-wide text-slate-900 dark:text-white">
                {copy.urlChecker.warningsHeading} ({result.findings.length})
              </h2>

              {result.findings.length === 0 ? (
                <p className="text-sm text-emerald-800 dark:text-emerald-300">
                  {copy.urlChecker.noWarningsMsg}
                </p>
              ) : (
                <div className="space-y-4">
                  {result.findings.map((finding) => {
                    const localized = getLocalizedUrlFinding(finding, language);
                    return (
                      <div
                        key={finding.id}
                        className="cyber-clip-sm border border-slate-200 dark:border-[#FF003C]/35 bg-slate-50/70 dark:bg-[#0A0A12]/80 p-3.5 sm:p-5 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <ShieldAlert
                              className={`w-4 h-4 shrink-0 ${
                                finding.severity === 'high'
                                  ? 'text-rose-600 dark:text-[#FF003C]'
                                  : finding.severity === 'medium'
                                  ? 'text-amber-600 dark:text-[#FCEE0A]'
                                  : 'text-cyan-700 dark:text-[#00F0FF]'
                              }`}
                              aria-hidden="true"
                            />
                            <h3 className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white break-words">
                              {localized.title}
                            </h3>
                          </div>
                          <div className="flex items-center gap-3 text-xs font-mono tabular-nums shrink-0">
                            <span className="text-slate-500 dark:text-slate-400">
                              {localized.category}
                            </span>
                            <span className="font-bold text-rose-700 dark:text-[#FCEE0A]">
                              +{finding.points} pts
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {localized.explanation}
                        </p>
                        <div className="text-xs font-mono text-slate-700 dark:text-[#00F0FF] bg-white dark:bg-[#06070D] border border-slate-200 dark:border-[#00F0FF]/25 px-3 py-2 break-all">
                          {copy.urlChecker.matchPrefix} {finding.matchedDetail}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Recommended Precautions */}
              <div className="pt-4 border-t border-slate-200 dark:border-[#00F0FF]/20 space-y-3">
                <h3 className="text-sm font-display font-bold tracking-wide text-slate-900 dark:text-[#FCEE0A]">
                  {copy.urlChecker.precautionsTitle}
                </h3>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {localizedPrecautions.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <span
                        className="text-cyan-700 dark:text-[#00F0FF] font-mono font-bold"
                        aria-hidden="true"
                      >
                        &gt;
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CyberPanel>
        </div>
      ) : (
        <CyberPanel tag="Ready to Check" coord="Local Analysis">
          <div className="py-4 text-center space-y-2">
            <p className="text-base font-display font-bold text-slate-900 dark:text-white">
              {copy.urlChecker.emptyTitle}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              {copy.urlChecker.emptySub}
            </p>
          </div>
        </CyberPanel>
      )}

      {/* Session Check History */}
      {history.length > 0 && (
        <CyberPanel tag="Recent Checks" coord={`${history.length}`}>
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-sm font-display font-bold tracking-wide text-slate-900 dark:text-white">
                {copy.urlChecker.historyTitle}
              </h2>
              <button
                type="button"
                onClick={() => setHistory([])}
                className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-[#FCEE0A]"
              >
                {copy.urlChecker.clearHistory}
              </button>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-[#00F0FF]/20">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 min-w-0"
                >
                  <button
                    type="button"
                    onClick={() => handleSample(item.url)}
                    className="text-left font-mono text-xs text-slate-800 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-[#00F0FF] truncate w-full sm:w-auto sm:max-w-2xl min-w-0"
                  >
                    {item.url}
                  </button>
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
                    <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {item.checkedAt}
                    </span>
                    <RiskIndicator
                      level={item.riskLevel}
                      score={item.score}
                      compact
                      labels={copy.risk}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CyberPanel>
      )}

      {/* Reproducible Holdout Model Benchmark */}
      <ModelBenchmarkPanel mode="url" />
    </div>
  );
}
