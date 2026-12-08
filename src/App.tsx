import { useCallback, useEffect, useState } from 'react';
import { AppSafetyGuide } from './components/AppSafetyGuide';
import { CyberBackdrop } from './components/CyberBackdrop';
import { EmergencySection } from './components/EmergencySection';
import { Footer } from './components/Footer';
import { HomeDashboard } from './components/HomeDashboard';
import { MessageAnalyzer } from './components/MessageAnalyzer';
import { Navbar } from './components/Navbar';
import { PasswordChecker } from './components/PasswordChecker';
import { SecurityPortal } from './components/SecurityPortal';
import { UrlChecker } from './components/UrlChecker';
import { WifiSafetyGuide } from './components/WifiSafetyGuide';
import { useFirebase } from './contexts/FirebaseContext';
import { TRANSLATIONS } from './data/translations';
import {
  createUserScan,
  deleteUserScan,
  saveUserQuizProgress,
  subscribeUserQuizProgress,
  subscribeUserScans,
} from './firebase';
import type {
  ActiveView,
  AuthUser,
  Language,
  QuizProgress,
  RiskLevel,
  SavedScanRecord,
  ThemeMode,
} from './types/cybersafe';

const THEME_STORAGE_KEY = 'cybersafe_theme';
const LANG_STORAGE_KEY = 'cybersafe_language';
const QUIZ_STORAGE_KEY = 'cybersafe_quiz_progress';

const DEFAULT_QUIZ_PROGRESS: QuizProgress = {
  currentIndex: 0,
  answers: {},
  completed: false,
  bestScore: 0,
  totalAttempts: 0,
  lastUpdated: '',
};

function readInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function readInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'hi' || saved === 'kn' || saved === 'en') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function readInitialQuizProgress(): QuizProgress {
  try {
    const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return DEFAULT_QUIZ_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<QuizProgress>;
    return {
      currentIndex: typeof parsed.currentIndex === 'number' ? parsed.currentIndex : 0,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      completed: Boolean(parsed.completed),
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      totalAttempts: typeof parsed.totalAttempts === 'number' ? parsed.totalAttempts : 0,
      lastUpdated: typeof parsed.lastUpdated === 'string' ? parsed.lastUpdated : '',
    };
  } catch {
    return DEFAULT_QUIZ_PROGRESS;
  }
}

export default function App() {
  const { authReady, firebaseUser, cloudUser, signOutGoogle } = useFirebase();

  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => {
    try {
      return window.location.hash === '#admin';
    } catch {
      return false;
    }
  });
  const [activeView, setActiveView] = useState<ActiveView>(() => {
    try {
      return window.location.hash === '#admin' ? 'account' : 'home';
    } catch {
      return 'home';
    }
  });
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [quizProgress, setQuizProgress] = useState<QuizProgress>(readInitialQuizProgress);

  // Admin Express session (strictly in React memory for #admin console)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminSessionUser, setAdminSessionUser] = useState<AuthUser | null>(null);

  // Real-time Firestore scans for authenticated Firebase user
  const [savedScans, setSavedScans] = useState<SavedScanRecord[]>([]);
  const [firestoreError, setFirestoreError] = useState<Error | null>(null);

  if (firestoreError) {
    throw firestoreError;
  }

  const activeUser: AuthUser | null = adminSessionUser ?? cloudUser;

  useEffect(() => {
    const syncAdminHash = () => {
      const hasAdminHash = window.location.hash === '#admin';
      setIsAdminRoute(hasAdminHash);
      if (hasAdminHash) {
        setActiveView('account');
      }
    };
    window.addEventListener('hashchange', syncAdminHash);
    return () => window.removeEventListener('hashchange', syncAdminHash);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(quizProgress));
    } catch {
      // ignore storage errors
    }
  }, [quizProgress]);

  // Attach Firestore onSnapshot listeners ONLY when auth is ready and user is authenticated
  useEffect(() => {
    if (!authReady || !firebaseUser) {
      setSavedScans([]);
      return;
    }

    const unsubScans = subscribeUserScans(
      firebaseUser.uid,
      (scans) => {
        setSavedScans(scans);
      },
      (err) => {
        setFirestoreError(err);
      }
    );

    const unsubQuiz = subscribeUserQuizProgress(
      firebaseUser.uid,
      (remoteProgress) => {
        if (remoteProgress) {
          setQuizProgress((prev) => ({
            ...remoteProgress,
            bestScore: Math.max(prev.bestScore, remoteProgress.bestScore),
          }));
        }
      },
      (err) => {
        setFirestoreError(err);
      }
    );

    return () => {
      unsubScans();
      unsubQuiz();
    };
  }, [authReady, firebaseUser]);

  const handleAdminAuthenticated = useCallback((token: string, user: AuthUser) => {
    setAdminToken(token);
    setAdminSessionUser(user);
  }, []);

  const handleLogout = useCallback(async () => {
    if (adminToken) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${adminToken}` },
        });
      } catch {
        // ignore network errors during logout
      }
      setAdminToken(null);
      setAdminSessionUser(null);
    }
    if (firebaseUser) {
      await signOutGoogle();
    }
    setSavedScans([]);
    setIsAdminRoute(false);
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, [adminToken, firebaseUser, signOutGoogle]);

  const handleRecordScan = useCallback(
    async (entry: {
      scanType: 'url' | 'message';
      targetSummary: string;
      channel: string;
      riskLevel: RiskLevel;
      score: number;
      findingsCount: number;
    }) => {
      if (!authReady || !firebaseUser) return;
      try {
        await createUserScan(firebaseUser.uid, entry);
      } catch (err) {
        if (err instanceof Error) {
          setFirestoreError(err);
        }
      }
    },
    [authReady, firebaseUser]
  );

  const handleDeleteScan = useCallback(
    async (scanId: string) => {
      if (!authReady || !firebaseUser) return;
      try {
        await deleteUserScan(firebaseUser.uid, scanId);
      } catch (err) {
        if (err instanceof Error) {
          setFirestoreError(err);
        }
      }
    },
    [authReady, firebaseUser]
  );

  const syncQuizProgress = useCallback(
    async (next: QuizProgress) => {
      setQuizProgress(next);
      if (authReady && firebaseUser) {
        try {
          await saveUserQuizProgress(firebaseUser.uid, next);
        } catch (err) {
          if (err instanceof Error) {
            setFirestoreError(err);
          }
        }
      }
    },
    [authReady, firebaseUser]
  );

  const handleNavigate = (view: ActiveView) => {
    setIsAdminRoute(false);
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleResetQuiz = () => {
    const next: QuizProgress = {
      currentIndex: 0,
      answers: {},
      completed: false,
      bestScore: quizProgress.bestScore,
      totalAttempts: quizProgress.totalAttempts,
      lastUpdated: new Date().toISOString(),
    };
    void syncQuizProgress(next);
  };

  const copy = TRANSLATIONS[language];

  return (
    <div className="relative min-h-screen w-full overflow-x-clip flex flex-col bg-slate-100 text-slate-900 dark:bg-[#0A0A12] dark:text-slate-100 transition-colors duration-200">
      <CyberBackdrop />

      <div className="relative z-10 flex-1 flex flex-col min-w-0 w-full">
        <Navbar
          activeView={activeView}
          onNavigate={handleNavigate}
          language={language}
          onLanguageChange={setLanguage}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          currentUser={activeUser}
          copy={copy}
        />

        <main className="flex-1 min-w-0 w-full">
          {activeView === 'home' && (
            <HomeDashboard
              onNavigate={handleNavigate}
              language={language}
              copy={copy}
              quizBestScore={quizProgress.totalAttempts > 0 ? quizProgress.bestScore : null}
            />
          )}
          {activeView === 'url-checker' && (
            <UrlChecker language={language} copy={copy} onRecordScan={handleRecordScan} />
          )}
          {activeView === 'message-analyzer' && (
            <MessageAnalyzer
              language={language}
              copy={copy}
              onRecordScan={handleRecordScan}
            />
          )}
          {activeView === 'password-checker' && (
            <PasswordChecker language={language} copy={copy} />
          )}
          {activeView === 'wifi-safety' && (
            <WifiSafetyGuide language={language} copy={copy} />
          )}
          {activeView === 'app-safety' && (
            <AppSafetyGuide
              language={language}
              copy={copy}
              quizProgress={quizProgress}
              onUpdateQuizProgress={(next) => {
                void syncQuizProgress(next);
              }}
              onResetQuizProgress={handleResetQuiz}
            />
          )}
          {activeView === 'emergency' && (
            <EmergencySection language={language} copy={copy} standalone />
          )}
          {activeView === 'account' && (
            <SecurityPortal
              copy={copy}
              showAdminAccess={isAdminRoute}
              authToken={adminToken}
              currentUser={activeUser}
              isFirebaseSession={Boolean(firebaseUser)}
              onAdminAuthenticated={handleAdminAuthenticated}
              onLogout={() => {
                void handleLogout();
              }}
              savedScans={savedScans}
              onDeleteScan={(id) => {
                void handleDeleteScan(id);
              }}
            />
          )}
        </main>

        <Footer onNavigate={handleNavigate} copy={copy} />
      </div>
    </div>
  );
}
