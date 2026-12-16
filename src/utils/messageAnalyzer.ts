import type {
  MessageAnalysisResult,
  MessageChannel,
  MessageIndicatorHit,
  RiskLevel,
  TextHighlightSpan,
} from '../types/cybersafe';
import { predictMessageMl } from './mlInference';

interface RulePattern {
  id: string;
  category: string;
  title: string;
  points: number;
  severity: RiskLevel;
  explanation: string;
  patterns: RegExp[];
}

const SCAM_RULES: RulePattern[] = [
  {
    id: 'otp-pin-request',
    category: 'Credential & OTP Theft',
    title: 'Requests OTP, PIN, CVV, or password',
    points: 30,
    severity: 'high',
    explanation:
      'No legitimate bank, government office, or delivery agent ever asks you to share an OTP, PIN, CVV, or password via message or phone call.',
    patterns: [
      /\b(share|send|provide|enter|verify|confirm)\s+(your\s+)?(otp|one[\s-]?time[\s-]?password|upi\s*pin|atm\s*pin|pin|cvv|passcode|password)\b/gi,
      /\b(otp|cvv|upi\s*pin|verification\s*code|6[\s-]?digit\s*code)\b/gi,
    ],
  },
  {
    id: 'bank-kyc-details',
    category: 'Financial Data Harvesting',
    title: 'Requests bank, card, or KYC identity details',
    points: 25,
    severity: 'high',
    explanation:
      'Scammers impersonate banks and payment apps using urgent "KYC expired" or "account verification" excuses to steal banking credentials and identity documents.',
    patterns: [
      /\b(update|complete|verify|pending)\s+(your\s+)?(kyc|pan\s*card|aadhaar|bank\s*details|account\s*details)\b/gi,
      /\b(kyc\s*(expired|update|suspended|pending)|pan\s*card|aadhaar\s*number|account\s*number|ifsc\s*code|credit\s*card\s*number|debit\s*card|net\s*banking|card\s*expiry)\b/gi,
    ],
  },
  {
    id: 'urgent-pressure',
    category: 'Urgency & Fear Tactics',
    title: 'Creates artificial urgency or threats',
    points: 20,
    severity: 'medium',
    explanation:
      'Fraudsters pressure victims to act within minutes or hours ("account blocked today", "SIM deactivated", "digital arrest") so they panic and skip verification.',
    patterns: [
      /\b(urgent|immediately|act\s*now|final\s*notice|last\s*warning|expires?\s*today|within\s*\d+\s*(hours?|hrs?|minutes?|mins?))\b/gi,
      /\b(account\s*(will\s*be\s*)?(blocked|suspended|deactivated|frozen|closed)|sim\s*(will\s*be\s*)?(blocked|deactivated)|digital\s*arrest|legal\s*action|arrest\s*warrant|police\s*case|disconnect(ed)?\s*tonight)\b/gi,
    ],
  },
  {
    id: 'fake-prize',
    category: 'Fake Prize / Lottery',
    title: 'Claims unexpected lottery, prize, or reward win',
    points: 25,
    severity: 'high',
    explanation:
      'You cannot win a lottery, lucky draw, or cash prize you never entered. These scams trick victims into paying "processing fees" or clicking malicious links.',
    patterns: [
      /\b(congratulations|you\s*(have\s*)?won|lucky\s*(winner|draw)|jackpot|lottery\s*winner|cash\s*prize|claim\s*(your\s*)?(prize|reward|gift|bonus)|unclaimed\s*reward|selected\s*as\s*(a\s*)?winner)\b/gi,
    ],
  },
  {
    id: 'payment-qr-request',
    category: 'Fraudulent Payment',
    title: 'Asks for upfront fee, gift card, or QR scan to receive money',
    points: 25,
    severity: 'high',
    explanation:
      'Entering your UPI PIN or scanning a QR code always sends money OUT of your account—it is never required to receive a refund or payment.',
    patterns: [
      /\b(processing\s*fee|registration\s*fee|advance\s*fee|pay\s*fee|refundable\s*deposit|customs\s*duty\s*fee)\b/gi,
      /\b(scan\s*(the\s*)?qr|enter\s*(your\s*)?upi\s*pin\s*to\s*receive|receive\s*money|gift\s*card|google\s*play\s*card|send\s*money\s*to\s*claim)\b/gi,
    ],
  },
  {
    id: 'fake-job-offer',
    category: 'Employment Scam',
    title: 'Promises easy work-from-home or daily task income',
    points: 22,
    severity: 'high',
    explanation:
      'Unsolicited messages offering high daily pay for liking videos, rating hotels, or simple Telegram tasks are classic task-scam traps.',
    patterns: [
      /\b(part[\s-]?time\s*job|work\s*from\s*home|daily\s*(income|earning|payout)|earn\s*(rs\.?|inr|₹)?\s*\d[\d,]*\s*(per\s*day|daily|weekly)|no\s*experience\s*needed|like\s*and\s*earn|subscribe\s*and\s*earn|telegram\s*task|hr\s*department\s*hiring)\b/gi,
    ],
  },
  {
    id: 'authority-impersonation',
    category: 'Brand / Authority Impersonation',
    title: 'Claims to be an Indian bank, courier, TRAI, or government agency',
    points: 15,
    severity: 'medium',
    explanation:
      'Scammers misuse trusted Indian names (RBI, SBI, HDFC, TRAI, Income Tax, India Post, electricity boards, cyber police) to gain instant credibility. Verify independently through official websites or apps.',
    patterns: [
      /\b(reserve\s*bank|rbi|trai|uidai|epfo|income\s*tax|customs\s*department|cyber\s*police|cbi|narcotics|electricity\s*board|bescom|msedcl|india\s*post|bluedart|delhivery|irctc|fastag|sbi|hdfc|icici|axis\s*bank|paytm|phonepe|bhim|bank\s*manager|customer\s*care\s*executive)\b/gi,
    ],
  },
  {
    id: 'unusual-financial-offer',
    category: 'Too-Good-To-Be-True Offer',
    title: 'Promises guaranteed profits or instant pre-approved loans',
    points: 20,
    severity: 'medium',
    explanation:
      'Guaranteed high investment returns, doubled money, or zero-document instant loans are hallmark hooks of financial fraud and predatory loan apps.',
    patterns: [
      /\b(double\s*your\s*money|guaranteed\s*(return|profit)|100%\s*profit|risk[\s-]?free\s*(profit|investment)|instant\s*loan\s*approved|pre[\s-]?approved\s*loan|zero\s*interest\s*loan|0%\s*interest|investment\s*scheme)\b/gi,
    ],
  },
];

const URL_EXTRACT_REGEX = /\b((?:https?:\/\/|www\.)[^\s<>"{}|\\^`[\]]+|\b(?:bit\.ly|tinyurl\.com|t\.co|rb\.gy|cutt\.ly|shorturl\.at|wa\.me|t\.me)\/[^\s<>"{}|\\^`[\]]+)/gi;

function mergeHighlights(spans: TextHighlightSpan[]): TextHighlightSpan[] {
  if (spans.length === 0) return [];
  const sorted = [...spans].sort((a, b) => a.start - b.start || b.end - a.end);
  const merged: TextHighlightSpan[] = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const prev = merged[merged.length - 1];
    const curr = sorted[i];
    if (curr.start < prev.end) {
      if (curr.end > prev.end) {
        prev.end = curr.end;
      }
      if (curr.severity === 'high') {
        prev.severity = 'high';
      }
    } else {
      merged.push(curr);
    }
  }
  return merged;
}

export function analyzeScamMessage(
  text: string,
  channel: MessageChannel
): MessageAnalysisResult {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const indicators: MessageIndicatorHit[] = [];
  const rawHighlights: TextHighlightSpan[] = [];

  if (!trimmed) {
    return {
      channel,
      originalText: text,
      wordCount: 0,
      charCount: 0,
      score: 0,
      riskLevel: 'low',
      indicators: [],
      highlights: [],
      recommendedActions: [],
    };
  }

  for (const rule of SCAM_RULES) {
    const matchedPhrases = new Set<string>();
    for (const pattern of rule.patterns) {
      const regex = new RegExp(pattern.source, pattern.flags);
      let match: RegExpExecArray | null;
      while ((match = regex.exec(text)) !== null) {
        const phrase = match[0].trim();
        if (phrase) {
          matchedPhrases.add(phrase);
          rawHighlights.push({
            start: match.index,
            end: match.index + match[0].length,
            phrase,
            category: rule.category,
            severity: rule.severity,
          });
        }
        if (match.index === regex.lastIndex) {
          regex.lastIndex++;
        }
      }
    }

    if (matchedPhrases.size > 0) {
      indicators.push({
        id: rule.id,
        category: rule.category,
        title: rule.title,
        points: rule.points,
        severity: rule.severity,
        explanation: rule.explanation,
        matchedPhrases: Array.from(matchedPhrases),
      });
    }
  }

  // Check for suspicious links in message text
  const foundLinks = new Set<string>();
  const linkRegex = new RegExp(URL_EXTRACT_REGEX.source, URL_EXTRACT_REGEX.flags);
  let linkMatch: RegExpExecArray | null;
  while ((linkMatch = linkRegex.exec(text)) !== null) {
    const link = linkMatch[0].trim();
    foundLinks.add(link);
    rawHighlights.push({
      start: linkMatch.index,
      end: linkMatch.index + linkMatch[0].length,
      phrase: link,
      category: 'Suspicious Link',
      severity: 'medium',
    });
  }

  if (foundLinks.size > 0) {
    const linksArray = Array.from(foundLinks);
    const hasShortOrIp = linksArray.some((l) =>
      /(bit\.ly|tinyurl\.com|t\.co|rb\.gy|cutt\.ly|shorturl\.at|http:\/\/|\d+\.\d+\.\d+\.\d+|\.(xyz|top|tk|ml|ga|cf|apk))/i.test(
        l
      )
    );
    indicators.push({
      id: 'suspicious-links',
      category: 'Embedded Links',
      title: hasShortOrIp
        ? 'Contains shortened, unencrypted, or suspicious web link'
        : 'Contains clickable external web link',
      points: hasShortOrIp ? 22 : 12,
      severity: hasShortOrIp ? 'high' : 'medium',
      explanation: hasShortOrIp
        ? 'The message embeds a shortened or high-risk link that hides the true destination. Never tap links inside unexpected messages.'
        : 'Unexpected messages with external links are a common phishing delivery method. Inspect the link in the CyberSafe URL Checker first.',
      matchedPhrases: linksArray,
    });
  }

  const mlAssessment = predictMessageMl(trimmed);
  const rawScore = indicators.reduce((sum, item) => sum + item.points, 0);
  const ruleScore = Math.min(100, rawScore);
  const score = Math.min(100, Math.round(0.45 * ruleScore + 0.55 * mlAssessment.percent));

  let riskLevel: RiskLevel = 'low';
  if (score >= 55) {
    riskLevel = 'high';
  } else if (score >= 25) {
    riskLevel = 'medium';
  }

  const recommendedActions: string[] = [];
  if (riskLevel === 'high') {
    recommendedActions.push(
      'Do not reply, tap any links, scan QR codes, or share OTPs/PINs.',
      'Delete the message and block/report the sender on your SMS, WhatsApp, or email app.',
      'If the message claims to be from your bank or courier, open their official app directly—never use phone numbers or links inside the message.'
    );
  } else if (riskLevel === 'medium') {
    recommendedActions.push(
      'Pause and verify the claim through an independent official website or customer care number.',
      'Copy any links into the CyberSafe URL Checker before opening them.',
      'Never pay advance fees or share personal identity numbers with unverified contacts.'
    );
  } else {
    recommendedActions.push(
      'No common scam phrases or high-probability fraud patterns were flagged.',
      'Still verify the sender’s address or phone number if money, personal data, or a login is requested.',
      'Remember that newly crafted scams may use polite, ordinary wording without classic trigger phrases.'
    );
  }

  return {
    channel,
    originalText: text,
    wordCount: words,
    charCount: trimmed.length,
    score,
    ruleScore,
    mlAssessment,
    riskLevel,
    indicators,
    highlights: mergeHighlights(rawHighlights),
    recommendedActions,
  };
}
