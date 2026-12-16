import type { RiskLevel, UrlAnalysisResult, UrlRuleFinding } from '../types/cybersafe';
import { predictUrlMl } from './mlInference';

const SHORTENER_DOMAINS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'rb.gy',
  'cutt.ly',
  'is.gd',
  'ow.ly',
  'shorturl.at',
  'tiny.cc',
  'buff.ly',
  'rebrand.ly',
  'bit.do',
  'surl.li',
  'v.gd',
  'mcaf.ee',
  'qr.ae',
  'short.io',
]);

const SUSPICIOUS_KEYWORDS = [
  'login',
  'signin',
  'sign-in',
  'verify',
  'verification',
  'secure',
  'security',
  'update',
  'account',
  'banking',
  'confirm',
  'wallet',
  'kyc',
  'suspend',
  'suspended',
  'locked',
  'urgent',
  'claim',
  'reward',
  'prize',
  'free',
  'gift',
  'password',
  'passcode',
  'otp',
  'billing',
  'refund',
  'helpdesk',
  'support',
  'recover',
  'unlock',
  'webscr',
  'auth',
];

const BRAND_TOKENS = [
  'sbi',
  'onlinesbi',
  'hdfc',
  'icici',
  'axis',
  'kotak',
  'pnb',
  'canara',
  'paytm',
  'phonepe',
  'gpay',
  'bhim',
  'npci',
  'uidai',
  'aadhaar',
  'irctc',
  'indiapost',
  'epfo',
  'incometax',
  'flipkart',
  'amazon',
  'bluedart',
  'delhivery',
  'google',
  'microsoft',
  'apple',
  'whatsapp',
  'facebook',
  'instagram',
];

const TYPOSQUAT_PATTERNS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /onlinesb[1i]|sb[1i]-?online|sb1bank/i, label: 'SBI lookalike spelling' },
  { pattern: /hdfcb[a4]nk|hdfc-?kyc|hdfc1/i, label: 'HDFC lookalike spelling' },
  { pattern: /icic[1l]bank|1cici/i, label: 'ICICI lookalike spelling' },
  { pattern: /payt[rn]m|paytm-?kyc|paytrn/i, label: 'Paytm lookalike spelling' },
  { pattern: /ph[0o]nepe|phonep[e3]-?kyc/i, label: 'PhonePe lookalike spelling' },
  { pattern: /uida[1l]|aadhar-?update/i, label: 'UIDAI / Aadhaar lookalike spelling' },
  { pattern: /irct[c]{2}|1rctc/i, label: 'IRCTC lookalike spelling' },
  { pattern: /fl[1i]pkart|f1ipkart/i, label: 'Flipkart lookalike spelling' },
  { pattern: /amaz[0o]n|arnazon/i, label: 'Amazon lookalike spelling' },
  { pattern: /g[0o]{2}gle|go0gle|g0ogle/i, label: 'Google lookalike spelling' },
  { pattern: /whatsap+[^.]|whastapp/i, label: 'WhatsApp lookalike spelling' },
  { pattern: /instag[ra]+m|1nstagram/i, label: 'Instagram lookalike spelling' },
];

const HIGH_RISK_TLDS = new Set([
  'tk',
  'ml',
  'ga',
  'cf',
  'gq',
  'xyz',
  'top',
  'buzz',
  'click',
  'loan',
  'work',
  'zip',
  'mov',
  'rest',
  'surf',
  'cam',
]);

const LEGITIMATE_BRAND_DOMAINS = new Set([
  'onlinesbi.sbi',
  'sbi.co.in',
  'hdfcbank.com',
  'icicibank.com',
  'axisbank.com',
  'kotak.com',
  'pnbindia.in',
  'canarabank.com',
  'paytm.com',
  'phonepe.com',
  'bhimupi.org.in',
  'npci.org.in',
  'uidai.gov.in',
  'irctc.co.in',
  'indiapost.gov.in',
  'epfindia.gov.in',
  'incometax.gov.in',
  'cybercrime.gov.in',
  'sancharsaathi.gov.in',
  'rbi.org.in',
  'flipkart.com',
  'amazon.in',
  'bluedart.com',
  'delhivery.com',
  'google.com',
  'microsoft.com',
  'apple.com',
  'whatsapp.com',
  'facebook.com',
  'instagram.com',
]);

function isIpv4(hostname: string): boolean {
  const ipv4Regex = /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
  return ipv4Regex.test(hostname);
}

function isIpv6(hostname: string): boolean {
  return hostname.startsWith('[') && hostname.endsWith(']') && hostname.includes(':');
}

function isNumericOrHexIp(hostname: string): boolean {
  return /^(0x[0-9a-f]+|\d{8,11})$/i.test(hostname);
}

function getRootDomain(hostname: string): string {
  const parts = hostname.toLowerCase().split('.').filter(Boolean);
  if (parts.length <= 2) return parts.join('.');
  // Handle common two-part ccTLDs like .co.in, .co.uk, .com.au
  const secondLast = parts[parts.length - 2];
  const last = parts[parts.length - 1];
  if (last.length === 2 && ['co', 'com', 'org', 'gov', 'ac', 'net', 'edu'].includes(secondLast)) {
    return parts.slice(-3).join('.');
  }
  return parts.slice(-2).join('.');
}

export function analyzeUrl(rawInput: string): UrlAnalysisResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      rawInput,
      normalizedUrl: '',
      isValidSyntax: false,
      parseError: 'Please enter a website URL to inspect.',
      protocol: '',
      hostname: '',
      pathname: '',
      subdomainCount: 0,
      urlLength: 0,
      score: 0,
      riskLevel: 'low',
      findings: [],
      passedChecks: [],
      precautions: [],
    };
  }

  // Never fetch or open the URL; parse strictly as text
  const hasExplicitScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed);
  const candidate = hasExplicitScheme ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      rawInput,
      normalizedUrl: candidate,
      isValidSyntax: false,
      parseError: 'This text could not be parsed as a valid web URL. Check for spaces or malformed characters.',
      protocol: '',
      hostname: '',
      pathname: '',
      subdomainCount: 0,
      urlLength: trimmed.length,
      score: 45,
      riskLevel: 'medium',
      findings: [
        {
          id: 'malformed-syntax',
          title: 'Malformed URL structure',
          category: 'URL Structure',
          points: 45,
          severity: 'medium',
          explanation: 'Attackers sometimes hide broken or obfuscated links that do not follow standard domain formatting.',
          matchedDetail: trimmed.slice(0, 80),
        },
      ],
      passedChecks: [],
      precautions: [
        'Do not click or copy malformed links into your browser address bar.',
        'Verify the official website directly using a search engine or bookmark.',
      ],
    };
  }

  const findings: UrlRuleFinding[] = [];
  const passedChecks: string[] = [];
  const hostname = parsed.hostname.toLowerCase();
  const rootDomain = getRootDomain(hostname);
  const fullLower = trimmed.toLowerCase();
  const pathAndQuery = `${parsed.pathname}${parsed.search}${parsed.hash}`.toLowerCase();

  // 1. IP address instead of domain name
  if (isIpv4(hostname) || isIpv6(hostname) || isNumericOrHexIp(hostname)) {
    findings.push({
      id: 'ip-host',
      title: 'IP address used instead of domain name',
      category: 'Host Identity',
      points: 30,
      severity: 'high',
      explanation:
        'Legitimate consumer websites use registered domain names. Raw IP addresses are frequently used to host temporary phishing pages or bypass domain blocklists.',
      matchedDetail: hostname,
    });
  } else {
    passedChecks.push('Uses a standard named domain rather than a raw IP address');
  }

  // 2. Presence of @ symbol
  if (trimmed.includes('@') || parsed.username !== '' || parsed.password !== '') {
    findings.push({
      id: 'at-symbol',
      title: 'Contains "@" authority masking symbol',
      category: 'Obfuscation',
      points: 25,
      severity: 'high',
      explanation:
        'In URL syntax, text before "@" is treated as user credentials while the browser actually connects to the domain after "@". Scammers put trusted brand names before "@" to trick users.',
      matchedDetail: trimmed.slice(0, 90),
    });
  } else {
    passedChecks.push('No "@" credential-masking trick detected');
  }

  // 3. Punycode / IDN homograph check
  const labels = hostname.split('.').filter(Boolean);
  const punyLabels = labels.filter((l) => l.startsWith('xn--'));
  const hasNonAscii = /[^\x00-\x7F]/.test(trimmed);
  if (punyLabels.length > 0 || hasNonAscii) {
    findings.push({
      id: 'punycode',
      title: 'Punycode or non-ASCII characters detected',
      category: 'Homograph Spoofing',
      points: 25,
      severity: 'high',
      explanation:
        'Punycode ("xn--") allows international characters that visually imitate Latin letters (like Cyrillic "а" instead of "a") to create convincing fake brand domains.',
      matchedDetail: punyLabels.length > 0 ? punyLabels.join(', ') : 'Non-ASCII characters in URL',
    });
  } else {
    passedChecks.push('No Punycode (xn--) homograph encoding detected');
  }

  // 4. Protocol check (only penalize if user explicitly typed http://)
  if (hasExplicitScheme && parsed.protocol === 'http:') {
    findings.push({
      id: 'insecure-http',
      title: 'Unencrypted HTTP connection',
      category: 'Transport Security',
      points: 15,
      severity: 'medium',
      explanation:
        'This link uses HTTP instead of HTTPS. Data entered on an HTTP page is not encrypted in transit and can be intercepted.',
      matchedDetail: 'http://',
    });
  } else {
    passedChecks.push('Uses HTTPS encrypted protocol');
  }

  // 5. URL shortening service
  if (SHORTENER_DOMAINS.has(hostname) || SHORTENER_DOMAINS.has(rootDomain)) {
    findings.push({
      id: 'url-shortener',
      title: 'URL shortening service detected',
      category: 'Destination Concealment',
      points: 20,
      severity: 'medium',
      explanation:
        'Shortened links hide the true destination website until clicked. Phishing campaigns often use shorteners to disguise malicious domains.',
      matchedDetail: hostname,
    });
  } else {
    passedChecks.push('Not disguised behind a known URL shortener');
  }

  // 6. Excessive subdomains
  const subdomainParts = hostname.replace(/^www\./, '').split('.').filter(Boolean);
  const subdomainDepth = Math.max(0, subdomainParts.length - 2);
  if (subdomainParts.length >= 5) {
    findings.push({
      id: 'excessive-subdomains',
      title: 'Excessive subdomain nesting',
      category: 'Domain Structure',
      points: 20,
      severity: 'high',
      explanation:
        'Attackers stack trusted-looking words into subdomains (e.g., login.secure.bank.attacker.com) so the real root domain is pushed out of view on small mobile screens.',
      matchedDetail: `${subdomainParts.length} domain labels (${hostname})`,
    });
  } else if (subdomainParts.length === 4) {
    findings.push({
      id: 'elevated-subdomains',
      title: 'Multiple subdomains present',
      category: 'Domain Structure',
      points: 12,
      severity: 'medium',
      explanation:
        'The domain contains several subdomain levels. Always verify the rightmost root domain before trusting the site.',
      matchedDetail: `${subdomainParts.length} domain labels (${hostname})`,
    });
  } else {
    passedChecks.push('Normal subdomain depth');
  }

  // 7. Unusual URL length
  if (trimmed.length > 120) {
    findings.push({
      id: 'very-long-url',
      title: 'Unusually long URL',
      category: 'URL Structure',
      points: 15,
      severity: 'medium',
      explanation:
        'Very long URLs (>120 characters) are often used to hide redirect parameters, tracking tokens, or fake subdomains beyond the visible browser bar.',
      matchedDetail: `${trimmed.length} characters`,
    });
  } else if (trimmed.length > 75) {
    findings.push({
      id: 'long-url',
      title: 'Moderately long URL',
      category: 'URL Structure',
      points: 8,
      severity: 'low',
      explanation:
        'The URL exceeds 75 characters. Check the domain carefully to ensure extra parameters are not masking a redirect.',
      matchedDetail: `${trimmed.length} characters`,
    });
  } else {
    passedChecks.push('URL length is within normal bounds');
  }

  // 8. Suspicious keywords
  const matchedKeywords = SUSPICIOUS_KEYWORDS.filter((kw) => {
    const kwRegex = new RegExp(`(^|[^a-z0-9])${kw}([^a-z0-9]|$)`, 'i');
    return kwRegex.test(hostname) || kwRegex.test(pathAndQuery);
  });

  if (matchedKeywords.length >= 3) {
    findings.push({
      id: 'many-suspicious-keywords',
      title: 'Multiple urgency or credential keywords',
      category: 'Social Engineering',
      points: 20,
      severity: 'high',
      explanation:
        'Phishing URLs frequently pack words like "verify", "secure", "login", "kyc", or "update" to manufacture trust or urgency.',
      matchedDetail: matchedKeywords.slice(0, 6).join(', '),
    });
  } else if (matchedKeywords.length >= 1) {
    // Only flag lightly if in hostname or combined with other patterns, or 10 pts
    const inHost = matchedKeywords.some((kw) => hostname.includes(kw));
    findings.push({
      id: 'suspicious-keywords',
      title: inHost ? 'Sensitive action keyword in domain name' : 'Sensitive action keyword in URL path',
      category: 'Social Engineering',
      points: inHost ? 14 : 8,
      severity: inHost ? 'medium' : 'low',
      explanation:
        'Contains words commonly targeted in credential-harvesting links. Verify the root domain owns the service before signing in.',
      matchedDetail: matchedKeywords.join(', '),
    });
  }

  // 9. Misleading domain patterns (typosquatting, brand impersonation, high-risk TLD)
  const typoHit = TYPOSQUAT_PATTERNS.find((t) => t.pattern.test(hostname));
  if (typoHit && !LEGITIMATE_BRAND_DOMAINS.has(rootDomain)) {
    findings.push({
      id: 'typosquatting',
      title: 'Misleading lookalike brand spelling',
      category: 'Brand Impersonation',
      points: 30,
      severity: 'high',
      explanation:
        'The domain uses subtle character substitutions (such as "1" for "l" or "0" for "o") to mimic a well-known brand.',
      matchedDetail: `${typoHit.label} in "${hostname}"`,
    });
  }

  const impersonatedBrand = BRAND_TOKENS.find(
    (b) => hostname.includes(b) && !LEGITIMATE_BRAND_DOMAINS.has(rootDomain)
  );
  if (impersonatedBrand && !typoHit) {
    findings.push({
      id: 'brand-in-unofficial-domain',
      title: 'Known brand name inside an unofficial domain',
      category: 'Brand Impersonation',
      points: 25,
      severity: 'high',
      explanation:
        `The domain includes "${impersonatedBrand}" while the root domain "${rootDomain}" is not the official brand domain. Attackers register domains like "${impersonatedBrand}-support.com" to deceive users.`,
      matchedDetail: `Brand "${impersonatedBrand}" on root "${rootDomain}"`,
    });
  }

  const tld = labels[labels.length - 1] ?? '';
  if (HIGH_RISK_TLDS.has(tld)) {
    findings.push({
      id: 'high-risk-tld',
      title: `Frequently abused top-level domain (.${tld})`,
      category: 'Domain Reputation',
      points: 15,
      severity: 'medium',
      explanation:
        `Low-cost or free domain extensions like .${tld} are disproportionately used for disposable phishing sites. Treat login or payment requests on these domains with extra caution.`,
      matchedDetail: `.${tld}`,
    });
  }

  // 10. Suspicious URL structures (excessive hyphens, non-standard port, encoded tricks, double slash in path, executable extension)
  const hyphenCount = (hostname.match(/-/g) || []).length;
  if (hyphenCount >= 3) {
    findings.push({
      id: 'excessive-hyphens',
      title: 'Multiple hyphens in domain name',
      category: 'URL Structure',
      points: 12,
      severity: 'medium',
      explanation:
        'Legitimate organizations rarely register domains with 3 or more hyphens. Multi-hyphen domains (e.g., secure-bank-kyc-update.com) are a classic phishing pattern.',
      matchedDetail: `${hyphenCount} hyphens in "${hostname}"`,
    });
  }

  if (parsed.port && !['80', '443'].includes(parsed.port)) {
    findings.push({
      id: 'non-standard-port',
      title: `Non-standard network port (:${parsed.port})`,
      category: 'URL Structure',
      points: 15,
      severity: 'medium',
      explanation:
        'Standard websites serve pages on default ports (443/80). Explicit custom ports can indicate unauthorized servers or compromised hosts.',
      matchedDetail: `Port :${parsed.port}`,
    });
  }

  if (parsed.pathname.includes('//')) {
    findings.push({
      id: 'double-slash-path',
      title: 'Double slash ("//") redirect pattern in path',
      category: 'URL Structure',
      points: 12,
      severity: 'medium',
      explanation:
        'Extra double slashes inside the URL path often indicate open-redirect parameters used to bounce users from a trusted link to a malicious site.',
      matchedDetail: parsed.pathname,
    });
  }

  const encodedMatches = trimmed.match(/%[0-9a-fA-F]{2}/g) || [];
  if (encodedMatches.length >= 4 || /%40|%2f/i.test(fullLower)) {
    findings.push({
      id: 'url-encoding-obfuscation',
      title: 'Heavy percent-encoding in URL',
      category: 'Obfuscation',
      points: 10,
      severity: 'low',
      explanation:
        'Multiple percent-encoded characters (like %40 or %2F) can disguise the real target path or embedded redirect destination.',
      matchedDetail: `${encodedMatches.length} encoded tokens`,
    });
  }

  if (/\.(apk|exe|scr|bat|msi|dmg|iso|vbs)(\?|$)/i.test(parsed.pathname)) {
    findings.push({
      id: 'direct-executable',
      title: 'Direct application or executable download link',
      category: 'Malicious Payload',
      points: 25,
      severity: 'high',
      explanation:
        'This URL points directly to an installer or executable file (.apk, .exe, etc.). Never install apps downloaded directly from unexpected links.',
      matchedDetail: parsed.pathname.split('/').pop() || parsed.pathname,
    });
  }

  const rawScore = findings.reduce((sum, item) => sum + item.points, 0);
  const ruleScore = Math.min(100, rawScore);
  const isKnownOfficialDomain = LEGITIMATE_BRAND_DOMAINS.has(rootDomain);
  const mlAssessment = predictUrlMl({
    trimmedUrl: trimmed,
    hostname,
    subdomainDepth,
    hyphenCount,
    hasIp: isIpv4(hostname) || isIpv6(hostname) || isNumericOrHexIp(hostname),
    hasAt: trimmed.includes('@') || parsed.username !== '' || parsed.password !== '',
    hasPunycode: punyLabels.length > 0 || hasNonAscii,
    isExplicitHttp: hasExplicitScheme && parsed.protocol === 'http:',
    isShortener: SHORTENER_DOMAINS.has(hostname) || SHORTENER_DOMAINS.has(rootDomain),
    hasHighRiskTld: HIGH_RISK_TLDS.has(tld),
    hasTyposquat: Boolean(typoHit && !isKnownOfficialDomain),
    hasBrandUnofficial: Boolean(impersonatedBrand && !typoHit),
    matchedKeywordCount: matchedKeywords.length,
    keywordInHost: matchedKeywords.some((kw) => hostname.includes(kw)),
    hasNonStandardPort: Boolean(parsed.port && !['80', '443'].includes(parsed.port)),
    hasDoubleSlash: parsed.pathname.includes('//'),
    hasExecutableExt: /\.(apk|exe|scr|bat|msi|dmg|iso|vbs)(\?|$)/i.test(parsed.pathname),
    encodedCount: encodedMatches.length,
    isKnownOfficialDomain,
  });

  const score = Math.min(100, Math.round(0.45 * ruleScore + 0.55 * mlAssessment.percent));

  let riskLevel: RiskLevel = 'low';
  if (score >= 55) {
    riskLevel = 'high';
  } else if (score >= 25) {
    riskLevel = 'medium';
  }

  const precautions: string[] = [];
  if (riskLevel === 'high') {
    precautions.push(
      'Do not open this link or enter any passwords, OTPs, or banking details.',
      'Open your official app or manually type the trusted company address in a new browser tab.',
      'If this arrived by SMS, WhatsApp, or email, block and report the sender.'
    );
  } else if (riskLevel === 'medium') {
    precautions.push(
      'Double-check the root domain name (just before the first "/") before clicking.',
      'Avoid signing in or making payments until you confirm the link via an official channel.',
      'For shortened links, ask the sender for the full destination address.'
    );
  } else {
    precautions.push(
      'No major structural phishing patterns were triggered by our rule-based and ML checks.',
      'Even low-risk URLs can still host newly created scams—always verify the sender and page content before sharing sensitive details.',
      'Look for the browser padlock and confirm the exact spelling of the domain.'
    );
  }

  return {
    rawInput,
    normalizedUrl: parsed.href,
    isValidSyntax: true,
    protocol: parsed.protocol.replace(':', '').toUpperCase(),
    hostname,
    pathname: `${parsed.pathname}${parsed.search}`,
    subdomainCount: subdomainDepth,
    urlLength: trimmed.length,
    score,
    ruleScore,
    mlAssessment,
    riskLevel,
    findings,
    passedChecks,
    precautions,
  };
}
