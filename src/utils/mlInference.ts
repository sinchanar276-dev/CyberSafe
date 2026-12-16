import mlModels from '../data/mlModels.json';
import type {
  MlAssessment,
  MlFeatureContribution,
  MlModelBenchmark,
} from '../types/cybersafe';

const FEATURE_LABELS: Record<string, string> = {
  url_length_norm: 'URL length',
  hostname_length_norm: 'Hostname length',
  subdomain_depth_norm: 'Subdomain nesting',
  hyphen_count_norm: 'Domain hyphen count',
  digit_ratio_host: 'Digits in domain',
  has_ip_host: 'Raw IP host',
  has_at_symbol: '"@" authority mask',
  has_punycode_or_non_ascii: 'Punycode / non-ASCII',
  is_explicit_http: 'Unencrypted HTTP',
  is_shortener: 'URL shortener domain',
  has_high_risk_tld: 'High-risk TLD',
  has_typosquat: 'Brand typosquatting',
  has_brand_unofficial: 'Unofficial brand domain',
  suspicious_kw_count_norm: 'Suspicious keyword density',
  suspicious_kw_in_host: 'Trigger keyword in domain',
  has_non_standard_port: 'Non-standard port',
  has_double_slash_path: 'Redirect "//" path',
  has_executable_ext: 'Executable download link',
  encoded_tokens_norm: 'Percent-encoded obfuscation',
  is_known_official_domain: 'Verified official root domain',
  meta_has_url: 'Embedded link present',
  meta_has_risky_url: 'Shortened / risky link',
  meta_imperative_action: 'Imperative action verb',
  meta_protective_warning: 'Anti-scam advisory phrasing',
  meta_exclamation_density: 'Exclamation urgency',
};

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'you', 'your', 'are', 'this', 'that', 'with', 'from',
  'have', 'has', 'was', 'were', 'will', 'can', 'not', 'all', 'but', 'our',
  'out', 'any', 'into', 'been', 'only', 'via', 'per', 'now', 'one',
]);

const URL_EXTRACT_RX =
  /\b((?:https?:\/\/|www\.)[^\s<>"{}|\\^`[\]]+|\b(?:bit\.ly|tinyurl\.com|t\.co|rb\.gy|cutt\.ly|shorturl\.at|wa\.me|t\.me)\/[^\s<>"{}|\\^`[\]]+)/gi;

function sigmoid(z: number): number {
  if (z >= 35) return 1;
  if (z <= -35) return 0;
  return 1 / (1 + Math.exp(-z));
}

export function formatMlFeatureName(raw: string): string {
  if (FEATURE_LABELS[raw]) return FEATURE_LABELS[raw];
  return raw.replace(/__num__/g, '#').replace(/__url__/g, '<url>').replace(/_/g, ' ');
}

export interface UrlMlFeaturesInput {
  trimmedUrl: string;
  hostname: string;
  subdomainDepth: number;
  hyphenCount: number;
  hasIp: boolean;
  hasAt: boolean;
  hasPunycode: boolean;
  isExplicitHttp: boolean;
  isShortener: boolean;
  hasHighRiskTld: boolean;
  hasTyposquat: boolean;
  hasBrandUnofficial: boolean;
  matchedKeywordCount: number;
  keywordInHost: boolean;
  hasNonStandardPort: boolean;
  hasDoubleSlash: boolean;
  hasExecutableExt: boolean;
  encodedCount: number;
  isKnownOfficialDomain: boolean;
}

export function predictUrlMl(input: UrlMlFeaturesInput): MlAssessment {
  const digitCount = (input.hostname.match(/\d/g) || []).length;
  const digitRatio = digitCount / Math.max(1, input.hostname.length);

  const vector = [
    Math.min(input.trimmedUrl.length, 180) / 180,
    Math.min(input.hostname.length, 80) / 80,
    Math.min(input.subdomainDepth, 4) / 4,
    Math.min(input.hyphenCount, 5) / 5,
    digitRatio,
    input.hasIp ? 1 : 0,
    input.hasAt ? 1 : 0,
    input.hasPunycode ? 1 : 0,
    input.isExplicitHttp ? 1 : 0,
    input.isShortener ? 1 : 0,
    input.hasHighRiskTld ? 1 : 0,
    input.hasTyposquat ? 1 : 0,
    input.hasBrandUnofficial ? 1 : 0,
    Math.min(input.matchedKeywordCount, 5) / 5,
    input.keywordInHost ? 1 : 0,
    input.hasNonStandardPort ? 1 : 0,
    input.hasDoubleSlash ? 1 : 0,
    input.hasExecutableExt ? 1 : 0,
    Math.min(input.encodedCount, 6) / 6,
    input.isKnownOfficialDomain ? 1 : 0,
  ];

  const { featureNames, weights, bias } = mlModels.urlModel;
  let z = bias;
  const contributions: MlFeatureContribution[] = [];

  for (let i = 0; i < vector.length; i++) {
    const xVal = vector[i] ?? 0;
    const weight = weights[i] ?? 0;
    const contrib = xVal * weight;
    z += contrib;
    if (xVal > 0 && Math.abs(contrib) >= 0.08) {
      contributions.push({
        feature: formatMlFeatureName(featureNames[i] ?? `f_${i}`),
        weight,
        contribution: Number(contrib.toFixed(3)),
      });
    }
  }

  contributions.sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution));
  const probability = sigmoid(z);
  const percent = Math.round(probability * 100);

  return {
    probability: Number(probability.toFixed(4)),
    percent,
    label: probability >= 0.5 ? 'suspicious' : 'benign',
    modelName: 'Lexical Logistic Regression (20 features)',
    topSignals: contributions.slice(0, 4),
  };
}

function tokenizeMessage(text: string): string[] {
  const normalized = text
    .replace(URL_EXTRACT_RX, ' __url__ ')
    .toLowerCase()
    .replace(/\d+/g, ' __num__ ');

  const rawWords = normalized.match(/[a-z_]+/g) || [];
  const filtered = rawWords.filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
  const tokens = [...filtered];

  for (let i = 0; i < filtered.length - 1; i++) {
    tokens.push(`${filtered[i]}_${filtered[i + 1]}`);
  }
  return tokens;
}

export function predictMessageMl(text: string): MlAssessment {
  const { vocab, idf, metaFeatureNames, weights, bias } = mlModels.messageModel;
  const vocabIndex = new Map<string, number>();
  vocab.forEach((term, idx) => vocabIndex.set(term, idx));

  const tokens = tokenizeMessage(text);
  const counts = new Map<string, number>();
  for (const tok of tokens) {
    counts.set(tok, (counts.get(tok) ?? 0) + 1);
  }

  const tfidfVec = new Array<number>(vocab.length).fill(0);
  for (const [term, cnt] of counts.entries()) {
    const idx = vocabIndex.get(term);
    if (idx !== undefined) {
      const tf = 1 + Math.log(cnt);
      tfidfVec[idx] = tf * (idf[idx] ?? 1);
    }
  }

  const norm = Math.sqrt(tfidfVec.reduce((sum, v) => sum + v * v, 0));
  if (norm > 0) {
    for (let i = 0; i < tfidfVec.length; i++) {
      tfidfVec[i] /= norm;
    }
  }

  const links = text.match(URL_EXTRACT_RX) || [];
  const hasUrl = links.length > 0 ? 1 : 0;
  const hasRiskyUrl = links.some((l) =>
    /(bit\.ly|tinyurl\.com|t\.co|rb\.gy|cutt\.ly|shorturl\.at|http:\/\/|\d+\.\d+\.\d+\.\d+|\.(xyz|top|tk|ml|ga|cf|apk))/i.test(
      l
    )
  )
    ? 1
    : 0;
  const hasImperative = /\b(share|send|provide|enter|click|scan|pay|transfer)\b/i.test(text)
    ? 1
    : 0;
  const hasProtective =
    /\b(do\s+not\s+share|never\s+share|ignore\s+calls|if\s+not\s+done\s+by\s+you|no\s+action\s+is\s+required|never\s+enter)\b/i.test(
      text
    )
      ? 1
      : 0;
  const exclamCount = (text.match(/!/g) || []).length;
  const exclamNorm = Math.min(exclamCount, 4) / 4;

  const metaVec = [hasUrl, hasRiskyUrl, hasImperative, hasProtective, exclamNorm];
  const allFeatures = [...tfidfVec, ...metaVec];
  const allNames = [...vocab, ...metaFeatureNames];

  let z = bias;
  const contributions: MlFeatureContribution[] = [];

  for (let i = 0; i < allFeatures.length; i++) {
    const xVal = allFeatures[i] ?? 0;
    const weight = weights[i] ?? 0;
    const contrib = xVal * weight;
    z += contrib;
    if (xVal > 0 && Math.abs(contrib) >= 0.06) {
      contributions.push({
        feature: formatMlFeatureName(allNames[i] ?? `f_${i}`),
        weight,
        contribution: Number(contrib.toFixed(3)),
      });
    }
  }

  contributions.sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution));
  const probability = sigmoid(z);
  const percent = Math.round(probability * 100);

  return {
    probability: Number(probability.toFixed(4)),
    percent,
    label: probability >= 0.5 ? 'suspicious' : 'benign',
    modelName: `TF-IDF (${vocab.length} n-grams) + Logistic Regression`,
    topSignals: contributions.slice(0, 4),
  };
}

export function getMlBenchmarks(): {
  methodology: string;
  url: MlModelBenchmark;
  message: MlModelBenchmark;
} {
  return {
    methodology: mlModels.methodology,
    url: mlModels.evaluation.url as MlModelBenchmark,
    message: mlModels.evaluation.message as MlModelBenchmark,
  };
}
