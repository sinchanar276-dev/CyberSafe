import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Eraser,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  getLocalizedCrackTimeLabel,
  getLocalizedPasswordFinding,
  getLocalizedPasswordPassedCheck,
  getLocalizedPasswordSuggestion,
  getPasswordSamplePresets,
} from '../data/localizedRules';
import type { TranslationCopy } from '../data/translations';
import type { Language } from '../types/cybersafe';
import { analyzePassword, generateStrongPassword } from '../utils/passwordAnalyzer';
import { CyberPanel } from './CyberPanel';

interface PasswordCheckerProps {
  language: Language;
  copy: TranslationCopy;
}

export function PasswordChecker({ language, copy }: PasswordCheckerProps) {
  // Password stays strictly in transient component state; never persisted or logged.
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [genMode, setGenMode] = useState<'passphrase' | 'complex'>('passphrase');
  const [generatedPassword, setGeneratedPassword] = useState(() =>
    generateStrongPassword('passphrase')
  );
  const [copied, setCopied] = useState(false);

  const samplePresets = getPasswordSamplePresets(language);
  const hasInput = passwordInput.length > 0;
  const result = hasInput ? analyzePassword(passwordInput) : null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  const handleClear = () => {
    setPasswordInput('');
    setShowPassword(false);
  };

  const handleGenerate = (mode: 'passphrase' | 'complex') => {
    setGenMode(mode);
    setGeneratedPassword(generateStrongPassword(mode));
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedPassword);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard permission issues gracefully
    }
  };

  const tierBadge = (tier: 'weak' | 'fair' | 'good' | 'strong') => {
    if (tier === 'strong') {
      return {
        label: copy.passwordChecker.tierStrong,
        classes:
          'border-emerald-500/70 dark:border-emerald-400/70 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300',
        bar: 'bg-emerald-600 dark:bg-emerald-400',
        panelVariant: 'success' as const,
      };
    }
    if (tier === 'good') {
      return {
        label: copy.passwordChecker.tierGood,
        classes:
          'border-emerald-500/65 dark:border-emerald-400/65 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300',
        bar: 'bg-emerald-500 dark:bg-emerald-400',
        panelVariant: 'success' as const,
      };
    }
    if (tier === 'fair') {
      return {
        label: copy.passwordChecker.tierFair,
        classes:
          'border-amber-500/70 dark:border-[#FCEE0A] bg-amber-50 dark:bg-[#FCEE0A]/15 text-amber-800 dark:text-[#FCEE0A]',
        bar: 'bg-amber-500 dark:bg-[#FCEE0A]',
        panelVariant: 'yellow' as const,
      };
    }
    return {
      label: copy.passwordChecker.tierWeak,
      classes:
        'border-rose-500/70 dark:border-[#FF003C] bg-rose-50 dark:bg-[#FF003C]/15 text-rose-800 dark:text-[#FF003C]',
      bar: 'bg-rose-600 dark:bg-[#FF003C]',
      panelVariant: 'danger' as const,
    };
  };

  const activeTier = result ? tierBadge(result.strengthTier) : null;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wide text-cyan-700 dark:text-[#00F0FF]">
          <KeyRound className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.passwordChecker.kicker}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white break-words">
          {copy.passwordChecker.heading}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {copy.passwordChecker.intro}
        </p>
        <div className="inline-flex flex-wrap items-center gap-2 text-xs font-mono border border-amber-500/50 dark:border-[#FCEE0A]/45 bg-amber-50/70 dark:bg-[#FCEE0A]/10 px-3 py-1.5 text-amber-900 dark:text-[#FCEE0A]">
          <span className="font-bold tracking-wide">
            {copy.passwordChecker.dailyUseBadge}:
          </span>
          <span className="text-slate-700 dark:text-slate-200">
            {copy.passwordChecker.dailyUseTip}
          </span>
        </div>
      </div>

      {/* Zero-Storage Privacy Banner */}
      <div className="cyber-clip-sm border border-emerald-500/50 dark:border-emerald-400/50 bg-emerald-50/70 dark:bg-emerald-500/10 px-3 sm:px-4 py-3 flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-slate-800 dark:text-slate-100">
        <Lock className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="font-display text-xs tracking-wide mr-1.5 text-emerald-800 dark:text-emerald-300">
            {copy.passwordChecker.privacyTitle}
          </strong>
          {copy.passwordChecker.privacyBody}
        </p>
      </div>

      {/* Input Panel */}
      <CyberPanel tag="Password Input" coord="Local Only · No Storage">
        <form onSubmit={handleSubmit} className="space-y-4">
          <label
            htmlFor="password-strength-input"
            className="block text-xs font-display font-bold tracking-wide text-slate-900 dark:text-[#00F0FF]"
          >
            {copy.passwordChecker.inputLabel}
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="password-strength-input"
              type={showPassword ? 'text' : 'password'}
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder={copy.passwordChecker.placeholder}
              autoComplete="new-password"
              spellCheck={false}
              autoCapitalize="none"
              autoCorrect="off"
              className="w-full min-w-0 flex-1 cyber-clip-sm border border-slate-300 dark:border-[#00F0FF]/45 bg-slate-50 dark:bg-[#0A0A12] px-3 sm:px-4 py-3 text-base sm:text-sm font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
            />
            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto sm:shrink-0">
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="cyber-clip-sm flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-3 border border-cyan-600/50 dark:border-[#00F0FF]/50 bg-white dark:bg-[#0A0A12] text-slate-800 dark:text-[#00F0FF] hover:border-cyan-700 dark:hover:border-[#FCEE0A] font-mono text-xs whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                {showPassword ? (
                  <>
                    <EyeOff className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{copy.passwordChecker.hideBtn}</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{copy.passwordChecker.showBtn}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="cyber-clip-sm flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-3 border border-slate-300 dark:border-[#00F0FF]/40 bg-white dark:bg-[#0A0A12] text-slate-700 dark:text-slate-200 hover:border-cyan-600 dark:hover:border-[#00F0FF] font-mono text-xs whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                <Eraser className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.passwordChecker.clearBtn}</span>
              </button>
            </div>
          </div>
        </form>

        {/* Demo Presets */}
        <div className="pt-5 mt-5 border-t border-slate-200 dark:border-[#00F0FF]/20 flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400 mr-1">
            {copy.passwordChecker.samplesLabel}
          </span>
          {samplePresets.map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => setPasswordInput(sample.value)}
              className="cyber-clip-sm px-3 py-1.5 border border-slate-300 dark:border-[#00F0FF]/35 bg-slate-50 dark:bg-[#0A0A12] hover:border-cyan-600 dark:hover:border-[#FCEE0A] text-xs font-mono text-slate-700 dark:text-slate-200 transition-colors whitespace-normal sm:whitespace-nowrap text-left max-w-full"
            >
              {sample.label}
            </button>
          ))}
        </div>
      </CyberPanel>

      {/* Live Evaluation Results */}
      {result && activeTier ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Strength Meter & Metrics */}
            <CyberPanel
              className="lg:col-span-5"
              variant={activeTier.panelVariant}
              tag="Strength Summary"
              coord={`${result.score}/100`}
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-display font-bold tracking-wide text-slate-900 dark:text-white">
                    {copy.passwordChecker.strengthTitle}
                  </h2>
                  <span
                    className={`cyber-clip-sm inline-flex items-center px-3 py-1 border text-xs font-mono font-bold tracking-wide ${activeTier.classes}`}
                  >
                    {activeTier.label}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-display font-extrabold font-mono tabular-nums text-slate-900 dark:text-white">
                    {result.score}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    {copy.passwordChecker.scoreSuffix}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="h-2.5 w-full bg-slate-200 dark:bg-[#0A0A12] border border-slate-300 dark:border-[#00F0FF]/30 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${activeTier.bar}`}
                      style={{ width: `${Math.max(4, result.score)}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap justify-between gap-1 text-[10px] sm:text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    <span>{copy.passwordChecker.scaleWeak}</span>
                    <span>{copy.passwordChecker.scaleFair}</span>
                    <span>{copy.passwordChecker.scaleGood}</span>
                    <span>{copy.passwordChecker.scaleStrong}</span>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3">
                    <dt className="font-mono uppercase text-slate-500 dark:text-[#00F0FF]">
                      {copy.passwordChecker.lengthLabel}
                    </dt>
                    <dd className="font-mono font-bold text-sm text-slate-900 dark:text-white mt-1 tabular-nums">
                      {result.length} {copy.passwordChecker.charsUnit}
                    </dd>
                  </div>
                  <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3">
                    <dt className="font-mono uppercase text-slate-500 dark:text-[#00F0FF]">
                      {copy.passwordChecker.uniqueLabel}
                    </dt>
                    <dd className="font-mono font-bold text-sm text-slate-900 dark:text-white mt-1 tabular-nums">
                      {result.uniqueChars} {copy.passwordChecker.charsUnit}
                    </dd>
                  </div>
                  <div className="col-span-2 cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3">
                    <dt className="font-mono uppercase text-slate-500 dark:text-[#00F0FF]">
                      {copy.passwordChecker.crackTimeLabel}
                    </dt>
                    <dd className="font-medium text-sm text-slate-900 dark:text-white mt-1">
                      {getLocalizedCrackTimeLabel(result.crackTier, language)}
                    </dd>
                  </div>
                  <div className="col-span-2 cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3">
                    <dt className="font-mono uppercase text-slate-500 dark:text-[#00F0FF]">
                      {copy.passwordChecker.entropyLabel}
                    </dt>
                    <dd className="font-mono font-bold text-sm text-slate-900 dark:text-white mt-1 tabular-nums">
                      ~{result.entropyBits} {copy.passwordChecker.bitsUnit}
                    </dd>
                  </div>
                </dl>
              </div>
            </CyberPanel>

            {/* Checklist & Suggestions */}
            <CyberPanel
              className="lg:col-span-7"
              tag="Checklist & Advice"
              coord={`${result.passedChecks.length} / 4`}
            >
              <div className="space-y-6">
                <div className="space-y-3">
                  <h2 className="text-base font-display font-bold tracking-wide text-slate-900 dark:text-white">
                    {copy.passwordChecker.checklistTitle}
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                    {[
                      { ok: result.length >= 12, label: copy.passwordChecker.checkLength12 },
                      { ok: result.hasUppercase, label: copy.passwordChecker.checkUpper },
                      { ok: result.hasLowercase, label: copy.passwordChecker.checkLower },
                      { ok: result.hasNumber, label: copy.passwordChecker.checkNumber },
                      { ok: result.hasSymbol, label: copy.passwordChecker.checkSymbol },
                    ].map((item) => (
                      <li
                        key={item.label}
                        className={`cyber-clip-sm border px-3 py-2 flex items-center gap-2 ${
                          item.ok
                            ? 'border-emerald-500/45 dark:border-emerald-400/50 bg-emerald-50/70 dark:bg-emerald-500/12 text-slate-900 dark:text-slate-100'
                            : 'border-slate-200 dark:border-slate-700/70 bg-slate-50 dark:bg-[#0A0A12] text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.ok ? (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {result.passedChecks.length > 0 && (
                  <div className="pt-4 border-t border-slate-200 dark:border-[#00F0FF]/20 space-y-2">
                    <h3 className="text-xs font-mono font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
                      {copy.passwordChecker.passedHeading}
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                      {result.passedChecks.map((checkId) => (
                        <li key={checkId} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{getLocalizedPasswordPassedCheck(checkId, language)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-200 dark:border-[#00F0FF]/20 space-y-2.5">
                  <h3 className="text-sm font-display font-bold tracking-wide text-slate-900 dark:text-[#FCEE0A]">
                    {copy.passwordChecker.suggestionsHeading}
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {result.suggestions.map((sugId) => (
                      <li key={sugId} className="flex items-start gap-2.5">
                        <span
                          className="text-cyan-700 dark:text-[#00F0FF] font-mono font-bold"
                          aria-hidden="true"
                        >
                          &gt;
                        </span>
                        <span>{getLocalizedPasswordSuggestion(sugId, language)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CyberPanel>
          </div>

          {/* Detected Weaknesses */}
          <CyberPanel
            variant={result.findings.length > 0 ? 'danger' : 'success'}
            tag="Detected Weaknesses"
            coord={`${result.findings.length}`}
          >
            <div className="space-y-4">
              <h2 className="text-lg sm:text-xl font-display font-bold tracking-wide text-slate-900 dark:text-white">
                {copy.passwordChecker.weaknessesHeading} ({result.findings.length})
              </h2>

              {result.findings.length === 0 ? (
                <p className="text-sm text-emerald-800 dark:text-emerald-300">
                  {copy.passwordChecker.noWeaknessesMsg}
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.findings.map((finding) => {
                    const localized = getLocalizedPasswordFinding(finding.id, language);
                    return (
                      <div
                        key={finding.id}
                        className="cyber-clip-sm border border-slate-200 dark:border-[#FF003C]/35 bg-slate-50/70 dark:bg-[#0A0A12]/80 p-4 space-y-2"
                      >
                        <div className="flex items-start gap-2.5">
                          <ShieldAlert
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              finding.severity === 'high'
                                ? 'text-rose-600 dark:text-[#FF003C]'
                                : 'text-amber-600 dark:text-[#FCEE0A]'
                            }`}
                            aria-hidden="true"
                          />
                          <h3 className="text-sm font-display font-bold text-slate-900 dark:text-white">
                            {localized.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {localized.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </CyberPanel>
        </div>
      ) : (
        <CyberPanel tag="Ready to Check" coord="Local Evaluation">
          <div className="py-4 text-center space-y-2">
            <p className="text-base font-display font-bold text-slate-900 dark:text-white">
              {copy.passwordChecker.emptyTitle}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              {copy.passwordChecker.emptySub}
            </p>
          </div>
        </CyberPanel>
      )}

      {/* Local Strong Password Generator */}
      <CyberPanel
        variant="yellow"
        tag="Strong Password Generator"
        coord="Generated Locally"
      >
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles
                  className="w-4 h-4 text-amber-600 dark:text-[#FCEE0A] shrink-0"
                  aria-hidden="true"
                />
                <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  {copy.passwordChecker.generatorTitle}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {copy.passwordChecker.generatorSub}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleGenerate('passphrase')}
                className={`cyber-clip-sm px-3 py-1.5 border text-xs font-mono uppercase transition-colors ${
                  genMode === 'passphrase'
                    ? 'border-amber-600 dark:border-[#FCEE0A] bg-[#FCEE0A] text-[#0A0A12] font-bold'
                    : 'border-slate-300 dark:border-[#00F0FF]/40 bg-white dark:bg-[#0A0A12] text-slate-700 dark:text-slate-200'
                }`}
              >
                {copy.passwordChecker.modePassphraseBtn}
              </button>
              <button
                type="button"
                onClick={() => handleGenerate('complex')}
                className={`cyber-clip-sm px-3 py-1.5 border text-xs font-mono uppercase transition-colors ${
                  genMode === 'complex'
                    ? 'border-amber-600 dark:border-[#FCEE0A] bg-[#FCEE0A] text-[#0A0A12] font-bold'
                    : 'border-slate-300 dark:border-[#00F0FF]/40 bg-white dark:bg-[#0A0A12] text-slate-700 dark:text-slate-200'
                }`}
              >
                {copy.passwordChecker.modeComplexBtn}
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <div className="flex-1 min-w-0 cyber-clip-sm border border-slate-300 dark:border-[#00F0FF]/40 bg-slate-50 dark:bg-[#0A0A12] px-4 py-3 font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-[#00F0FF] break-all">
              {generatedPassword}
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleGenerate(genMode)}
                className="cyber-clip-sm inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-slate-300 dark:border-[#00F0FF]/40 bg-white dark:bg-[#0A0A12] text-slate-800 dark:text-slate-200 hover:border-cyan-600 dark:hover:border-[#00F0FF] text-xs font-mono uppercase"
              >
                <RefreshCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.passwordChecker.generateBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  void handleCopy();
                }}
                className="cyber-clip-sm inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-cyan-600/50 dark:border-[#00F0FF]/50 bg-cyan-50 dark:bg-[#00F0FF]/15 text-cyan-900 dark:text-[#00F0FF] text-xs font-mono uppercase font-semibold"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.passwordChecker.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.passwordChecker.copyBtn}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPasswordInput(generatedPassword);
                  setShowPassword(true);
                }}
                className="cyber-cta-clip inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#FCEE0A] hover:bg-[#ffe938] text-[#0A0A12] font-display font-bold uppercase text-xs tracking-wider"
              >
                <span>{copy.passwordChecker.testGeneratedBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </CyberPanel>
    </div>
  );
}
