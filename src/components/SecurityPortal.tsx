import { useEffect, useState, type FormEvent } from 'react';
import {
  Cloud,
  KeyRound,
  Lock,
  LogOut,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';
import type { TranslationCopy } from '../data/translations';
import type {
  AuthUser,
  SavedScanRecord,
  SecurityEventRecord,
} from '../types/cybersafe';
import { CyberPanel } from './CyberPanel';
import { RiskIndicator } from './RiskIndicator';

interface SecurityPortalProps {
  copy: TranslationCopy;
  showAdminAccess?: boolean;
  authToken: string | null;
  currentUser: AuthUser | null;
  isFirebaseSession: boolean;
  onAdminAuthenticated: (token: string, user: AuthUser) => void;
  onLogout: () => void;
  savedScans: SavedScanRecord[];
  onDeleteScan: (scanId: string) => void;
}

type AuthTab = 'google' | 'admin';

interface AdminStatus {
  configured: boolean;
  mode: 'env' | 'claimed' | 'unclaimed';
}

interface AdminOverview {
  metrics: {
    totalUsers: number;
    totalScans: number;
    riskBreakdown: Record<'low' | 'medium' | 'high', number>;
  };
  environmentStatus: {
    geminiApiKeyConfigured: boolean;
    adminPasscodeMode: string;
    nodeEnv: string;
    cspEnabled: boolean;
    rateLimitingEnabled: boolean;
    parameterizedQueriesEnabled: boolean;
  };
}

export function SecurityPortal({
  copy,
  showAdminAccess = false,
  authToken,
  currentUser,
  isFirebaseSession,
  onAdminAuthenticated,
  onLogout,
  savedScans,
  onDeleteScan,
}: SecurityPortalProps) {
  const { authBusy, authError, clearAuthError, signInWithGoogle } = useFirebase();

  const [authTab, setAuthTab] = useState<AuthTab>(showAdminAccess ? 'admin' : 'google');
  const [adminPasscode, setAdminPasscode] = useState('');
  const [adminConfirmPasscode, setAdminConfirmPasscode] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [adminStatus, setAdminStatus] = useState<AdminStatus | null>(null);
  const [adminOverview, setAdminOverview] = useState<AdminOverview | null>(null);
  const [auditLogs, setAuditLogs] = useState<SecurityEventRecord[]>([]);

  useEffect(() => {
    setAuthTab(showAdminAccess ? 'admin' : 'google');
    setErrorMessage(null);
    setStatusMessage(null);
    clearAuthError();
  }, [showAdminAccess, clearAuthError]);

  useEffect(() => {
    if (!showAdminAccess && !(authToken && currentUser?.role === 'admin')) {
      setAdminStatus(null);
      return;
    }
    let active = true;
    fetch('/api/auth/admin-status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: AdminStatus | null) => {
        if (active && data) setAdminStatus(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [showAdminAccess, authToken, currentUser]);

  useEffect(() => {
    if (!authToken || currentUser?.role !== 'admin') {
      setAdminOverview(null);
      setAuditLogs([]);
      return;
    }

    let active = true;
    const headers = { Authorization: `Bearer ${authToken}` };

    Promise.all([
      fetch('/api/admin/overview', { headers }).then((r) => (r.ok ? r.json() : null)),
      fetch('/api/admin/audit-logs', { headers }).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([overviewData, logData]) => {
        if (!active) return;
        if (overviewData) setAdminOverview(overviewData as AdminOverview);
        if (logData && Array.isArray((logData as { events?: SecurityEventRecord[] }).events)) {
          setAuditLogs((logData as { events: SecurityEventRecord[] }).events);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [authToken, currentUser]);

  const handleGoogleSignIn = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    clearAuthError();
    await signInWithGoogle();
  };

  const handleAdminSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const isUnclaimed = adminStatus?.mode === 'unclaimed';
    if (isUnclaimed && adminPasscode !== adminConfirmPasscode) {
      setErrorMessage('Passcodes do not match.');
      return;
    }

    setBusy(true);
    try {
      const endpoint = isUnclaimed ? '/api/auth/admin-claim' : '/api/auth/admin-login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: adminPasscode }),
      });

      const data = (await res.json()) as {
        token?: string;
        user?: AuthUser;
        error?: string;
      };

      if (!res.ok || !data.token || !data.user) {
        setErrorMessage(data.error || 'Administrator authentication failed.');
        return;
      }

      setAdminPasscode('');
      setAdminConfirmPasscode('');
      onAdminAuthenticated(data.token, data.user);
      setStatusMessage(
        isUnclaimed
          ? 'Administrator passcode claimed and hashed on server.'
          : 'Administrator session verified.'
      );
    } catch {
      setErrorMessage('Network error while verifying administrator access.');
    } finally {
      setBusy(false);
    }
  };

  const visibleError = errorMessage || authError;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-6 sm:space-y-8">
      <div className="space-y-3 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wide text-cyan-700 dark:text-[#00F0FF]">
          <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.account.kicker}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white break-words">
          {copy.account.heading}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {copy.account.intro}
        </p>
      </div>

      {/* Security Safeguards Banner */}
      <div className="cyber-clip-sm border border-emerald-500/45 dark:border-emerald-400/45 bg-emerald-50/70 dark:bg-emerald-500/10 px-3 sm:px-4 py-3 text-xs font-mono text-slate-800 dark:text-slate-100 flex flex-wrap items-center gap-x-6 gap-y-2 break-words">
        <span>{copy.account.bannerToken}</span>
        <span>{copy.account.bannerHash}</span>
        <span>{copy.account.bannerDb}</span>
      </div>

      {!currentUser ? (
        <CyberPanel tag="Account Access" coord="Firebase Protected">
          <div className="space-y-6">
            {showAdminAccess && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('google');
                    setErrorMessage(null);
                    clearAuthError();
                  }}
                  className={`cyber-clip-sm inline-flex items-center gap-2 px-3 sm:px-4 py-2 text-xs font-display font-bold tracking-wide whitespace-normal sm:whitespace-nowrap text-center ${
                    authTab === 'google'
                      ? 'bg-[#FCEE0A] text-[#0A0A12]'
                      : 'border border-slate-300 dark:border-[#00F0FF]/35 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <UserCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.account.tabSignIn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('admin');
                    setErrorMessage(null);
                    clearAuthError();
                  }}
                  className={`cyber-clip-sm inline-flex items-center gap-2 px-3 sm:px-4 py-2 text-xs font-display font-bold tracking-wide whitespace-normal sm:whitespace-nowrap text-center ${
                    authTab === 'admin'
                      ? 'bg-[#FF003C] text-white'
                      : 'border border-rose-400/50 dark:border-[#FF003C]/45 text-rose-700 dark:text-[#FF003C]'
                  }`}
                >
                  <KeyRound className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.account.tabAdmin}</span>
                </button>
              </div>
            )}

            {visibleError && (
              <div
                role="alert"
                className="cyber-clip-sm border border-rose-500 dark:border-[#FF003C] bg-rose-50 dark:bg-[#FF003C]/15 px-4 py-3 text-sm text-rose-900 dark:text-rose-200"
              >
                {visibleError}
              </div>
            )}
            {statusMessage && (
              <div className="cyber-clip-sm border border-emerald-500 dark:border-emerald-400 bg-emerald-50 dark:bg-emerald-500/15 px-4 py-3 text-sm text-emerald-900 dark:text-emerald-300">
                {statusMessage}
              </div>
            )}

            {authTab === 'admin' ? (
              <form onSubmit={handleAdminSubmit} className="space-y-4 max-w-md">
                {adminStatus?.mode === 'unclaimed' ? (
                  <div className="cyber-clip-sm border border-amber-400/60 dark:border-[#FCEE0A]/60 bg-amber-50 dark:bg-[#FCEE0A]/10 p-4 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                    <strong className="font-display uppercase text-amber-800 dark:text-[#FCEE0A] block mb-1">
                      {copy.account.firstRunTitle}
                    </strong>
                    {copy.account.firstRunDesc}
                  </div>
                ) : (
                  <p className="text-xs font-mono text-slate-600 dark:text-slate-300">
                    {copy.account.authModeLabel}{' '}
                    {adminStatus?.mode === 'env' ? 'SERVER ENV SECRET' : 'CLAIMED SCRYPT HASH'}
                  </p>
                )}

                <div>
                  <label
                    htmlFor="admin-passcode-input"
                    className="block text-xs font-mono uppercase text-slate-700 dark:text-[#00F0FF] mb-1.5"
                  >
                    {adminStatus?.mode === 'unclaimed'
                      ? copy.account.adminSetPassLabel
                      : copy.account.adminPassLabel}
                  </label>
                  <input
                    id="admin-passcode-input"
                    type="password"
                    required
                    minLength={adminStatus?.mode === 'unclaimed' ? 10 : 1}
                    maxLength={128}
                    value={adminPasscode}
                    onChange={(e) => setAdminPasscode(e.target.value)}
                    autoComplete="current-password"
                    className="w-full cyber-clip-sm border border-slate-300 dark:border-[#00F0FF]/45 bg-slate-50 dark:bg-[#0A0A12] px-4 py-2.5 text-sm font-mono text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                  />
                </div>

                {adminStatus?.mode === 'unclaimed' && (
                  <div>
                    <label
                      htmlFor="admin-passcode-confirm"
                      className="block text-xs font-mono uppercase text-slate-700 dark:text-[#00F0FF] mb-1.5"
                    >
                      {copy.account.adminConfirmLabel}
                    </label>
                    <input
                      id="admin-passcode-confirm"
                      type="password"
                      required
                      minLength={10}
                      maxLength={128}
                      value={adminConfirmPasscode}
                      onChange={(e) => setAdminConfirmPasscode(e.target.value)}
                      autoComplete="new-password"
                      className="w-full cyber-clip-sm border border-slate-300 dark:border-[#00F0FF]/45 bg-slate-50 dark:bg-[#0A0A12] px-4 py-2.5 text-sm font-mono text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="cyber-cta-clip px-6 py-3 bg-[#FCEE0A] hover:bg-[#ffe938] disabled:opacity-50 text-[#0A0A12] font-display font-bold uppercase tracking-wider text-xs"
                >
                  {busy
                    ? copy.account.verifying
                    : adminStatus?.mode === 'unclaimed'
                    ? copy.account.claimAdminBtn
                    : copy.account.unlockAdminBtn}
                </button>
              </form>
            ) : (
              <div className="max-w-xl space-y-5">
                <div className="space-y-2">
                  <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
                    {copy.account.googleTitle}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {copy.account.googleDesc}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={authBusy}
                  onClick={() => {
                    void handleGoogleSignIn();
                  }}
                  className="cyber-cta-clip inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-[#FCEE0A] hover:bg-[#ffe938] disabled:opacity-50 text-[#0A0A12] font-display font-bold uppercase tracking-wider text-xs sm:text-sm transition-transform active:translate-y-px"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
                    />
                  </svg>
                  <span>
                    {authBusy ? copy.account.googleSigningIn : copy.account.googleSignInBtn}
                  </span>
                </button>
              </div>
            )}
          </div>
        </CyberPanel>
      ) : (
        <div className="space-y-8">
          {/* Active Session Summary */}
          <CyberPanel
            variant={currentUser.role === 'admin' ? 'yellow' : 'cyan'}
            tag={`SESSION // ROLE: ${currentUser.role.toUpperCase()}`}
            coord={currentUser.email}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                {currentUser.photoURL && (
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.displayName}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-none cyber-clip-sm border border-cyan-600/40 dark:border-[#00F0FF]/50 object-cover shrink-0"
                  />
                )}
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase text-cyan-700 dark:text-[#00F0FF]">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{copy.account.sessionActive}</span>
                  </div>
                  <h2 className="text-xl font-display font-bold uppercase text-slate-900 dark:text-white break-words">
                    {currentUser.displayName}
                  </h2>
                  <p className="text-xs font-mono text-slate-600 dark:text-slate-300 break-all">
                    {currentUser.email} · {copy.account.scopedNote} ({currentUser.role})
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onLogout}
                className="cyber-clip-sm inline-flex items-center gap-2 px-4 py-2.5 border border-rose-500/60 dark:border-[#FF003C] bg-rose-50 dark:bg-[#FF003C]/15 text-rose-800 dark:text-[#FF003C] font-mono text-xs uppercase font-semibold self-start sm:self-auto shrink-0"
              >
                <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.account.signOutBtn}</span>
              </button>
            </div>
          </CyberPanel>

          {/* Real-time Cloud Firestore Scan History */}
          {isFirebaseSession && (
            <CyberPanel tag="Cloud Firestore Scans" coord={`${savedScans.length}`}>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                  <div className="min-w-0">
                    <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                      {copy.account.savedScansTitle}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {copy.account.savedScansSub}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 dark:text-emerald-400 shrink-0">
                    <Cloud className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{copy.account.cloudSyncNote}</span>
                  </div>
                </div>

                {savedScans.length === 0 ? (
                  <p className="text-sm text-slate-600 dark:text-slate-400 py-4">
                    {copy.account.noScansMsg}
                  </p>
                ) : (
                  <div className="divide-y divide-slate-200 dark:divide-[#00F0FF]/20">
                    {savedScans.map((scan) => (
                      <div
                        key={scan.id}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-w-0"
                      >
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="text-xs font-mono text-cyan-700 dark:text-[#00F0FF] break-words">
                            {scan.scan_type} · {scan.channel} · {scan.findings_count}{' '}
                            {copy.account.indicatorsWord}
                          </div>
                          <p className="text-xs font-mono text-slate-800 dark:text-slate-200 truncate w-full sm:max-w-2xl">
                            {scan.target_summary}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
                          <RiskIndicator
                            level={scan.risk_level}
                            score={scan.score}
                            compact
                            labels={copy.risk}
                          />
                          <button
                            type="button"
                            onClick={() => onDeleteScan(scan.id)}
                            aria-label="Delete scan record"
                            className="p-1.5 text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-[#FF003C]"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CyberPanel>
          )}

          {/* Protected Express Admin Console (#admin) */}
          {authToken && currentUser.role === 'admin' && adminOverview && (
            <div className="space-y-6">
              <CyberPanel
                variant="danger"
                tag="Admin Overview"
                coord={adminOverview.environmentStatus.nodeEnv}
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-rose-600 dark:text-[#FF003C]" aria-hidden="true" />
                    <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                      {copy.account.adminOverviewTitle}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/35 bg-slate-50 dark:bg-[#0A0A12] p-4">
                      <div className="text-xs font-mono text-slate-500 dark:text-[#00F0FF]">
                        {copy.account.regUsersLabel}
                      </div>
                      <div className="text-2xl font-display font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
                        {adminOverview.metrics.totalUsers}
                      </div>
                    </div>
                    <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/35 bg-slate-50 dark:bg-[#0A0A12] p-4">
                      <div className="text-xs font-mono text-slate-500 dark:text-[#00F0FF]">
                        {copy.account.savedScansLabel}
                      </div>
                      <div className="text-2xl font-display font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
                        {adminOverview.metrics.totalScans}
                      </div>
                    </div>
                    <div className="cyber-clip-sm border border-slate-200 dark:border-[#FF003C]/45 bg-slate-50 dark:bg-[#0A0A12] p-4">
                      <div className="text-xs font-mono text-rose-700 dark:text-[#FF003C]">
                        {copy.account.highRiskLabel}
                      </div>
                      <div className="text-2xl font-display font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
                        {adminOverview.metrics.riskBreakdown.high}
                      </div>
                    </div>
                    <div className="cyber-clip-sm border border-slate-200 dark:border-[#FCEE0A]/45 bg-slate-50 dark:bg-[#0A0A12] p-4">
                      <div className="text-xs font-mono text-amber-700 dark:text-[#FCEE0A]">
                        {copy.account.adminModeLabel}
                      </div>
                      <div className="text-sm font-mono font-bold text-slate-900 dark:text-[#FCEE0A] mt-2">
                        {adminOverview.environmentStatus.adminPasscodeMode}
                      </div>
                    </div>
                  </div>
                </div>
              </CyberPanel>

              <CyberPanel tag="Recent Security Events" coord={`${auditLogs.length} events`}>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-cyan-700 dark:text-[#00F0FF]" aria-hidden="true" />
                    <h3 className="text-base font-display font-bold text-slate-900 dark:text-white">
                      {copy.account.auditTitle}
                    </h3>
                  </div>

                  {auditLogs.length === 0 ? (
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {copy.account.noAuditMsg}
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-200 dark:divide-[#00F0FF]/20">
                      {auditLogs.map((evt) => (
                        <div
                          key={evt.id}
                          className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={
                                  evt.severity === 'critical'
                                    ? 'text-rose-700 dark:text-[#FF003C] font-bold'
                                    : evt.severity === 'warning'
                                    ? 'text-amber-700 dark:text-[#FCEE0A] font-bold'
                                    : 'text-cyan-700 dark:text-[#00F0FF] font-bold'
                                }
                              >
                                [{evt.event_type}]
                              </span>
                              <span className="text-slate-700 dark:text-slate-200 break-all">
                                {evt.actor_email}
                              </span>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 break-words">{evt.detail}</p>
                          </div>
                          <span className="text-slate-500 dark:text-slate-500 tabular-nums shrink-0">
                            {new Date(evt.created_at).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CyberPanel>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
