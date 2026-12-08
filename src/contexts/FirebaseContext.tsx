import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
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
      return 'This domain is not yet authorized in Firebase Authentication settings.';
    default:
      return error instanceof Error
        ? error.message
        : 'Unable to complete Google sign-in.';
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
            ? 'Signed in, but could not sync profile with Cloud Firestore.'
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
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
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
