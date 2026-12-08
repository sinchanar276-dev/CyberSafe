import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { isTokenRevoked, logSecurityEvent } from './db.ts';

const EPHEMERAL_FALLBACK_SECRET = crypto.randomBytes(32).toString('hex');

function getSessionSecret(): string {
  const configured = process.env.SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return configured;
  }
  return EPHEMERAL_FALLBACK_SECRET;
}

export interface AuthTokenPayload {
  sub: string;
  email: string;
  displayName: string;
  role: 'user' | 'admin';
  jti: string;
  iat: number;
  exp: number;
}

export interface AuthenticatedRequest extends Request {
  authUser?: AuthTokenPayload;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') {
    return false;
  }
  const [, salt, hexDigest] = parts;
  if (!salt || !hexDigest) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(hexDigest, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function timingSafeSecretMatch(provided: string, expected: string): boolean {
  const a = crypto.createHash('sha256').update(provided).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export function signAuthToken(
  user: { id: string; email: string; displayName: string; role: 'user' | 'admin' },
  ttlSeconds = 7200
): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: AuthTokenPayload = {
    sub: user.id,
    email: user.email,
    displayName: user.displayName,
    role: user.role,
    jti: crypto.randomUUID(),
    iat: now,
    exp: now + ttlSeconds,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

export function verifyAuthToken(token: string): AuthTokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');

  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as AuthTokenPayload;
    const now = Math.floor(Date.now() / 1000);
    if (!payload.sub || !payload.jti || !payload.exp || payload.exp <= now) {
      return null;
    }
    if (isTokenRevoked(payload.jti)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim().slice(0, 64);
  }
  return (req.ip || req.socket.remoteAddress || 'unknown').slice(0, 64);
}

export function sanitizePlainText(
  value: unknown,
  maxLength: number,
  allowNewlines = false
): string {
  if (typeof value !== 'string') return '';
  let cleaned = value.trim();
  // Remove null bytes and unsafe control characters
  cleaned = allowNewlines
    ? cleaned.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : cleaned.replace(/[\u0000-\u001F\u007F]/g, ' ');
  // Strip raw HTML tags / angle brackets to prevent stored HTML/XSS payloads
  cleaned = cleaned.replace(/[<>]/g, '');
  return cleaned.slice(0, maxLength).trim();
}

export function isValidEmail(email: string): boolean {
  if (email.length < 5 || email.length > 160) return false;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
}

export function isSafeRecordId(id: string): boolean {
  return /^[a-zA-Z0-9_-]{6,80}$/.test(id);
}

export function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  const payload = verifyAuthToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Invalid or expired session token.' });
    return;
  }
  req.authUser = payload;
  next();
}

export function requireAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  if (!req.authUser) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  if (req.authUser.role !== 'admin') {
    logSecurityEvent(
      'ADMIN_ACCESS_DENIED',
      req.authUser.email,
      getClientIp(req),
      `Non-admin user attempted to access ${req.originalUrl}`,
      'warning'
    );
    res.status(403).json({ error: 'Administrator privileges required.' });
    return;
  }
  next();
}

export function applySecurityHeaders(req: Request, res: Response, next: NextFunction): void {
  const isProd = process.env.NODE_ENV === 'production';

  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
  );
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('X-DNS-Prefetch-Control', 'off');

  if (isProd) {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }

  // Note: Omit X-Frame-Options so AI Studio preview iframe embeds cleanly.
  // In production, block inline scripts strictly; in Vite dev mode allow Vite HMR preamble only.
  const scriptSrc = isProd
    ? "script-src 'self' https://apis.google.com"
    : "script-src 'self' 'unsafe-inline' https://apis.google.com";
  const csp = [
    "default-src 'self'",
    scriptSrc,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https://d2ol7oe51mr4n9.cloudfront.net https://lh3.googleusercontent.com https://*.googleusercontent.com",
    "media-src 'self' https://d8j0ntlcm91z4.cloudfront.net",
    "frame-src 'self' https://*.firebaseapp.com https://accounts.google.com",
    "connect-src 'self' https://*.googleapis.com https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://*.firebaseio.com wss://*.firebaseio.com https://apis.google.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');

  res.setHeader('Content-Security-Policy', csp);
  if (req.path.startsWith('/api/')) {
    res.setHeader('Cache-Control', 'no-store');
  }
  next();
}

const SENSITIVE_EXTENSION_PATTERN = /\.(db|db-wal|db-shm|sqlite|sqlite3|env|log|bak|sql)$/i;

const EXPOSED_PATH_PATTERNS = [
  /\/\./, // dotfiles like /.env, /.git, /.gitignore
  /^\/(package\.json|package-lock\.json|bun\.lock|tsconfig\.json|vite\.config\..*|server\.ts|walkthrough\.md|metadata\.json)$/i,
  /^\/(server|scripts|data)(\/|$)/i,
  SENSITIVE_EXTENSION_PATTERN,
];

export function blockExposedFiles(req: Request, res: Response, next: NextFunction): void {
  const decodedPath = (() => {
    try {
      return decodeURIComponent(req.path);
    } catch {
      return req.path;
    }
  })();

  if (decodedPath.includes('..') || SENSITIVE_EXTENSION_PATTERN.test(decodedPath)) {
    logSecurityEvent(
      'EXPOSED_FILE_BLOCKED',
      'anonymous',
      getClientIp(req),
      `Blocked probe for restricted path: ${decodedPath.slice(0, 100)}`,
      'warning'
    );
    res.status(403).json({ error: 'Access denied.' });
    return;
  }

  // Allow Vite's internal pre-bundled dependency cache in development mode
  const isProd = process.env.NODE_ENV === 'production';
  const isViteDevCache =
    !isProd &&
    (/^\/node_modules\/\.vite\//.test(decodedPath) || /^\/\.vite\//.test(decodedPath));

  if (!isViteDevCache && EXPOSED_PATH_PATTERNS.some((rx) => rx.test(decodedPath))) {
    logSecurityEvent(
      'EXPOSED_FILE_BLOCKED',
      'anonymous',
      getClientIp(req),
      `Blocked probe for restricted path: ${decodedPath.slice(0, 100)}`,
      'warning'
    );
    res.status(403).json({ error: 'Access denied.' });
    return;
  }
  next();
}

export function strictCors(req: Request, res: Response, next: NextFunction): void {
  const origin = req.headers.origin;
  if (origin) {
    const requestHost = req.headers['x-forwarded-host'] || req.headers.host;
    const configuredAppUrl = process.env.APP_URL?.trim();
    let allowed = false;

    try {
      const originUrl = new URL(origin);
      if (typeof requestHost === 'string' && originUrl.host === requestHost) {
        allowed = true;
      }
      if (configuredAppUrl && configuredAppUrl !== 'MY_APP_URL') {
        const appOrigin = new URL(configuredAppUrl).origin;
        if (origin === appOrigin) {
          allowed = true;
        }
      }
    } catch {
      allowed = false;
    }

    if (allowed) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    } else if (req.path.startsWith('/api/')) {
      res.status(403).json({ error: 'Cross-origin request blocked by CORS policy.' });
      return;
    }
  }

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
}

interface RateBucket {
  timestamps: number[];
}

export function createRateLimiter(options: {
  name: string;
  windowMs: number;
  maxRequests: number;
}) {
  const buckets = new Map<string, RateBucket>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const ip = getClientIp(req);
    const now = Date.now();
    const cutoff = now - options.windowMs;

    if (buckets.size > 5000) {
      buckets.clear();
    }

    const bucket = buckets.get(ip) ?? { timestamps: [] };
    bucket.timestamps = bucket.timestamps.filter((ts) => ts > cutoff);

    if (bucket.timestamps.length >= options.maxRequests) {
      const oldest = bucket.timestamps[0] ?? now;
      const retryAfterSec = Math.max(1, Math.ceil((oldest + options.windowMs - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.setHeader('X-RateLimit-Limit', String(options.maxRequests));
      res.setHeader('X-RateLimit-Remaining', '0');

      logSecurityEvent(
        'RATE_LIMIT_TRIGGERED',
        'anonymous',
        ip,
        `${options.name} limit exceeded on ${req.method} ${req.path}`,
        'warning'
      );

      res.status(429).json({
        error: 'Too many requests. Please wait before trying again.',
        retryAfterSeconds: retryAfterSec,
      });
      return;
    }

    bucket.timestamps.push(now);
    buckets.set(ip, bucket);
    res.setHeader('X-RateLimit-Limit', String(options.maxRequests));
    res.setHeader(
      'X-RateLimit-Remaining',
      String(Math.max(0, options.maxRequests - bucket.timestamps.length))
    );
    next();
  };
}
