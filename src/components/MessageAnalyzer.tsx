import { useState, type FormEvent, type ReactNode } from 'react';
import {
  AlertTriangle,
  Eraser,
  Lock,
  MessageSquareWarning,
  SearchCheck,
} from 'lucide-react';
import {
  getLocalizedMessageActions,
  getLocalizedMessageIndicator,
  getMessageChannelLabel,
  getMessageSamplePresets,
  type MessageSamplePreset,
} from '../data/localizedRules';
import type { TranslationCopy } from '../data/translations';
import type {
  Language,
  MessageAnalysisResult,
  MessageChannel,
  RiskLevel,
  TextHighlightSpan,
} from '../types/cybersafe';
import { sanitizeFormInput } from '../utils/sanitize';
import { analyzeScamMessage } from '../utils/messageAnalyzer';
import { CyberPanel } from './CyberPanel';
import { ModelBenchmarkPanel } from './ModelBenchmarkPanel';
import { RiskIndicator } from './RiskIndicator';

interface MessageAnalyzerProps {
  language: Language;
  copy: TranslationCopy;
  onRecordScan?: (entry: {
    scanType: 'message';
    targetSummary: string;
    channel: string;
    riskLevel: RiskLevel;
    score: number;
    findingsCount: number;
  }) => void;
}

function renderHighlightedText(text: string, spans: TextHighlightSpan[]): ReactNode {
  if (spans.length === 0) return text;
  const parts: ReactNode[] = [];
  let cursor = 0;

  spans.forEach((span, idx) => {
    if (span.start > cursor) {
      parts.push(<span key={`plain-${idx}`}>{text.slice(cursor, span.start)}</span>);
    }
    const highlightClasses =
      span.severity === 'high'
        ? 'bg-rose-100 text-rose-900 border-b-2 border-rose-600 dark:bg-[#FF003C]/25 dark:text-white dark:border-[#FF003C]'
        : 'bg-amber-100 text-amber-900 border-b-2 border-amber-500 dark:bg-[#FCEE0A]/25 dark:text-[#FCEE0A] dark:border-[#FCEE0A]';

    parts.push(
      <mark
        key={`mark-${idx}`}
        title={span.category}
        className={`px-1 py-0.5 font-medium ${highlightClasses}`}
      >
        {text.slice(span.start, span.end)}
      </mark>
    );
    cursor = span.end;
  });

  if (cursor < text.length) {
    parts.push(<span key="plain-tail">{text.slice(cursor)}</span>);
  }

  return parts;
}

export function MessageAnalyzer({
  language,
  copy,
  onRecordScan,
}: MessageAnalyzerProps) {
  const [channel, setChannel] = useState<MessageChannel>('sms');
  const [messageText, setMessageText] = useState('');
  const [result, setResult] = useState<MessageAnalysisResult | null>(null);

  const sampleMessages = getMessageSamplePresets(language);

  const runAnalysis = (text: string, selectedChannel: MessageChannel) => {
    const cleanText = sanitizeFormInput(text, 5000, true);
    if (!cleanText) {
      setResult(null);
      return;
    }
    const analysis = analyzeScamMessage(cleanText, selectedChannel);
    setResult(analysis);
    onRecordScan?.({
      scanType: 'message',
      targetSummary: cleanText.slice(0, 220),
      channel: selectedChannel.toUpperCase(),
      riskLevel: analysis.riskLevel,
      score: analysis.score,
      findingsCount: analysis.indicators.length,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runAnalysis(messageText, channel);
  };

  const handleClear = () => {
    setMessageText('');
    setResult(null);
  };

  const handleSample = (sample: MessageSamplePreset) => {
    setChannel(sample.channel);
    setMessageText(sample.text);
    setResult(analyzeScamMessage(sample.text, sample.channel));
  };

  const channels: Array<{ id: MessageChannel; label: string }> = [
    { id: 'sms', label: getMessageChannelLabel('sms', language) },
    { id: 'whatsapp', label: getMessageChannelLabel('whatsapp', language) },
    { id: 'email', label: getMessageChannelLabel('email', language) },
  ];

  const localizedActions = result
    ? getLocalizedMessageActions(result.riskLevel, language)
    : [];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wide text-cyan-700 dark:text-[#00F0FF]">
          <MessageSquareWarning className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.messageAnalyzer.kicker}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white break-words">
          {copy.messageAnalyzer.heading}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {copy.messageAnalyzer.intro}
        </p>
      </div>

      {/* Privacy & Scope Notice */}
      <div className="cyber-clip-sm border border-emerald-500/50 dark:border-emerald-400/50 bg-emerald-50/70 dark:bg-emerald-500/10 px-3 sm:px-4 py-3 flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-slate-800 dark:text-slate-100">
        <Lock className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="font-display text-xs tracking-wide mr-1.5 text-emerald-800 dark:text-emerald-300">
            {copy.messageAnalyzer.privacyTitle}
          </strong>
          {copy.messageAnalyzer.privacyBody}
        </p>
      </div>

      {/* Input Panel */}
      <CyberPanel tag="Paste Message" coord={getMessageChannelLabel(channel, language)}>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <label
              htmlFor="scam-message-input"
              className="text-xs font-display font-bold tracking-wide text-slate-900 dark:text-[#00F0FF]"
            >
              {copy.messageAnalyzer.inputLabel}
            </label>

            {/* Channel Selector */}
            <div
              role="group"
              aria-label="Message source channel"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-[#0A0A12] border border-slate-300 dark:border-[#00F0FF]/35 self-start max-w-full"
            >
              {channels.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setChannel(ch.id)}
                  className={`px-2.5 sm:px-3 py-1.5 text-xs font-mono tracking-wide whitespace-normal sm:whitespace-nowrap transition-colors ${
                    channel === ch.id
                      ? 'bg-[#FCEE0A] text-[#0A0A12] font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-[#00F0FF]'
                  }`}
                >
                  {ch.label}
                </button>
              ))}
            </div>
          </div>

          <textarea
            id="scam-message-input"
            rows={5}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder={copy.messageAnalyzer.placeholder}
            className="w-full min-w-0 cyber-clip-sm border border-slate-300 dark:border-[#00F0FF]/45 bg-slate-50 dark:bg-[#0A0A12] px-3 sm:px-4 py-3 text-base sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {messageText.length} {copy.messageAnalyzer.charsLabel}
            </span>

            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleClear}
                className="cyber-clip-sm flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 border border-slate-300 dark:border-[#00F0FF]/40 bg-white dark:bg-[#0A0A12] text-slate-700 dark:text-slate-200 hover:border-cyan-600 dark:hover:border-[#00F0FF] font-mono text-xs whitespace-normal sm:whitespace-nowrap text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                <Eraser className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.messageAnalyzer.clearBtn}</span>
              </button>
              <button
                type="submit"
                disabled={!messageText.trim()}
                className="cyber-cta-clip flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 bg-[#FCEE0A] hover:bg-[#ffe938] disabled:opacity-45 disabled:cursor-not-allowed text-[#0A0A12] font-display font-bold tracking-wide text-xs sm:text-sm whitespace-normal sm:whitespace-nowrap text-center transition-transform active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                <SearchCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.messageAnalyzer.analyzeBtn}</span>
              </button>
            </div>
          </div>
        </form>

        {/* Sample Messages */}
        <div className="pt-5 mt-5 border-t border-slate-200 dark:border-[#00F0FF]/20 flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400 mr-1">
            {copy.messageAnalyzer.samplesLabel}
          </span>
          {sampleMessages.map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => handleSample(sample)}
              className="cyber-clip-sm px-3 py-1.5 border border-slate-300 dark:border-[#00F0FF]/35 bg-slate-50 dark:bg-[#0A0A12] hover:border-cyan-600 dark:hover:border-[#FCEE0A] text-xs font-mono text-slate-700 dark:text-slate-200 transition-colors whitespace-normal sm:whitespace-nowrap text-left max-w-full"
            >
              {sample.label}
            </button>
          ))}
        </div>
      </CyberPanel>

      {/* Analysis Result */}
      {result ? (
        <div className="space-y-6">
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
              coord={`${getMessageChannelLabel(result.channel, language)}`}
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <h2 className="text-base font-display font-bold tracking-wide text-slate-900 dark:text-white">
                    {copy.messageAnalyzer.riskScoreTitle}
                  </h2>
                  <RiskIndicator level={result.riskLevel} labels={copy.risk} />
                </div>

                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-display font-extrabold font-mono tabular-nums text-slate-900 dark:text-white">
                    {result.score}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    / 100 · {getMessageChannelLabel(result.channel, language)}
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

                <p className="text-xs font-mono text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-[#00F0FF]/20">
                  {copy.messageAnalyzer.matchedSummary} {result.indicators.length}{' '}
                  {copy.messageAnalyzer.categoriesWord}
                </p>
              </div>
            </CyberPanel>

            <CyberPanel
              className="lg:col-span-7"
              tag="Highlighted Phrases"
              coord={`${result.highlights.length} ${copy.messageAnalyzer.flaggedSuffix}`}
            >
              <div className="space-y-4">
                <h2 className="text-base font-display font-bold tracking-wide text-slate-900 dark:text-white">
                  {copy.messageAnalyzer.highlightedTitle}
                </h2>

                <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3 sm:p-4 text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap break-words">
                  {renderHighlightedText(result.originalText, result.highlights)}
                </div>

                {result.highlights.length === 0 && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {copy.messageAnalyzer.noHighlightsMsg}
                  </p>
                )}
              </div>
            </CyberPanel>
          </div>

          {/* Indicator Explanations & Recommended Actions */}
          <CyberPanel
            variant={result.indicators.length > 0 ? 'danger' : 'success'}
            tag="Scam Indicators"
            coord={`${result.indicators.length}`}
          >
            <div className="space-y-6">
              <h2 className="text-lg sm:text-xl font-display font-bold tracking-wide text-slate-900 dark:text-white">
                {copy.messageAnalyzer.indicatorsHeading} ({result.indicators.length})
              </h2>

              {result.indicators.length === 0 ? (
                <p className="text-sm text-emerald-800 dark:text-emerald-300">
                  {copy.messageAnalyzer.noIndicatorsMsg}
                </p>
              ) : (
                <div className="space-y-4">
                  {result.indicators.map((ind) => {
                    const localized = getLocalizedMessageIndicator(ind, language);
                    return (
                      <div
                        key={ind.id}
                        className="cyber-clip-sm border border-slate-200 dark:border-[#FF003C]/35 bg-slate-50/70 dark:bg-[#0A0A12]/80 p-3.5 sm:p-5 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <AlertTriangle
                              className={`w-4 h-4 shrink-0 ${
                                ind.severity === 'high'
                                  ? 'text-rose-600 dark:text-[#FF003C]'
                                  : 'text-amber-600 dark:text-[#FCEE0A]'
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
                              +{ind.points} pts
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {localized.explanation}
                        </p>

                        <div className="text-xs font-mono text-slate-700 dark:text-[#00F0FF] bg-white dark:bg-[#06070D] border border-slate-200 dark:border-[#00F0FF]/25 px-3 py-2 break-words">
                          {copy.messageAnalyzer.matchedPhrasesPrefix}{' '}
                          {ind.matchedPhrases.map((p) => `"${p}"`).join(', ')}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 dark:border-[#00F0FF]/20 space-y-3">
                <h3 className="text-sm font-display font-bold tracking-wide text-slate-900 dark:text-[#FCEE0A]">
                  {copy.messageAnalyzer.actionsTitle}
                </h3>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {localizedActions.map((act) => (
                    <li key={act} className="flex items-start gap-2.5">
                      <span
                        className="text-cyan-700 dark:text-[#00F0FF] font-mono font-bold"
                        aria-hidden="true"
                      >
                        &gt;
                      </span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CyberPanel>
        </div>
      ) : (
        <CyberPanel tag="Ready to Analyze" coord="Local Analysis">
          <div className="py-4 text-center space-y-2">
            <p className="text-base font-display font-bold text-slate-900 dark:text-white">
              {copy.messageAnalyzer.emptyTitle}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              {copy.messageAnalyzer.emptySub}
            </p>
          </div>
        </CyberPanel>
      )}

      {/* Reproducible Holdout Model Benchmark */}
      <ModelBenchmarkPanel mode="message" />
    </div>
  );
}
