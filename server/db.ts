import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DATA_DIR = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
}

const DB_PATH = path.resolve(DATA_DIR, 'cybersafe.db');
if (!DB_PATH.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid database path boundary');
}

export const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    display_name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS scans (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    scan_type TEXT NOT NULL CHECK (scan_type IN ('url', 'message')),
    target_summary TEXT NOT NULL,
    channel TEXT NOT NULL,
    risk_level TEXT NOT NULL CHECK (risk_level IN ('low', 'medium', 'high')),
    score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
    findings_count INTEGER NOT NULL CHECK (findings_count >= 0),
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_scans_user_created ON scans (user_id, created_at DESC);

  CREATE TABLE IF NOT EXISTS quiz_progress (
    user_id TEXT PRIMARY KEY,
    current_index INTEGER NOT NULL DEFAULT 0,
    answers_json TEXT NOT NULL DEFAULT '{}',
    completed INTEGER NOT NULL DEFAULT 0,
    best_score INTEGER NOT NULL DEFAULT 0,
    total_attempts INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS app_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS revoked_tokens (
    jti TEXT PRIMARY KEY,
    expires_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS security_events (
    id TEXT PRIMARY KEY,
    event_type TEXT NOT NULL,
    actor_email TEXT NOT NULL,
    ip_address TEXT NOT NULL,
    detail TEXT NOT NULL,
    severity TEXT NOT NULL CHECK (severity IN ('info', 'warning', 'critical')),
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_security_events_created ON security_events (created_at DESC);
`);

export interface UserRow {
  id: string;
  email: string;
  display_name: string;
  password_hash: string;
  role: 'user' | 'admin';
  created_at: string;
}

export interface ScanRow {
  id: string;
  user_id: string;
  scan_type: 'url' | 'message';
  target_summary: string;
  channel: string;
  risk_level: 'low' | 'medium' | 'high';
  score: number;
  findings_count: number;
  created_at: string;
}

export interface QuizProgressRow {
  user_id: string;
  current_index: number;
  answers_json: string;
  completed: number;
  best_score: number;
  total_attempts: number;
  updated_at: string;
}

export interface SecurityEventRow {
  id: string;
  event_type: string;
  actor_email: string;
  ip_address: string;
  detail: string;
  severity: 'info' | 'warning' | 'critical';
  created_at: string;
}

const stmtFindUserByEmail = db.prepare('SELECT * FROM users WHERE email = ? LIMIT 1');
const stmtFindUserById = db.prepare(
  'SELECT id, email, display_name, role, created_at FROM users WHERE id = ? LIMIT 1'
);
const stmtInsertUser = db.prepare(
  'INSERT INTO users (id, email, display_name, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?)'
);
const stmtListScansByUser = db.prepare(
  'SELECT id, user_id, scan_type, target_summary, channel, risk_level, score, findings_count, created_at FROM scans WHERE user_id = ? ORDER BY created_at DESC LIMIT 50'
);
const stmtInsertScan = db.prepare(
  'INSERT INTO scans (id, user_id, scan_type, target_summary, channel, risk_level, score, findings_count, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
);
const stmtDeleteUserScan = db.prepare('DELETE FROM scans WHERE id = ? AND user_id = ?');
const stmtGetQuizProgress = db.prepare('SELECT * FROM quiz_progress WHERE user_id = ? LIMIT 1');
const stmtUpsertQuizProgress = db.prepare(`
  INSERT INTO quiz_progress (user_id, current_index, answers_json, completed, best_score, total_attempts, updated_at)
  VALUES (?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(user_id) DO UPDATE SET
    current_index = excluded.current_index,
    answers_json = excluded.answers_json,
    completed = excluded.completed,
    best_score = excluded.best_score,
    total_attempts = excluded.total_attempts,
    updated_at = excluded.updated_at
`);
const stmtGetSetting = db.prepare('SELECT value FROM app_settings WHERE key = ? LIMIT 1');
const stmtSetSetting = db.prepare(`
  INSERT INTO app_settings (key, value, updated_at)
  VALUES (?, ?, ?)
  ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
`);
const stmtInsertSettingIfAbsent = db.prepare(
  'INSERT OR IGNORE INTO app_settings (key, value, updated_at) VALUES (?, ?, ?)'
);
const stmtRevokeToken = db.prepare(
  'INSERT OR IGNORE INTO revoked_tokens (jti, expires_at) VALUES (?, ?)'
);
const stmtCheckRevokedToken = db.prepare('SELECT jti FROM revoked_tokens WHERE jti = ? LIMIT 1');
const stmtPruneRevokedTokens = db.prepare('DELETE FROM revoked_tokens WHERE expires_at < ?');
const stmtInsertSecurityEvent = db.prepare(
  'INSERT INTO security_events (id, event_type, actor_email, ip_address, detail, severity, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
);
const stmtCountUsers = db.prepare('SELECT COUNT(*) AS cnt FROM users');
const stmtCountScans = db.prepare('SELECT COUNT(*) AS cnt FROM scans');
const stmtRiskDistribution = db.prepare(
  'SELECT risk_level, COUNT(*) AS cnt FROM scans GROUP BY risk_level'
);
const stmtRecentSecurityEvents = db.prepare(
  'SELECT id, event_type, actor_email, ip_address, detail, severity, created_at FROM security_events ORDER BY created_at DESC LIMIT 50'
);

export function findUserByEmail(email: string): UserRow | undefined {
  return stmtFindUserByEmail.get(email) as unknown as UserRow | undefined;
}

export function findUserPublicById(
  id: string
): Omit<UserRow, 'password_hash'> | undefined {
  return stmtFindUserById.get(id) as unknown as Omit<UserRow, 'password_hash'> | undefined;
}

export function createUser(
  id: string,
  email: string,
  displayName: string,
  passwordHash: string
): void {
  stmtInsertUser.run(id, email, displayName, passwordHash, 'user', new Date().toISOString());
}

export function listScansForUser(userId: string): ScanRow[] {
  return stmtListScansByUser.all(userId) as unknown as ScanRow[];
}

export function createScanForUser(scan: Omit<ScanRow, 'created_at'>): ScanRow {
  const createdAt = new Date().toISOString();
  stmtInsertScan.run(
    scan.id,
    scan.user_id,
    scan.scan_type,
    scan.target_summary,
    scan.channel,
    scan.risk_level,
    scan.score,
    scan.findings_count,
    createdAt
  );
  return { ...scan, created_at: createdAt };
}

export function deleteScanForUser(scanId: string, userId: string): boolean {
  const result = stmtDeleteUserScan.run(scanId, userId);
  return result.changes > 0;
}

export function getQuizProgressForUser(userId: string): QuizProgressRow | undefined {
  return stmtGetQuizProgress.get(userId) as unknown as QuizProgressRow | undefined;
}

export function upsertQuizProgressForUser(row: Omit<QuizProgressRow, 'updated_at'>): void {
  stmtUpsertQuizProgress.run(
    row.user_id,
    row.current_index,
    row.answers_json,
    row.completed,
    row.best_score,
    row.total_attempts,
    new Date().toISOString()
  );
}

export function getSetting(key: string): string | undefined {
  const row = stmtGetSetting.get(key) as unknown as { value: string } | undefined;
  return row?.value;
}

export function setSetting(key: string, value: string): void {
  stmtSetSetting.run(key, value, new Date().toISOString());
}

export function claimAdminHashOnce(hash: string): boolean {
  const res = stmtInsertSettingIfAbsent.run(
    'admin_passcode_hash',
    hash,
    new Date().toISOString()
  );
  return res.changes > 0;
}

export function revokeToken(jti: string, expiresAt: number): void {
  stmtPruneRevokedTokens.run(Math.floor(Date.now() / 1000));
  stmtRevokeToken.run(jti, expiresAt);
}

export function isTokenRevoked(jti: string): boolean {
  const row = stmtCheckRevokedToken.get(jti);
  return Boolean(row);
}

export function logSecurityEvent(
  eventType: string,
  actorEmail: string,
  ipAddress: string,
  detail: string,
  severity: 'info' | 'warning' | 'critical' = 'info'
): void {
  const id = `evt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  stmtInsertSecurityEvent.run(
    id,
    eventType.slice(0, 64),
    actorEmail.slice(0, 120),
    ipAddress.slice(0, 64),
    detail.slice(0, 280),
    severity,
    new Date().toISOString()
  );
}

export function getAdminMetrics(): {
  totalUsers: number;
  totalScans: number;
  riskBreakdown: Record<'low' | 'medium' | 'high', number>;
} {
  const u = stmtCountUsers.get() as unknown as { cnt: number };
  const s = stmtCountScans.get() as unknown as { cnt: number };
  const rows = stmtRiskDistribution.all() as unknown as Array<{
    risk_level: 'low' | 'medium' | 'high';
    cnt: number;
  }>;
  const riskBreakdown = { low: 0, medium: 0, high: 0 };
  for (const r of rows) {
    if (r.risk_level in riskBreakdown) {
      riskBreakdown[r.risk_level] = r.cnt;
    }
  }
  return {
    totalUsers: u?.cnt ?? 0,
    totalScans: s?.cnt ?? 0,
    riskBreakdown,
  };
}

export function getRecentSecurityEvents(): SecurityEventRow[] {
  return stmtRecentSecurityEvents.all() as unknown as SecurityEventRow[];
}
