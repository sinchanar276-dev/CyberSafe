import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { auth, ensureUserProfileDocs, googleProvider } from '../firebase';
import type { AuthUser } from '../types/cybersafe';

interface FirebaseContextValue {
  authReady: boolean;
  authBusy: boolean;
  firebaseUser: User | null;
  cloudUser: AuthUser | null;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signOutGoogle: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

function formatFirebaseAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';
  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'Sign-in window was closed before completing Google authentication.';
    case 'auth/popup-blocked':
      return 'Browser blocked the Google sign-in popup. Please allow popups for this site and try again.';
    case 'auth/cancelled-popup-request':
      return 'Sign-in was cancelled.';
    case 'auth/network-request-failed':
      return 'Network error while reaching Google Authentication.';
    case 'auth/unauthorized-domain':
      return 'This domain is not yet authorized for Google sign-in.';
    default:
      return 'Unable to complete Google sign-in. Please try again.';
  }
}

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [cloudUser, setCloudUser] = useState<AuthUser | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    getRedirectResult(auth).catch((err) => {
      if (!active) return;
      const formatted = formatFirebaseAuthError(err);
      if (formatted) {
        setAuthError(formatted);
      }
    });

    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (!active) return;
      setFirebaseUser(fbUser);

      if (!fbUser) {
        setCloudUser(null);
        setAuthReady(true);
        return;
      }

      try {
        const ensured = await ensureUserProfileDocs(fbUser);
        if (!active) return;
        setCloudUser({
          id: ensured.uid,
          email: ensured.email,
          displayName: ensured.displayName,
          role: ensured.role,
          photoURL: ensured.photoURL,
        });
      } catch (err) {
        if (!active) return;
        setAuthError(
          err instanceof Error
            ? 'Signed in, but could not sync your account profile.'
            : 'Profile sync error.'
        );
        setCloudUser({
          id: fbUser.uid,
          email: fbUser.email || '',
          displayName: fbUser.displayName || 'CyberSafe User',
          role: 'user',
          photoURL: fbUser.photoURL || undefined,
        });
      } finally {
        if (active) {
          setAuthReady(true);
        }
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    setAuthBusy(true);
    const isStandaloneIos =
      typeof window !== 'undefined' &&
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;

    try {
      if (isStandaloneIos) {
        await signInWithRedirect(auth, googleProvider);
        return;
      }
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/operation-not-supported-in-this-environment'
      ) {
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch (redirectErr) {
          setAuthError(formatFirebaseAuthError(redirectErr));
          return;
        }
      }
      setAuthError(formatFirebaseAuthError(err));
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const signOutGoogle = useCallback(async () => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      await signOut(auth);
    } catch (err) {
      setAuthError(formatFirebaseAuthError(err));
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  return (
    <FirebaseContext.Provider
      value={{
        authReady,
        authBusy,
        firebaseUser,
        cloudUser,
        authError,
        clearAuthError,
        signInWithGoogle,
        signOutGoogle,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used inside FirebaseProvider');
  }
  return ctx;
}
