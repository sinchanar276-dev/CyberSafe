import crypto from 'node:crypto';
import { Router, type Response } from 'express';
import {
  claimAdminHashOnce,
  createScanForUser,
  createUser,
  deleteScanForUser,
  findUserByEmail,
  findUserPublicById,
  getAdminMetrics,
  getQuizProgressForUser,
  getRecentSecurityEvents,
  getSetting,
  listScansForUser,
  logSecurityEvent,
  revokeToken,
  upsertQuizProgressForUser,
} from './db.ts';
import {
  type AuthenticatedRequest,
  createRateLimiter,
  getClientIp,
  hashPassword,
  isSafeRecordId,
  isValidEmail,
  requireAdmin,
  requireAuth,
  sanitizePlainText,
  signAuthToken,
  timingSafeSecretMatch,
  verifyPassword,
} from './security.ts';

export const apiRouter = Router();

const authRateLimiter = createRateLimiter({
  name: 'auth-limiter',
  windowMs: 15 * 60 * 1000,
  maxRequests: 25,
});

function getAdminAuthMode(): 'env' | 'claimed' | 'unclaimed' {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  if (envPass && envPass.length > 0) {
    return 'env';
  }
  const claimedHash = getSetting('admin_passcode_hash');
  return claimedHash ? 'claimed' : 'unclaimed';
}

apiRouter.get('/health', (_req, res: Response) => {
  res.json({
    status: 'ok',
    safeguards: {
      securityHeaders: true,
      rateLimiting: true,
      parameterizedDatabase: true,
      dotfileProtection: true,
      inputSanitization: true,
    },
  });
});

// Auth routes (rate-limited)
apiRouter.post('/auth/register', authRateLimiter, (req, res: Response) => {
  const body = req.body as Record<string, unknown>;
  const rawEmail = sanitizePlainText(body?.email, 160).toLowerCase();
  const displayName = sanitizePlainText(body?.displayName, 60);
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!isValidEmail(rawEmail)) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }
  if (displayName.length < 2) {
    res.status(400).json({ error: 'Display name must be at least 2 characters.' });
    return;
  }
  if (password.length < 8 || password.length > 128) {
    res.status(400).json({ error: 'Password must be between 8 and 128 characters.' });
    return;
  }

  const existing = findUserByEmail(rawEmail);
  if (existing) {
    res.status(409).json({ error: 'An account with this email already exists.' });
    return;
  }

  const userId = `usr_${crypto.randomUUID()}`;
  const passwordHash = hashPassword(password);
  // Least privilege: self-registration always assigns 'user' role
  createUser(userId, rawEmail, displayName, passwordHash);

  const token = signAuthToken({
    id: userId,
    email: rawEmail,
    displayName,
    role: 'user',
  });

  logSecurityEvent(
    'USER_REGISTERED',
    rawEmail,
    getClientIp(req),
    'New user account registered with scrypt hash',
    'info'
  );

  res.status(201).json({
    token,
    user: {
      id: userId,
      email: rawEmail,
      displayName,
      role: 'user',
    },
  });
});

apiRouter.post('/auth/login', authRateLimiter, (req, res: Response) => {
  const body = req.body as Record<string, unknown>;
  const rawEmail = sanitizePlainText(body?.email, 160).toLowerCase();
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!isValidEmail(rawEmail) || !password || password.length > 128) {
    res.status(400).json({ error: 'Valid email and password are required.' });
    return;
  }

  const user = findUserByEmail(rawEmail);
  if (!user || !verifyPassword(password, user.password_hash)) {
    logSecurityEvent(
      'LOGIN_FAILED',
      rawEmail || 'unknown',
      getClientIp(req),
      'Invalid email or password attempt',
      'warning'
    );
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const token = signAuthToken({
    id: user.id,
    email: user.email,
    displayName: user.display_name,
    role: user.role,
  });

  logSecurityEvent(
    'USER_LOGIN',
    user.email,
    getClientIp(req),
    'User authenticated successfully',
    'info'
  );

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      displayName: user.display_name,
      role: user.role,
    },
  });
});

apiRouter.get('/auth/admin-status', (_req, res: Response) => {
  const mode = getAdminAuthMode();
  res.json({
    configured: mode !== 'unclaimed',
    mode,
  });
});

apiRouter.post('/auth/admin-claim', authRateLimiter, (req, res: Response) => {
  if (getAdminAuthMode() !== 'unclaimed') {
    res.status(409).json({
      error: 'Admin passcode is already configured. Please sign in instead.',
    });
    return;
  }

  const body = req.body as Record<string, unknown>;
  const passcode = typeof body?.passcode === 'string' ? body.passcode : '';
  if (passcode.length < 10 || passcode.length > 128) {
    res.status(400).json({
      error: 'Initial admin passcode must be at least 10 characters.',
    });
    return;
  }

  const hash = hashPassword(passcode);
  const claimed = claimAdminHashOnce(hash);
  if (!claimed) {
    res.status(409).json({ error: 'Admin passcode was already claimed.' });
    return;
  }

  const token = signAuthToken(
    {
      id: 'admin-root',
      email: 'admin@cybersafe.local',
      displayName: 'Security Administrator',
      role: 'admin',
    },
    3600
  );

  logSecurityEvent(
    'ADMIN_CLAIMED',
    'admin@cybersafe.local',
    getClientIp(req),
    'First-run admin passcode claimed and hashed',
    'critical'
  );

  res.status(201).json({
    token,
    user: {
      id: 'admin-root',
      email: 'admin@cybersafe.local',
      displayName: 'Security Administrator',
      role: 'admin',
    },
  });
});

apiRouter.post('/auth/admin-login', authRateLimiter, (req, res: Response) => {
  const mode = getAdminAuthMode();
  if (mode === 'unclaimed') {
    res.status(409).json({
      error: 'Admin passcode is not set yet. Complete initial setup first.',
    });
    return;
  }

  const body = req.body as Record<string, unknown>;
  const passcode = typeof body?.passcode === 'string' ? body.passcode : '';
  if (!passcode || passcode.length > 128) {
    res.status(400).json({ error: 'Admin passcode is required.' });
    return;
  }

  let valid = false;
  if (mode === 'env') {
    valid = timingSafeSecretMatch(passcode, process.env.ADMIN_PASSCODE!.trim());
  } else {
    const claimedHash = getSetting('admin_passcode_hash');
    valid = claimedHash ? verifyPassword(passcode, claimedHash) : false;
  }

  if (!valid) {
    logSecurityEvent(
      'ADMIN_LOGIN_FAILED',
      'admin@cybersafe.local',
      getClientIp(req),
      'Invalid admin passcode attempt',
      'critical'
    );
    res.status(401).json({ error: 'Invalid administrator passcode.' });
    return;
  }

  const token = signAuthToken(
    {
      id: 'admin-root',
      email: 'admin@cybersafe.local',
      displayName: 'Security Administrator',
      role: 'admin',
    },
    3600
  );

  logSecurityEvent(
    'ADMIN_LOGIN',
    'admin@cybersafe.local',
    getClientIp(req),
    `Admin authenticated via ${mode} credential`,
    'info'
  );

  res.json({
    token,
    user: {
      id: 'admin-root',
      email: 'admin@cybersafe.local',
      displayName: 'Security Administrator',
      role: 'admin',
    },
  });
});

apiRouter.post('/auth/logout', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const auth = req.authUser!;
  revokeToken(auth.jti, auth.exp);
  logSecurityEvent('USER_LOGOUT', auth.email, getClientIp(req), 'Session revoked', 'info');
  res.json({ ok: true });
});

apiRouter.get('/auth/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const auth = req.authUser!;
  if (auth.role === 'admin') {
    res.json({
      user: {
        id: auth.sub,
        email: auth.email,
        displayName: auth.displayName,
        role: 'admin',
      },
    });
    return;
  }
  const dbUser = findUserPublicById(auth.sub);
  if (!dbUser) {
    res.status(401).json({ error: 'Account not found.' });
    return;
  }
  res.json({
    user: {
      id: dbUser.id,
      email: dbUser.email,
      displayName: dbUser.display_name,
      role: dbUser.role,
    },
  });
});

// User-owned scan history routes (strictly scoped by req.authUser.sub)
apiRouter.get('/scans', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const rows = listScansForUser(req.authUser!.sub);
  res.json({ scans: rows });
});

apiRouter.post('/scans', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const body = req.body as Record<string, unknown>;
  const scanType = body?.scanType === 'url' || body?.scanType === 'message' ? body.scanType : null;
  const riskLevel =
    body?.riskLevel === 'low' || body?.riskLevel === 'medium' || body?.riskLevel === 'high'
      ? body.riskLevel
      : null;
  const targetSummary = sanitizePlainText(body?.targetSummary, 220);
  const channel = sanitizePlainText(body?.channel, 24).toUpperCase() || 'URL';
  const score =
    typeof body?.score === 'number' && Number.isFinite(body.score)
      ? Math.min(100, Math.max(0, Math.round(body.score)))
      : null;
  const findingsCount =
    typeof body?.findingsCount === 'number' && Number.isFinite(body.findingsCount)
      ? Math.min(50, Math.max(0, Math.round(body.findingsCount)))
      : 0;

  if (!scanType || !riskLevel || !targetSummary || score === null) {
    res.status(400).json({ error: 'Invalid scan payload.' });
    return;
  }

  const saved = createScanForUser({
    id: `scn_${crypto.randomUUID()}`,
    user_id: req.authUser!.sub,
    scan_type: scanType,
    target_summary: targetSummary,
    channel,
    risk_level: riskLevel,
    score,
    findings_count: findingsCount,
  });

  res.status(201).json({ scan: saved });
});

apiRouter.delete('/scans/:id', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!idParam || !isSafeRecordId(idParam)) {
    res.status(400).json({ error: 'Invalid scan identifier.' });
    return;
  }
  const deleted = deleteScanForUser(idParam, req.authUser!.sub);
  if (!deleted) {
    res.status(404).json({ error: 'Scan record not found for this account.' });
    return;
  }
  res.json({ deleted: true });
});

// User-owned quiz progress routes
apiRouter.get('/quiz-progress', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  if (req.authUser!.role === 'admin') {
    res.json({ progress: null });
    return;
  }
  const row = getQuizProgressForUser(req.authUser!.sub);
  if (!row) {
    res.json({ progress: null });
    return;
  }
  let parsedAnswers: Record<string, number> = {};
  try {
    const raw = JSON.parse(row.answers_json) as Record<string, unknown>;
    for (const [k, v] of Object.entries(raw)) {
      if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 5) {
        parsedAnswers[sanitizePlainText(k, 16)] = v;
      }
    }
  } catch {
    parsedAnswers = {};
  }

  res.json({
    progress: {
      currentIndex: row.current_index,
      answers: parsedAnswers,
      completed: Boolean(row.completed),
      bestScore: row.best_score,
      totalAttempts: row.total_attempts,
      lastUpdated: row.updated_at,
    },
  });
});

apiRouter.put('/quiz-progress', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  if (req.authUser!.role === 'admin') {
    res.json({ saved: true });
    return;
  }
  const body = req.body as Record<string, unknown>;
  const currentIndex =
    typeof body?.currentIndex === 'number' && Number.isInteger(body.currentIndex)
      ? Math.min(20, Math.max(0, body.currentIndex))
      : 0;
  const completed = body?.completed === true ? 1 : 0;
  const bestScore =
    typeof body?.bestScore === 'number' && Number.isInteger(body.bestScore)
      ? Math.min(20, Math.max(0, body.bestScore))
      : 0;
  const totalAttempts =
    typeof body?.totalAttempts === 'number' && Number.isInteger(body.totalAttempts)
      ? Math.min(10000, Math.max(0, body.totalAttempts))
      : 0;

  const cleanAnswers: Record<string, number> = {};
  if (body?.answers && typeof body.answers === 'object' && !Array.isArray(body.answers)) {
    for (const [k, v] of Object.entries(body.answers as Record<string, unknown>)) {
      const cleanKey = sanitizePlainText(k, 16);
      if (cleanKey && typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 5) {
        cleanAnswers[cleanKey] = v;
      }
    }
  }

  upsertQuizProgressForUser({
    user_id: req.authUser!.sub,
    current_index: currentIndex,
    answers_json: JSON.stringify(cleanAnswers),
    completed,
    best_score: bestScore,
    total_attempts: totalAttempts,
  });

  res.json({ saved: true });
});

// Protected Admin Routes (requires both valid Bearer token AND admin role)
apiRouter.get('/admin/overview', requireAuth, requireAdmin, (_req, res: Response) => {
  const metrics = getAdminMetrics();
  res.json({
    metrics,
    environmentStatus: {
      geminiApiKeyConfigured: Boolean(
        process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
      ),
      adminPasscodeMode: getAdminAuthMode(),
      nodeEnv: process.env.NODE_ENV || 'development',
      cspEnabled: true,
      rateLimitingEnabled: true,
      parameterizedQueriesEnabled: true,
    },
  });
});

apiRouter.get('/admin/audit-logs', requireAuth, requireAdmin, (_req, res: Response) => {
  const events = getRecentSecurityEvents();
  res.json({ events });
});
