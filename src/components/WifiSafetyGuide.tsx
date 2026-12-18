import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Coffee,
  Info,
  Lock,
  Plane,
  Radio,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Signal,
  Smartphone,
  TrainFront,
  Unlock,
  Wifi,
  WifiOff,
} from 'lucide-react';
import {
  getWifiLocationScenarios,
  getWifiRiskTopics,
} from '../data/safetyContent';
import type { TranslationCopy } from '../data/translations';
import type {
  BrowserSignalSnapshot,
  Language,
  WifiAnalysisResult,
  WifiAuditInput,
  WifiEnvironmentType,
  WifiLocationScenario,
  WifiQuickLockChoice,
  WifiQuickScanResult,
  WifiSecurityType,
} from '../types/cybersafe';
import {
  analyzeWifiNetwork,
  evaluateQuickWifiScan,
  getWifiDetectorPresets,
  scanBrowserConnectionSignals,
} from '../utils/wifiAnalyzer';
import { CyberPanel } from './CyberPanel';
import { RiskIndicator } from './RiskIndicator';

interface WifiSafetyGuideProps {
  language: Language;
  copy: TranslationCopy;
}

const LOCATION_ICONS: Record<WifiLocationScenario['id'], typeof Plane> = {
  airport: Plane,
  railway: TrainFront,
  cafe: Coffee,
  hotel: Building2,
};

const DEFAULT_WIFI_INPUT: WifiAuditInput = {
  ssid: '',
  securityType: 'open',
  environment: 'airport-railway',
  signals: {
    duplicateSsid: false,
    asksSensitiveData: false,
    httpsWarning: false,
    autoConnected: false,
  },
};

export function WifiSafetyGuide({ language, copy }: WifiSafetyGuideProps) {
  const locations = getWifiLocationScenarios(language);
  const riskTopics = getWifiRiskTopics(language);
  const presets = getWifiDetectorPresets(language);

  // 1-Tap Scanner state
  const [isScanning, setIsScanning] = useState(false);
  const [snapshot, setSnapshot] = useState<BrowserSignalSnapshot | null>(null);
  const [lockChoice, setLockChoice] = useState<WifiQuickLockChoice | null>(null);

  // Collapsible Advanced manual checker state
  const [showManualAudit, setShowManualAudit] = useState(false);
  const [wifiInput, setWifiInput] = useState<WifiAuditInput>(DEFAULT_WIFI_INPUT);
  const [hasChecked, setHasChecked] = useState(false);

  const [selectedLocationId, setSelectedLocationId] =
    useState<WifiLocationScenario['id']>('airport');

  const selectedLocation =
    locations.find((loc) => loc.id === selectedLocationId) ?? locations[0];

  const quickResult: WifiQuickScanResult | null = snapshot
    ? evaluateQuickWifiScan(snapshot, lockChoice, language)
    : null;

  const showLockPictureCards =
    Boolean(snapshot) &&
    Boolean(quickResult) &&
    quickResult?.status !== 'offline' &&
    snapshot?.connectionType !== 'cellular' &&
    snapshot?.connectionType !== 'ethernet' &&
    Boolean(snapshot?.secureContext && snapshot?.probeOk && !snapshot?.probeRedirected);

  const manualResult: WifiAnalysisResult | null = hasChecked
    ? analyzeWifiNetwork(wifiInput, language)
    : null;

  const handleRunQuickScan = async () => {
    setIsScanning(true);
    setLockChoice(null);
    try {
      const liveSnapshot = await scanBrowserConnectionSignals();
      setSnapshot(liveSnapshot);
    } finally {
      setIsScanning(false);
    }
  };

  const handleDetectorSubmit = (e: FormEvent) => {
    e.preventDefault();
    setHasChecked(true);
  };

  const handleApplyPreset = (presetInput: WifiAuditInput) => {
    setWifiInput(presetInput);
    setHasChecked(true);
  };

  const handleResetDetector = () => {
    setWifiInput(DEFAULT_WIFI_INPUT);
    setHasChecked(false);
  };

  const toggleSignal = (key: keyof WifiAuditInput['signals']) => {
    setWifiInput((prev) => ({
      ...prev,
      signals: {
        ...prev.signals,
        [key]: !prev.signals[key],
      },
    }));
  };

  const formatConnectionLabel = (connType: string): string => {
    if (connType === 'cellular') return copy.wifiGuide.connCellular;
    if (connType === 'wifi') return copy.wifiGuide.connWifi;
    if (connType === 'ethernet') return copy.wifiGuide.connEthernet;
    return copy.wifiGuide.connUnknown;
  };

  const formatSignalLabel = (snap: BrowserSignalSnapshot): string => {
    if (snap.signalQuality === 'offline') return copy.wifiGuide.sigOffline;
    if (snap.signalQuality === 'strong') return copy.wifiGuide.sigStrong;
    if (snap.signalQuality === 'moderate') return copy.wifiGuide.sigModerate;
    return copy.wifiGuide.sigWeak;
  };

  const securityOptions: Array<{ id: WifiSecurityType; label: string }> = [
    { id: 'open', label: copy.wifiGuide.secOpen },
    { id: 'captive-portal', label: copy.wifiGuide.secCaptive },
    { id: 'wep', label: copy.wifiGuide.secWep },
    { id: 'wpa2-wpa3', label: copy.wifiGuide.secWpa2 },
  ];

  const environmentOptions: Array<{ id: WifiEnvironmentType; label: string }> = [
    { id: 'airport-railway', label: copy.wifiGuide.envAirport },
    { id: 'cafe-hotel', label: copy.wifiGuide.envCafe },
    { id: 'verified-staff', label: copy.wifiGuide.envVerified },
    { id: 'personal-hotspot', label: copy.wifiGuide.envHotspot },
  ];

  const signalOptions: Array<{ key: keyof WifiAuditInput['signals']; label: string }> = [
    { key: 'duplicateSsid', label: copy.wifiGuide.sigDuplicate },
    { key: 'asksSensitiveData', label: copy.wifiGuide.sigSensitive },
    { key: 'httpsWarning', label: copy.wifiGuide.sigHttps },
    { key: 'autoConnected', label: copy.wifiGuide.sigAutoJoin },
  ];

  const panelVariant: 'cyan' | 'danger' | 'yellow' =
    quickResult?.status === 'unsafe'
      ? 'danger'
      : quickResult?.status === 'needs-lock-tap' || quickResult?.status === 'offline'
      ? 'yellow'
      : 'cyan';

  const panelCoord =
    quickResult?.status === 'safe'
      ? copy.wifiGuide.verdictSafe
      : quickResult?.status === 'unsafe'
      ? copy.wifiGuide.verdictUnsafe
      : '1-Tap Scan';

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wide text-cyan-700 dark:text-[#00F0FF]">
          <Wifi className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.wifiGuide.kicker}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white break-words">
          {copy.wifiGuide.heading}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {copy.wifiGuide.intro}
        </p>
      </div>

      {/* 1-Tap Wi-Fi & Signal Safety Scanner */}
      <CyberPanel variant={panelVariant} tag="Wi-Fi Safety Scanner" coord={panelCoord}>
        <div className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2.5">
              <Radio
                className="w-5 h-5 text-cyan-700 dark:text-[#00F0FF] shrink-0"
                aria-hidden="true"
              />
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                {copy.wifiGuide.quickScanHeading}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {copy.wifiGuide.quickScanSub}
            </p>
          </div>

          {/* Primary 1-Tap Action Card */}
          {!snapshot ? (
            <div className="cyber-clip-sm border border-cyan-500/40 dark:border-[#00F0FF]/40 bg-slate-50 dark:bg-[#0A0A12]/80 p-6 sm:p-8 flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full border-2 border-cyan-600/50 dark:border-[#00F0FF]/60 bg-cyan-50 dark:bg-[#00F0FF]/10 flex items-center justify-center">
                <Wifi
                  className="w-8 h-8 text-cyan-700 dark:text-[#00F0FF]"
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-1.5 max-w-xl">
                <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
                  {copy.wifiGuide.scanPromptTitle}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {copy.wifiGuide.scanPromptSub}
                </p>
              </div>
              <button
                type="button"
                disabled={isScanning}
                onClick={handleRunQuickScan}
                className="cyber-cta-clip inline-flex items-center justify-center gap-3 min-h-[56px] px-7 py-3.5 bg-[#FCEE0A] hover:bg-[#ffe938] disabled:opacity-70 text-[#0A0A12] font-display font-extrabold text-base sm:text-lg tracking-wide transition-transform active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] whitespace-nowrap"
              >
                <Radio
                  className={`w-5 h-5 shrink-0 ${isScanning ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>
                  {isScanning ? copy.wifiGuide.scanningBtn : copy.wifiGuide.scanBtn}
                </span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Re-scan bar + timestamp */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={isScanning}
                  onClick={handleRunQuickScan}
                  className="cyber-cta-clip inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 py-2.5 bg-[#FCEE0A] hover:bg-[#ffe938] disabled:opacity-70 text-[#0A0A12] font-display font-bold text-sm sm:text-base tracking-wide transition-transform active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] whitespace-nowrap"
                >
                  <RotateCcw
                    className={`w-4 h-4 shrink-0 ${isScanning ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>
                    {isScanning ? copy.wifiGuide.scanningBtn : copy.wifiGuide.scanAgainBtn}
                  </span>
                </button>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {copy.wifiGuide.scannedAtLabel}: {snapshot.scannedAt}
                </span>
              </div>

              {/* 4 Live Signal & Connection Readout Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3.5 space-y-1">
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {copy.wifiGuide.metricConnection}
                  </div>
                  <div className="flex items-center gap-2 text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white">
                    {snapshot.connectionType === 'cellular' ? (
                      <Smartphone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <Wifi className="w-4 h-4 text-cyan-700 dark:text-[#00F0FF] shrink-0" aria-hidden="true" />
                    )}
                    <span>{formatConnectionLabel(snapshot.connectionType)}</span>
                  </div>
                </div>

                <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3.5 space-y-1">
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {copy.wifiGuide.metricSignal}
                  </div>
                  <div className="flex items-center gap-2 text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white">
                    <Signal
                      className={`w-4 h-4 shrink-0 ${
                        snapshot.signalQuality === 'strong'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : snapshot.signalQuality === 'moderate'
                          ? 'text-amber-600 dark:text-[#FCEE0A]'
                          : 'text-rose-600 dark:text-[#FF003C]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{formatSignalLabel(snapshot)}</span>
                    {snapshot.probeLatencyMs !== null && snapshot.online && (
                      <span className="text-xs font-mono font-normal text-slate-500 dark:text-slate-400 tabular-nums">
                        {snapshot.effectiveType ? `${snapshot.effectiveType.toUpperCase()} · ` : ''}
                        {snapshot.probeLatencyMs}ms
                      </span>
                    )}
                  </div>
                </div>

                <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3.5 space-y-1">
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {copy.wifiGuide.metricEncryption}
                  </div>
                  <div
                    className={`flex items-center gap-2 text-sm sm:text-base font-display font-bold ${
                      snapshot.secureContext
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-[#FF003C]'
                    }`}
                  >
                    {snapshot.secureContext ? (
                      <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Unlock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {snapshot.secureContext
                        ? copy.wifiGuide.encProtected
                        : copy.wifiGuide.encNotSecure}
                    </span>
                  </div>
                </div>

                <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3.5 space-y-1">
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {copy.wifiGuide.metricPortal}
                  </div>
                  <div
                    className={`flex items-center gap-2 text-sm sm:text-base font-display font-bold ${
                      snapshot.probeOk && !snapshot.probeRedirected
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-[#FF003C]'
                    }`}
                  >
                    {snapshot.probeOk && !snapshot.probeRedirected ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {snapshot.probeOk && !snapshot.probeRedirected
                        ? copy.wifiGuide.portalClean
                        : copy.wifiGuide.portalWarning}
                    </span>
                  </div>
                </div>
              </div>

              {/* 1-Tap Visual Lock Choice (Zero Typing!) when Wi-Fi / unknown */}
              {showLockPictureCards && (
                <div className="cyber-clip-sm border border-amber-500/45 dark:border-[#FCEE0A]/45 bg-amber-50/60 dark:bg-[#FCEE0A]/8 p-4 sm:p-5 space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white">
                      {copy.wifiGuide.lockPromptHeading}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {copy.wifiGuide.lockPromptSub}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    <button
                      type="button"
                      onClick={() => setLockChoice('open-or-portal')}
                      aria-pressed={lockChoice === 'open-or-portal'}
                      className={`cyber-clip-sm min-h-[92px] p-4 border-2 text-left flex items-start gap-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
                        lockChoice === 'open-or-portal'
                          ? 'border-rose-600 bg-rose-50 dark:border-[#FF003C] dark:bg-[#FF003C]/20'
                          : 'border-slate-300 dark:border-[#00F0FF]/35 bg-white dark:bg-[#0A0A12] hover:border-rose-500'
                      }`}
                    >
                      <div className="w-11 h-11 rounded-lg bg-rose-100 dark:bg-[#FF003C]/20 flex items-center justify-center shrink-0">
                        <Unlock
                          className="w-6 h-6 text-rose-700 dark:text-[#FF003C]"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white">
                          {copy.wifiGuide.lockOpenTitle}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-snug">
                          {copy.wifiGuide.lockOpenDesc}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setLockChoice('trusted-password')}
                      aria-pressed={lockChoice === 'trusted-password'}
                      className={`cyber-clip-sm min-h-[92px] p-4 border-2 text-left flex items-start gap-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
                        lockChoice === 'trusted-password'
                          ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-400 dark:bg-emerald-500/20'
                          : 'border-slate-300 dark:border-[#00F0FF]/35 bg-white dark:bg-[#0A0A12] hover:border-emerald-500'
                      }`}
                    >
                      <div className="w-11 h-11 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center shrink-0">
                        <Lock
                          className="w-6 h-6 text-emerald-700 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white">
                          {copy.wifiGuide.lockPasswordTitle}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-snug">
                          {copy.wifiGuide.lockPasswordDesc}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setLockChoice('personal-hotspot')}
                      aria-pressed={lockChoice === 'personal-hotspot'}
                      className={`cyber-clip-sm min-h-[92px] p-4 border-2 text-left flex items-start gap-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
                        lockChoice === 'personal-hotspot'
                          ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-400 dark:bg-emerald-500/20'
                          : 'border-slate-300 dark:border-[#00F0FF]/35 bg-white dark:bg-[#0A0A12] hover:border-emerald-500'
                      }`}
                    >
                      <div className="w-11 h-11 rounded-lg bg-cyan-100 dark:bg-[#00F0FF]/20 flex items-center justify-center shrink-0">
                        <Smartphone
                          className="w-6 h-6 text-cyan-700 dark:text-[#00F0FF]"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white">
                          {copy.wifiGuide.lockHotspotTitle}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-snug">
                          {copy.wifiGuide.lockHotspotDesc}
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Large Clear SAFE / UNSAFE Result Box */}
              {quickResult && quickResult.status !== 'needs-lock-tap' && (
                <div className="space-y-4">
                  <div
                    role="status"
                    className={`cyber-clip-sm border-2 p-5 sm:p-6 flex items-start gap-4 ${
                      quickResult.status === 'safe'
                        ? 'border-emerald-600 bg-emerald-50/95 dark:border-emerald-400 dark:bg-emerald-500/15'
                        : quickResult.status === 'unsafe'
                        ? 'border-rose-600 bg-rose-50/95 dark:border-[#FF003C] dark:bg-[#FF003C]/18'
                        : 'border-amber-500 bg-amber-50/95 dark:border-[#FCEE0A] dark:bg-[#FCEE0A]/12'
                    }`}
                  >
                    {quickResult.status === 'safe' ? (
                      <ShieldCheck
                        className="w-10 h-10 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <WifiOff
                        className={`w-10 h-10 shrink-0 mt-0.5 ${
                          quickResult.status === 'unsafe'
                            ? 'text-rose-700 dark:text-[#FF003C]'
                            : 'text-amber-700 dark:text-[#FCEE0A]'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {quickResult.status !== 'offline' && (
                          <span
                            className={`px-3 py-1 text-sm font-display font-extrabold tracking-wider ${
                              quickResult.status === 'safe'
                                ? 'bg-emerald-700 text-white dark:bg-emerald-400 dark:text-[#0A0A12]'
                                : 'bg-rose-700 text-white dark:bg-[#FF003C] dark:text-white'
                            }`}
                          >
                            {quickResult.status === 'safe'
                              ? copy.wifiGuide.verdictSafe
                              : copy.wifiGuide.verdictUnsafe}
                          </span>
                        )}
                        <h3 className="text-lg sm:text-xl font-display font-extrabold text-slate-900 dark:text-white">
                          {quickResult.headline}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                        {quickResult.summary}
                      </p>
                      <p className="text-xs sm:text-sm font-mono text-slate-600 dark:text-slate-300">
                        {quickResult.signalTip}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12]/80 p-4 sm:p-5 space-y-2.5">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-700 dark:text-[#00F0FF]">
                        {copy.wifiGuide.whySafeUnsafeHeading}
                      </h4>
                      <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        {quickResult.reasons.map((reason) => (
                          <li key={reason} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-1 ${
                                quickResult.status === 'safe'
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-rose-600 dark:text-[#FF003C]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12]/80 p-4 sm:p-5 space-y-2.5">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-[#FCEE0A]">
                        {copy.wifiGuide.nextStepsHeading}
                      </h4>
                      <ul className="space-y-2 text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                        {quickResult.nextSteps.map((step) => (
                          <li key={step} className="flex items-start gap-2.5">
                            <span
                              className="text-cyan-700 dark:text-[#FCEE0A] font-mono font-bold"
                              aria-hidden="true"
                            >
                              &gt;
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Optional Collapsed Advanced Manual Inspector */}
          <div className="pt-3 border-t border-slate-200 dark:border-[#00F0FF]/20">
            <button
              type="button"
              onClick={() => setShowManualAudit((prev) => !prev)}
              aria-expanded={showManualAudit}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-semibold text-cyan-800 dark:text-[#00F0FF] hover:text-cyan-600 dark:hover:text-[#FCEE0A] transition-colors"
            >
              {showManualAudit ? (
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {showManualAudit
                  ? copy.wifiGuide.advancedToggleHide
                  : copy.wifiGuide.advancedToggleShow}
              </span>
            </button>

            {showManualAudit && (
              <div className="mt-5 space-y-6 pt-4 border-t border-slate-200 dark:border-[#00F0FF]/20">
                <div className="cyber-clip-sm border border-cyan-500/40 dark:border-[#00F0FF]/35 bg-cyan-50/60 dark:bg-[#00F0FF]/10 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200">
                  <Info
                    className="w-4 h-4 text-cyan-700 dark:text-[#00F0FF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{copy.wifiGuide.detectorBrowserNote}</span>
                </div>

                <form onSubmit={handleDetectorSubmit} className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {copy.wifiGuide.presetsLabel}
                    </span>
                    {presets.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleApplyPreset(preset.input)}
                        className="cyber-clip-sm px-2.5 py-1.5 text-xs font-mono border border-slate-300 dark:border-[#00F0FF]/35 bg-slate-50 dark:bg-[#0A0A12] text-slate-700 dark:text-[#00F0FF] hover:border-cyan-600 dark:hover:border-[#FCEE0A] transition-colors"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="lg:col-span-5 space-y-1.5">
                      <label
                        htmlFor="wifi-ssid-input"
                        className="block text-xs font-display font-bold tracking-wide text-slate-900 dark:text-[#00F0FF]"
                      >
                        {copy.wifiGuide.ssidLabel}
                      </label>
                      <input
                        id="wifi-ssid-input"
                        type="text"
                        maxLength={64}
                        value={wifiInput.ssid}
                        onChange={(e) =>
                          setWifiInput((prev) => ({ ...prev, ssid: e.target.value }))
                        }
                        placeholder={copy.wifiGuide.ssidPlaceholder}
                        spellCheck={false}
                        className="w-full cyber-clip-sm border border-slate-300 dark:border-[#00F0FF]/45 bg-slate-50 dark:bg-[#0A0A12] px-3.5 py-2.5 text-base sm:text-sm font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                      />
                    </div>

                    <div className="lg:col-span-7 space-y-1.5">
                      <div className="text-xs font-display font-bold tracking-wide text-slate-900 dark:text-[#00F0FF]">
                        {copy.wifiGuide.envLabel}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {environmentOptions.map((opt) => {
                          const active = wifiInput.environment === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                setWifiInput((prev) => ({
                                  ...prev,
                                  environment: opt.id,
                                }))
                              }
                              className={`cyber-clip-sm px-2.5 py-2 text-xs font-mono border text-left transition-colors ${
                                active
                                  ? 'border-cyan-600 bg-cyan-50 text-cyan-900 dark:border-[#FCEE0A] dark:bg-[#FCEE0A]/15 dark:text-[#FCEE0A] font-bold'
                                  : 'border-slate-300 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] text-slate-700 dark:text-slate-300 hover:border-cyan-500'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-6 space-y-2">
                      <div className="text-xs font-display font-bold tracking-wide text-slate-900 dark:text-[#00F0FF]">
                        {copy.wifiGuide.securityLabel}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {securityOptions.map((opt) => {
                          const active = wifiInput.securityType === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                setWifiInput((prev) => ({
                                  ...prev,
                                  securityType: opt.id,
                                }))
                              }
                              className={`cyber-clip-sm px-3 py-2.5 text-xs font-mono border text-left transition-colors ${
                                active
                                  ? 'border-cyan-600 bg-cyan-50 text-cyan-900 dark:border-[#FCEE0A] dark:bg-[#FCEE0A]/15 dark:text-[#FCEE0A] font-bold'
                                  : 'border-slate-300 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] text-slate-700 dark:text-slate-300 hover:border-cyan-500'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-2">
                      <div className="text-xs font-display font-bold tracking-wide text-slate-900 dark:text-[#00F0FF]">
                        {copy.wifiGuide.signalsLabel}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {signalOptions.map((sig) => {
                          const active = wifiInput.signals[sig.key];
                          return (
                            <button
                              key={sig.key}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleSignal(sig.key)}
                              className={`cyber-clip-sm px-3 py-2 text-xs font-mono border text-left flex items-start gap-2 transition-colors ${
                                active
                                  ? 'border-rose-600 bg-rose-50 text-rose-900 dark:border-[#FF003C] dark:bg-[#FF003C]/15 dark:text-rose-200 font-semibold'
                                  : 'border-slate-300 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] text-slate-700 dark:text-slate-300 hover:border-cyan-500'
                              }`}
                            >
                              {active ? (
                                <AlertTriangle
                                  className="w-3.5 h-3.5 text-rose-600 dark:text-[#FF003C] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Circle
                                  className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{sig.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="cyber-cta-clip inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FCEE0A] hover:bg-[#ffe938] text-[#0A0A12] font-display font-bold text-xs sm:text-sm tracking-wide transition-transform active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                    >
                      <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{copy.wifiGuide.checkBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleResetDetector}
                      className="cyber-clip-sm inline-flex items-center gap-1.5 px-4 py-2.5 border border-slate-300 dark:border-[#00F0FF]/40 text-xs font-mono text-slate-700 dark:text-[#00F0FF] hover:border-cyan-600 dark:hover:border-[#FCEE0A]"
                    >
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{copy.wifiGuide.clearBtn}</span>
                    </button>
                  </div>
                </form>

                {manualResult && (
                  <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-[#00F0FF]/25">
                    <div
                      role="status"
                      className={`cyber-clip-sm border-2 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        manualResult.isSafe
                          ? 'border-emerald-500 bg-emerald-50/90 dark:border-emerald-400 dark:bg-emerald-500/15'
                          : 'border-rose-600 bg-rose-50/90 dark:border-[#FF003C] dark:bg-[#FF003C]/15'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        {manualResult.isSafe ? (
                          <ShieldCheck
                            className="w-8 h-8 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <WifiOff
                            className="w-8 h-8 text-rose-700 dark:text-[#FF003C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span
                              className={`px-2.5 py-0.5 text-xs sm:text-sm font-display font-extrabold tracking-wider ${
                                manualResult.isSafe
                                  ? 'bg-emerald-700 text-white dark:bg-emerald-400 dark:text-[#0A0A12]'
                                  : 'bg-rose-700 text-white dark:bg-[#FF003C] dark:text-white'
                              }`}
                            >
                              {manualResult.isSafe
                                ? copy.wifiGuide.verdictSafe
                                : copy.wifiGuide.verdictUnsafe}
                            </span>
                            <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">
                              {manualResult.ssid}
                            </span>
                          </div>
                          <p
                            className={`text-sm font-medium ${
                              manualResult.isSafe
                                ? 'text-emerald-950 dark:text-emerald-200'
                                : 'text-rose-950 dark:text-rose-100'
                            }`}
                          >
                            {manualResult.isSafe
                              ? copy.wifiGuide.verdictSafeSub
                              : copy.wifiGuide.verdictUnsafeSub}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right font-mono">
                          <div className="text-[11px] uppercase text-slate-500 dark:text-slate-300">
                            {copy.wifiGuide.riskScoreLabel}
                          </div>
                          <div className="text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                            {manualResult.score}/100
                          </div>
                        </div>
                        <RiskIndicator
                          level={manualResult.riskLevel}
                          labels={copy.risk}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                      <div className="lg:col-span-7 space-y-3">
                        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-[#00F0FF]">
                          {copy.wifiGuide.detectedThreatsHeading} (
                          {manualResult.findings.length})
                        </h3>

                        {manualResult.findings.length === 0 ? (
                          <div className="cyber-clip-sm border border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-500/10 p-4 text-sm text-emerald-900 dark:text-emerald-300 flex items-center gap-2.5">
                            <CheckCircle2
                              className="w-4 h-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{copy.wifiGuide.noThreatsMsg}</span>
                          </div>
                        ) : (
                          <div className="space-y-2.5">
                            {manualResult.findings.map((finding) => (
                              <div
                                key={finding.id}
                                className="cyber-clip-sm border border-rose-500/40 dark:border-[#FF003C]/45 bg-white dark:bg-[#0A0A12]/90 p-3.5 space-y-1.5"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-sm font-display font-bold text-slate-900 dark:text-white">
                                    {finding.title}
                                  </span>
                                  <RiskIndicator
                                    level={finding.severity}
                                    compact
                                    labels={copy.risk}
                                  />
                                </div>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                  {finding.explanation}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="lg:col-span-5 space-y-4">
                        <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/35 bg-slate-50 dark:bg-[#0A0A12]/80 p-4 space-y-2.5">
                          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-700 dark:text-[#00F0FF]">
                            {copy.wifiGuide.actionsHeading}
                          </h3>
                          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            {manualResult.recommendations.map((rec) => (
                              <li key={rec} className="flex items-start gap-2">
                                <span
                                  className="text-cyan-700 dark:text-[#FCEE0A] font-mono font-bold"
                                  aria-hidden="true"
                                >
                                  &gt;
                                </span>
                                <span>{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {manualResult.passedChecks.length > 0 && (
                          <div className="cyber-clip-sm border border-emerald-500/35 bg-emerald-50/50 dark:bg-emerald-500/10 p-4 space-y-2">
                            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                              {copy.wifiGuide.passedChecksHeading}
                            </h3>
                            <ul className="space-y-1.5 text-xs text-emerald-900 dark:text-emerald-300">
                              {manualResult.passedChecks.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <CheckCircle2
                                    className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </CyberPanel>

      {/* Golden Rule Banner for Banking / Sensitive Transactions */}
      <div className="cyber-clip-sm border border-rose-500/55 dark:border-[#FF003C]/65 bg-rose-50/80 dark:bg-[#FF003C]/12 px-3 sm:px-4 py-3.5 flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-slate-800 dark:text-slate-100">
        <ShieldAlert
          className="w-4 h-4 text-rose-700 dark:text-[#FF003C] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p>
          <strong className="font-display text-xs tracking-wide mr-1.5 text-rose-800 dark:text-[#FCEE0A]">
            {copy.wifiGuide.goldenRuleTitle}
          </strong>
          {copy.wifiGuide.goldenRuleBody}
        </p>
      </div>

      {/* Daily Use Location Explorer: Airports, Railway Stations, Cafes, Hotels */}
      <CyberPanel
        tag="Daily Public Locations"
        coord={selectedLocation.place}
      >
        <div className="space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              {copy.wifiGuide.locationsHeading}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {copy.wifiGuide.locationsSub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {locations.map((loc) => {
              const Icon = LOCATION_ICONS[loc.id];
              const isSelected = loc.id === selectedLocation.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedLocationId(loc.id)}
                  className={`cyber-clip-sm text-left p-4 border transition-colors flex items-center gap-3 ${
                    isSelected
                      ? 'border-cyan-600 dark:border-[#FCEE0A] bg-cyan-50 dark:bg-[#00F0FF]/12 text-slate-900 dark:text-[#FCEE0A]'
                      : 'border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] text-slate-700 dark:text-slate-300 hover:border-cyan-600/60 dark:hover:border-[#00F0FF]'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isSelected
                        ? 'text-cyan-700 dark:text-[#FCEE0A]'
                        : 'text-slate-500 dark:text-[#00F0FF]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-sm font-display font-bold tracking-wide">
                    {loc.place}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
            <div className="lg:col-span-4 cyber-clip-sm border border-rose-500/45 dark:border-[#FF003C]/50 bg-rose-50/60 dark:bg-[#FF003C]/10 p-4 space-y-2">
              <div className="text-xs font-mono font-bold tracking-wide text-rose-700 dark:text-[#FF003C]">
                {copy.wifiGuide.fakeSsidLabel}
              </div>
              <div className="font-mono text-sm font-bold text-slate-900 dark:text-white break-words">
                {selectedLocation.fakeSsidExample}
              </div>
            </div>

            <div className="lg:col-span-4 cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-4 space-y-2">
              <div className="text-xs font-mono font-bold tracking-wide text-amber-700 dark:text-[#FCEE0A]">
                {copy.wifiGuide.trapLabel}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedLocation.trapDescription}
              </p>
            </div>

            <div className="lg:col-span-4 cyber-clip-sm border border-emerald-500/45 dark:border-emerald-400/50 bg-emerald-50/60 dark:bg-emerald-500/10 p-4 space-y-2">
              <div className="text-xs font-mono font-bold tracking-wide text-emerald-700 dark:text-emerald-400">
                {copy.wifiGuide.safeMoveLabel}
              </div>
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
                {selectedLocation.safeMove}
              </p>
            </div>
          </div>
        </div>
      </CyberPanel>

      {/* 4 Core Public Wi-Fi Risk Breakdowns */}
      <div className="space-y-4">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
            {copy.wifiGuide.threatsHeading}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {copy.wifiGuide.threatsSub}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {riskTopics.map((topic) => (
            <CyberPanel
              key={topic.id}
              variant={topic.riskLevel === 'high' ? 'danger' : 'yellow'}
              tag={topic.code}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white">
                    {topic.title}
                  </h3>
                  <RiskIndicator level={topic.riskLevel} compact labels={copy.risk} />
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {topic.summary}
                </p>

                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-rose-700 dark:text-[#FF003C]">
                    {copy.wifiGuide.warningSignsLabel}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {topic.warningSigns.map((sign) => (
                      <li key={sign} className="flex items-start gap-2">
                        <span
                          className="text-rose-600 dark:text-[#FF003C] font-mono font-bold"
                          aria-hidden="true"
                        >
                          !
                        </span>
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="cyber-clip-sm border border-cyan-500/40 dark:border-[#00F0FF]/40 bg-cyan-50/50 dark:bg-[#00F0FF]/10 p-3.5 space-y-1">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-800 dark:text-[#00F0FF]">
                    {copy.wifiGuide.protectionLabel}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                    {topic.protection}
                  </p>
                </div>
              </div>
            </CyberPanel>
          ))}
        </div>
      </div>
    </div>
  );
}
