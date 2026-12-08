import type {
  PasswordAnalysisResult,
  PasswordCrackTier,
  PasswordFinding,
  PasswordStrengthTier,
  PasswordSuggestionId,
} from '../types/cybersafe';

const COMMON_PASSWORDS = new Set([
  '123456',
  '1234567',
  '12345678',
  '123456789',
  '1234567890',
  '000000',
  '111111',
  '123123',
  '654321',
  'password',
  'password1',
  'password123',
  'pass123',
  'pass@123',
  'admin',
  'admin123',
  'admin@123',
  'welcome',
  'welcome123',
  'qwerty',
  'qwerty123',
  'qwertyuiop',
  'abc123',
  'letmein',
  'iloveyou',
  'monkey',
  'dragon',
  'master',
  'sunshine',
  'princess',
  'football',
  'baseball',
  'india123',
  'india@123',
  'p@ssw0rd',
  'changeme',
  'test1234',
  'guest123',
  'login123',
  'user1234',
]);

const KEYBOARD_WALKS = [
  'qwerty',
  'asdfgh',
  'zxcvbn',
  'qazwsx',
  '1qaz2wsx',
  'poiuyt',
  'lkjhgf',
  'mnbvcx',
];

const PASSPHRASE_WORDS = [
  'River',
  'Tiger',
  'Cedar',
  'Cloud',
  'Lantern',
  'Breeze',
  'Falcon',
  'Coral',
  'Harbor',
  'Mango',
  'Summit',
  'Prism',
  'Copper',
  'Willow',
  'Beacon',
  'Anchor',
  'Meadow',
  'Quartz',
  'Compass',
  'Saffron',
  'Pebble',
  'Lotus',
  'Granite',
  'Horizon',
  'Silver',
  'Canyon',
  'Velvet',
  'Banyan',
  'Monsoon',
  'Shield',
  'Spark',
  'Orbit',
];

function hasSequentialRun(value: string, minRun = 4): boolean {
  const lower = value.toLowerCase();
  let asc = 1;
  let desc = 1;

  for (let i = 1; i < lower.length; i++) {
    const prev = lower.charCodeAt(i - 1);
    const curr = lower.charCodeAt(i);
    const isAlphaNum =
      (curr >= 48 && curr <= 57 && prev >= 48 && prev <= 57) ||
      (curr >= 97 && curr <= 122 && prev >= 97 && prev <= 122);

    if (isAlphaNum && curr === prev + 1) {
      asc += 1;
      desc = 1;
    } else if (isAlphaNum && curr === prev - 1) {
      desc += 1;
      asc = 1;
    } else {
      asc = 1;
      desc = 1;
    }

    if (asc >= minRun || desc >= minRun) {
      return true;
    }
  }
  return false;
}

function estimateCrackTier(entropyBits: number): PasswordCrackTier {
  // Assumes an offline attacker testing ~10^10 fast-hash guesses/sec (~33.2 bits/sec)
  if (entropyBits < 36) return 'instant';
  if (entropyBits < 48) return 'minutes';
  if (entropyBits < 60) return 'days';
  if (entropyBits < 76) return 'years';
  return 'centuries';
}

function secureRandomInt(maxExclusive: number): number {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
  let rand = 0;
  do {
    crypto.getRandomValues(buf);
    rand = buf[0];
  } while (rand >= limit);
  return rand % maxExclusive;
}

export function generateStrongPassword(mode: 'passphrase' | 'complex'): string {
  if (mode === 'passphrase') {
    const picked: string[] = [];
    const used = new Set<number>();
    while (picked.length < 4) {
      const idx = secureRandomInt(PASSPHRASE_WORDS.length);
      if (!used.has(idx)) {
        used.add(idx);
        picked.push(PASSPHRASE_WORDS[idx]);
      }
    }
    const digits = String(10 + secureRandomInt(90));
    const symbols = '!@#$%&*';
    const sym = symbols[secureRandomInt(symbols.length)];
    return `${picked.join('-')}-${digits}${sym}`;
  }

  const lower = 'abcdefghijkmnopqrstuvwxyz';
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const nums = '23456789';
  const syms = '!@#$%^&*_-+=?';
  const all = lower + upper + nums + syms;

  const chars: string[] = [
    lower[secureRandomInt(lower.length)],
    upper[secureRandomInt(upper.length)],
    nums[secureRandomInt(nums.length)],
    syms[secureRandomInt(syms.length)],
  ];

  while (chars.length < 16) {
    chars.push(all[secureRandomInt(all.length)]);
  }

  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }

  return chars.join('');
}

export function analyzePassword(password: string): PasswordAnalysisResult {
  const length = password.length;
  const hasLowercase = /[a-z]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9\s]/.test(password);
  const hasSpace = /\s/.test(password);
  const uniqueChars = new Set(password).size;

  let poolSize = 0;
  if (hasLowercase) poolSize += 26;
  if (hasUppercase) poolSize += 26;
  if (hasNumber) poolSize += 10;
  if (hasSymbol) poolSize += 32;
  if (hasSpace) poolSize += 1;

  // Penalize low character diversity so "aaaaaaaaaaaa" doesn't inflate entropy
  const diversityFactor = length > 0 ? Math.min(1, uniqueChars / Math.min(length, 10)) : 0;
  const rawEntropy = length > 0 && poolSize > 0 ? length * Math.log2(poolSize) : 0;
  const adjustedEntropy = Math.round(rawEntropy * (0.45 + 0.55 * diversityFactor));

  const findings: PasswordFinding[] = [];
  const lower = password.toLowerCase();
  const strippedBase = lower.replace(/[\d!@#$%^&*_+\-=?.]+$/g, '');

  const isExactCommon = COMMON_PASSWORDS.has(lower);
  const isBaseCommon = strippedBase.length >= 4 && COMMON_PASSWORDS.has(strippedBase);

  if (length < 8) {
    findings.push({ id: 'too-short', severity: 'high' });
  } else if (length < 12) {
    findings.push({ id: 'below-recommended-length', severity: 'medium' });
  }

  if (isExactCommon || isBaseCommon) {
    findings.push({ id: 'common-password', severity: 'high' });
  }

  const hasWalk = KEYBOARD_WALKS.some((w) => lower.includes(w));
  if (hasWalk || hasSequentialRun(password, 4)) {
    findings.push({ id: 'keyboard-sequence', severity: 'high' });
  }

  if (/(.)\1{2,}/.test(password) || /(.{2,4})\1{1,}/.test(lower) && uniqueChars <= Math.ceil(length / 2)) {
    findings.push({ id: 'repeated-chars', severity: 'medium' });
  }

  if (/(?:19[5-9]\d|20[0-3]\d)/.test(password) || /^\d{6,8}$/.test(password)) {
    findings.push({ id: 'date-or-year-pattern', severity: 'medium' });
  }

  const classCount = [hasLowercase, hasUppercase, hasNumber, hasSymbol].filter(Boolean).length;
  if (classCount < 3 && length < 16) {
    findings.push({ id: 'limited-variety', severity: 'medium' });
  }

  // Transparent scoring
  let score = 0;
  if (length >= 16) score += 40;
  else if (length >= 12) score += 32;
  else if (length >= 10) score += 22;
  else if (length >= 8) score += 14;
  else score += Math.min(8, length);

  score += classCount * 11; // up to 44 points
  if (uniqueChars >= 10) score += 10;
  else if (uniqueChars >= 7) score += 6;
  else if (uniqueChars >= 5) score += 3;

  if (length >= 12 && classCount >= 3 && uniqueChars >= 8) {
    score += 6;
  }

  for (const f of findings) {
    if (f.id === 'common-password') score -= 45;
    else if (f.id === 'too-short') score -= 25;
    else if (f.id === 'keyboard-sequence') score -= 24;
    else if (f.id === 'repeated-chars') score -= 18;
    else if (f.id === 'date-or-year-pattern') score -= 14;
    else if (f.id === 'below-recommended-length') score -= 8;
    else if (f.id === 'limited-variety') score -= 10;
  }

  // Enforce hard caps when critical weaknesses exist
  if (isExactCommon || length < 8) {
    score = Math.min(score, 26);
  } else if (isBaseCommon || hasWalk || hasSequentialRun(password, 4)) {
    score = Math.min(score, 48);
  }

  score = Math.max(0, Math.min(100, score));

  let strengthTier: PasswordStrengthTier = 'weak';
  if (score >= 80) strengthTier = 'strong';
  else if (score >= 60) strengthTier = 'good';
  else if (score >= 35) strengthTier = 'fair';

  // Adjust effective entropy if common password or predictable
  const effectiveEntropy = isExactCommon
    ? Math.min(adjustedEntropy, 12)
    : isBaseCommon
    ? Math.min(adjustedEntropy, 28)
    : findings.some((f) => f.id === 'keyboard-sequence' || f.id === 'repeated-chars')
    ? Math.min(adjustedEntropy, 38)
    : adjustedEntropy;

  const crackTier = estimateCrackTier(effectiveEntropy);

  const suggestions: PasswordSuggestionId[] = [];
  if (length < 12) suggestions.push('increase-length');
  if (!hasUppercase || !hasLowercase) suggestions.push('mix-case');
  if (!hasNumber) suggestions.push('add-numbers');
  if (!hasSymbol) suggestions.push('add-symbols');
  if (isExactCommon || isBaseCommon || hasWalk || hasSequentialRun(password, 4)) {
    suggestions.push('avoid-predictable');
  }
  if (findings.some((f) => f.id === 'date-or-year-pattern')) {
    suggestions.push('avoid-personal-dates');
  }
  if (strengthTier !== 'strong') {
    suggestions.push('use-passphrase');
  } else {
    suggestions.push('keep-unique-2fa');
  }

  const passedChecks: string[] = [];
  if (length >= 12) passedChecks.push('length-12');
  if (classCount >= 3) passedChecks.push('mixed-classes');
  if (!isExactCommon && !isBaseCommon) passedChecks.push('not-common');
  if (!hasWalk && !hasSequentialRun(password, 4)) passedChecks.push('no-sequence');

  return {
    length,
    uniqueChars,
    hasLowercase,
    hasUppercase,
    hasNumber,
    hasSymbol,
    entropyBits: effectiveEntropy,
    crackTier,
    score,
    strengthTier,
    findings,
    suggestions,
    passedChecks,
  };
}
