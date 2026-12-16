export type Language = 'en' | 'hi' | 'kn';

export type ThemeMode = 'dark' | 'light';

export type ActiveView =
  | 'home'
  | 'url-checker'
  | 'message-analyzer'
  | 'password-checker'
  | 'wifi-safety'
  | 'app-safety'
  | 'emergency'
  | 'account';

export type RiskLevel = 'low' | 'medium' | 'high';

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role: 'user' | 'admin';
  photoURL?: string;
}

export interface SavedScanRecord {
  id: string;
  user_id: string;
  scan_type: 'url' | 'message';
  target_summary: string;
  channel: string;
  risk_level: RiskLevel;
  score: number;
  findings_count: number;
  created_at: string;
}

export interface SecurityEventRecord {
  id: string;
  event_type: string;
  actor_email: string;
  ip_address: string;
  detail: string;
  severity: 'info' | 'warning' | 'critical';
  created_at: string;
}

export interface UrlRuleFinding {
  id: string;
  title: string;
  category: string;
  points: number;
  severity: RiskLevel;
  explanation: string;
  matchedDetail: string;
}

export interface UrlCheckHistoryItem {
  id: string;
  url: string;
  score: number;
  riskLevel: RiskLevel;
  checkedAt: string;
}

export interface MlFeatureContribution {
  feature: string;
  weight: number;
  contribution: number;
}

export interface MlAssessment {
  probability: number;
  percent: number;
  label: 'suspicious' | 'benign';
  modelName: string;
  topSignals: MlFeatureContribution[];
}

export interface MlConfusionMatrix {
  tp: number;
  fp: number;
  tn: number;
  fn: number;
}

export interface MlMetricsSummary {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  falsePositiveRate: number;
  rocAuc: number;
  confusionMatrix: MlConfusionMatrix;
}

export interface MlModelBenchmark {
  datasetSize: number;
  trainSize: number;
  testSize: number;
  positiveSamples: number;
  negativeSamples: number;
  vocabSize?: number;
  crossVal5FoldF1: number;
  baselineRuleEngine: MlMetricsSummary;
  logisticRegression: MlMetricsSummary;
  topFeatures: Array<{ feature: string; weight: number }>;
}

export interface UrlAnalysisResult {
  rawInput: string;
  normalizedUrl: string;
  isValidSyntax: boolean;
  parseError?: string;
  protocol: string;
  hostname: string;
  pathname: string;
  subdomainCount: number;
  urlLength: number;
  score: number;
  ruleScore?: number;
  mlAssessment?: MlAssessment;
  riskLevel: RiskLevel;
  findings: UrlRuleFinding[];
  passedChecks: string[];
  precautions: string[];
}

export type MessageChannel = 'sms' | 'whatsapp' | 'email';

export interface MessageIndicatorHit {
  id: string;
  category: string;
  title: string;
  points: number;
  severity: RiskLevel;
  explanation: string;
  matchedPhrases: string[];
}

export interface TextHighlightSpan {
  start: number;
  end: number;
  phrase: string;
  category: string;
  severity: RiskLevel;
}

export interface MessageAnalysisResult {
  channel: MessageChannel;
  originalText: string;
  wordCount: number;
  charCount: number;
  score: number;
  ruleScore?: number;
  mlAssessment?: MlAssessment;
  riskLevel: RiskLevel;
  indicators: MessageIndicatorHit[];
  highlights: TextHighlightSpan[];
  recommendedActions: string[];
}

export interface AppPermissionInfo {
  id: string;
  name: string;
  riskLevel: RiskLevel;
  summary: string;
  legitimateUse: string;
  redFlag: string;
}

export interface AppCategoryProfile {
  id: string;
  name: string;
  example: string;
  expectedPermissions: string[];
  dangerousPermissions: string[];
  guidance: string;
}

export interface QuizQuestion {
  id: string;
  category: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizProgress {
  currentIndex: number;
  answers: Record<string, number>;
  completed: boolean;
  bestScore: number;
  totalAttempts: number;
  lastUpdated: string;
}

export type PasswordStrengthTier = 'weak' | 'fair' | 'good' | 'strong';

export type PasswordCrackTier = 'instant' | 'minutes' | 'days' | 'years' | 'centuries';

export type PasswordFindingId =
  | 'too-short'
  | 'below-recommended-length'
  | 'common-password'
  | 'keyboard-sequence'
  | 'repeated-chars'
  | 'date-or-year-pattern'
  | 'limited-variety';

export type PasswordSuggestionId =
  | 'increase-length'
  | 'mix-case'
  | 'add-numbers'
  | 'add-symbols'
  | 'avoid-predictable'
  | 'avoid-personal-dates'
  | 'use-passphrase'
  | 'keep-unique-2fa';

export interface PasswordFinding {
  id: PasswordFindingId;
  severity: RiskLevel;
}

export interface PasswordAnalysisResult {
  length: number;
  uniqueChars: number;
  hasLowercase: boolean;
  hasUppercase: boolean;
  hasNumber: boolean;
  hasSymbol: boolean;
  entropyBits: number;
  crackTier: PasswordCrackTier;
  score: number;
  strengthTier: PasswordStrengthTier;
  findings: PasswordFinding[];
  suggestions: PasswordSuggestionId[];
  passedChecks: string[];
}

export interface WifiLocationScenario {
  id: 'airport' | 'railway' | 'cafe' | 'hotel';
  place: string;
  fakeSsidExample: string;
  trapDescription: string;
  safeMove: string;
}

export interface WifiRiskTopic {
  id: string;
  code: string;
  title: string;
  riskLevel: RiskLevel;
  summary: string;
  warningSigns: string[];
  protection: string;
}

export interface WifiChecklistItem {
  id: string;
  title: string;
  detail: string;
}

export type WifiSecurityType = 'open' | 'captive-portal' | 'wep' | 'wpa2-wpa3';

export type WifiEnvironmentType =
  | 'airport-railway'
  | 'cafe-hotel'
  | 'verified-staff'
  | 'personal-hotspot';

export interface WifiAuditInput {
  ssid: string;
  securityType: WifiSecurityType;
  environment: WifiEnvironmentType;
  signals: {
    duplicateSsid: boolean;
    asksSensitiveData: boolean;
    httpsWarning: boolean;
    autoConnected: boolean;
  };
}

export interface WifiRuleFinding {
  id: string;
  title: string;
  severity: RiskLevel;
  points: number;
  explanation: string;
}

export interface WifiAnalysisResult {
  ssid: string;
  score: number;
  isSafe: boolean;
  riskLevel: RiskLevel;
  findings: WifiRuleFinding[];
  passedChecks: string[];
  recommendations: string[];
}

export interface WifiDetectorPreset {
  id: string;
  label: string;
  input: WifiAuditInput;
}

export type WifiQuickLockChoice =
  | 'open-or-portal'
  | 'trusted-password'
  | 'personal-hotspot';

export type SignalQualityTier = 'strong' | 'moderate' | 'weak' | 'offline';

export type QuickScanVerdictStatus =
  | 'safe'
  | 'unsafe'
  | 'needs-lock-tap'
  | 'offline';

export interface BrowserSignalSnapshot {
  scannedAt: string;
  online: boolean;
  secureContext: boolean;
  connectionType: string;
  effectiveType: string | null;
  downlinkMbps: number | null;
  browserRttMs: number | null;
  probeOk: boolean;
  probeRedirected: boolean;
  probeLatencyMs: number | null;
  signalQuality: SignalQualityTier;
}

export interface WifiQuickScanResult {
  status: QuickScanVerdictStatus;
  headline: string;
  summary: string;
  signalTip: string;
  reasons: string[];
  nextSteps: string[];
}

