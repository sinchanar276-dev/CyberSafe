import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import type { QuizProgress, RiskLevel, SavedScanRecord } from './types/cybersafe';
import { sanitizeFormInput } from './utils/sanitize';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const BOOTSTRAPPED_ADMIN_EMAIL = 'sinchanar276@gmail.com';

// Volumetric boundaries synchronized verbatim with firebase-blueprint.json
export const BLUEPRINT_LIMITS = {
  UID_MAX_LENGTH: 128,
  DISPLAY_NAME_MAX_LENGTH: 80,
  PHOTO_URL_MAX_LENGTH: 512,
  EMAIL_MAX_LENGTH: 160,
  SCAN_ID_MIN_LENGTH: 6,
  SCAN_ID_MAX_LENGTH: 80,
  TARGET_SUMMARY_MAX_LENGTH: 220,
  CHANNEL_MAX_LENGTH: 24,
  SCORE_MIN: 0,
  SCORE_MAX: 100,
  FINDINGS_MIN: 0,
  FINDINGS_MAX: 50,
  QUIZ_MAX_INDEX: 10,
  QUIZ_MAX_ANSWERS: 10,
  QUIZ_MAX_ATTEMPTS: 10000,
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  CHANNEL_PATTERN: /^[A-Z0-9_-]{1,24}$/,
} as const;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function assertValidSafeId(id: string, label: string): string {
  const trimmed = id.trim();
  if (!BLUEPRINT_LIMITS.ID_PATTERN.test(trimmed) || trimmed.length > BLUEPRINT_LIMITS.UID_MAX_LENGTH) {
    throw new Error(`Invalid ${label} format.`);
  }
  return trimmed;
}

function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') {
    return val;
  }
  return new Date().toISOString();
}

export interface EnsuredFirebaseProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: 'user' | 'admin';
}

export async function ensureUserProfileDocs(fbUser: User): Promise<EnsuredFirebaseProfile> {
  const uid = assertValidSafeId(fbUser.uid, 'user UID');
  const rawName = sanitizeFormInput(
    fbUser.displayName || fbUser.email?.split('@')[0] || 'CyberSafe User',
    BLUEPRINT_LIMITS.DISPLAY_NAME_MAX_LENGTH
  );
  const displayName = rawName.length >= 1 ? rawName : 'CyberSafe User';
  const email = sanitizeFormInput(fbUser.email || '', BLUEPRINT_LIMITS.EMAIL_MAX_LENGTH).toLowerCase();
  const cleanPhoto =
    typeof fbUser.photoURL === 'string' && fbUser.photoURL.trim().length > 0
      ? fbUser.photoURL.trim().slice(0, BLUEPRINT_LIMITS.PHOTO_URL_MAX_LENGTH)
      : undefined;

  const isBootstrappedAdmin =
    fbUser.emailVerified === true && email === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();

  const publicPath = `users/${uid}`;
  const publicRef = doc(db, 'users', uid);

  let resolvedRole: 'user' | 'admin' = isBootstrappedAdmin ? 'admin' : 'user';

  let publicSnap;
  try {
    publicSnap = await getDoc(publicRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, publicPath);
  }

  if (!publicSnap.exists()) {
    const publicPayload: Record<string, unknown> = {
      uid,
      displayName,
      role: resolvedRole,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (cleanPhoto) {
      publicPayload.photoURL = cleanPhoto;
    }
    try {
      await setDoc(publicRef, publicPayload);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, publicPath);
    }
  } else {
    const existingData = publicSnap.data();
    if (existingData?.role === 'admin') {
      resolvedRole = 'admin';
    }
    const updatePayload: Record<string, unknown> = {
      displayName,
      updatedAt: serverTimestamp(),
    };
    if (cleanPhoto) {
      updatePayload.photoURL = cleanPhoto;
    }
    try {
      await updateDoc(publicRef, updatePayload);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, publicPath);
    }
  }

  if (email.length >= 5) {
    const privatePath = `users/${uid}/private/info`;
    const privateRef = doc(db, 'users', uid, 'private', 'info');
    let privateSnap;
    try {
      privateSnap = await getDoc(privateRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, privatePath);
    }

    if (!privateSnap.exists()) {
      try {
        await setDoc(privateRef, {
          uid,
          email,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, privatePath);
      }
    } else if (privateSnap.data()?.email !== email) {
      try {
        await updateDoc(privateRef, {
          email,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, privatePath);
      }
    }
  }

  return {
    uid,
    displayName,
    email,
    photoURL: cleanPhoto,
    role: resolvedRole,
  };
}

export function subscribeUserScans(
  uid: string,
  onScans: (scans: SavedScanRecord[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const safeUid = assertValidSafeId(uid, 'user UID');
  const scansPath = `users/${safeUid}/scans`;
  const q = query(collection(db, 'users', safeUid, 'scans'), where('userId', '==', safeUid), limit(50));

  return onSnapshot(
    q,
    (snapshot) => {
      const records: SavedScanRecord[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: typeof d.id === 'string' ? d.id : docSnap.id,
          user_id: typeof d.userId === 'string' ? d.userId : safeUid,
          scan_type: d.scanType === 'message' ? 'message' : 'url',
          target_summary: typeof d.targetSummary === 'string' ? d.targetSummary : '',
          channel: typeof d.channel === 'string' ? d.channel : 'URL',
          risk_level:
            d.riskLevel === 'high' || d.riskLevel === 'medium' ? d.riskLevel : 'low',
          score: typeof d.score === 'number' ? d.score : 0,
          findings_count: typeof d.findingsCount === 'number' ? d.findingsCount : 0,
          created_at: timestampToIso(d.createdAt),
        };
      });
      records.sort((a, b) => b.created_at.localeCompare(a.created_at));
      onScans(records);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, scansPath);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export async function createUserScan(
  uid: string,
  entry: {
    scanType: 'url' | 'message';
    targetSummary: string;
    channel: string;
    riskLevel: RiskLevel;
    score: number;
    findingsCount: number;
  }
): Promise<void> {
  const safeUid = assertValidSafeId(uid, 'user UID');
  const rawScanId = `scn_${crypto.randomUUID().replace(/-/g, '')}`.slice(
    0,
    BLUEPRINT_LIMITS.SCAN_ID_MAX_LENGTH
  );
  const scanPath = `users/${safeUid}/scans/${rawScanId}`;

  const cleanSummary = sanitizeFormInput(
    entry.targetSummary,
    BLUEPRINT_LIMITS.TARGET_SUMMARY_MAX_LENGTH
  );
  if (!cleanSummary) return;

  const rawChannel = sanitizeFormInput(entry.channel, BLUEPRINT_LIMITS.CHANNEL_MAX_LENGTH)
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '');
  const channel = BLUEPRINT_LIMITS.CHANNEL_PATTERN.test(rawChannel) ? rawChannel : 'URL';

  const payload = {
    id: rawScanId,
    userId: safeUid,
    scanType: entry.scanType === 'message' ? 'message' : 'url',
    targetSummary: cleanSummary,
    channel,
    riskLevel:
      entry.riskLevel === 'high' || entry.riskLevel === 'medium' ? entry.riskLevel : 'low',
    score: clampInt(entry.score, BLUEPRINT_LIMITS.SCORE_MIN, BLUEPRINT_LIMITS.SCORE_MAX),
    findingsCount: clampInt(
      entry.findingsCount,
      BLUEPRINT_LIMITS.FINDINGS_MIN,
      BLUEPRINT_LIMITS.FINDINGS_MAX
    ),
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'users', safeUid, 'scans', rawScanId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, scanPath);
  }
}

export async function deleteUserScan(uid: string, scanId: string): Promise<void> {
  const safeUid = assertValidSafeId(uid, 'user UID');
  const trimmedScanId = scanId.trim();
  if (
    trimmedScanId.length < BLUEPRINT_LIMITS.SCAN_ID_MIN_LENGTH ||
    trimmedScanId.length > BLUEPRINT_LIMITS.SCAN_ID_MAX_LENGTH ||
    !BLUEPRINT_LIMITS.ID_PATTERN.test(trimmedScanId)
  ) {
    throw new Error('Invalid scan ID format.');
  }
  const scanPath = `users/${safeUid}/scans/${trimmedScanId}`;
  try {
    await deleteDoc(doc(db, 'users', safeUid, 'scans', trimmedScanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, scanPath);
  }
}

export function subscribeUserQuizProgress(
  uid: string,
  onProgress: (progress: QuizProgress | null) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const safeUid = assertValidSafeId(uid, 'user UID');
  const progressPath = `users/${safeUid}/quizProgress/current`;

  return onSnapshot(
    doc(db, 'users', safeUid, 'quizProgress', 'current'),
    (docSnap) => {
      if (!docSnap.exists()) {
        onProgress(null);
        return;
      }
      const d = docSnap.data();
      const rawAnswers =
        d.answers && typeof d.answers === 'object' && !Array.isArray(d.answers)
          ? (d.answers as Record<string, unknown>)
          : {};
      const cleanAnswers: Record<string, number> = {};
      for (const [k, v] of Object.entries(rawAnswers)) {
        if (
          BLUEPRINT_LIMITS.ID_PATTERN.test(k) &&
          typeof v === 'number' &&
          Number.isInteger(v) &&
          v >= 0 &&
          v <= 5
        ) {
          cleanAnswers[k] = v;
        }
      }
      onProgress({
        currentIndex:
          typeof d.currentIndex === 'number'
            ? clampInt(d.currentIndex, 0, BLUEPRINT_LIMITS.QUIZ_MAX_INDEX)
            : 0,
        answers: cleanAnswers,
        completed: Boolean(d.completed),
        bestScore:
          typeof d.bestScore === 'number'
            ? clampInt(d.bestScore, 0, BLUEPRINT_LIMITS.QUIZ_MAX_INDEX)
            : 0,
        totalAttempts:
          typeof d.totalAttempts === 'number'
            ? clampInt(d.totalAttempts, 0, BLUEPRINT_LIMITS.QUIZ_MAX_ATTEMPTS)
            : 0,
        lastUpdated: timestampToIso(d.updatedAt),
      });
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, progressPath);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export async function saveUserQuizProgress(
  uid: string,
  progress: QuizProgress
): Promise<void> {
  const safeUid = assertValidSafeId(uid, 'user UID');
  const progressPath = `users/${safeUid}/quizProgress/current`;

  const cleanAnswers: Record<string, number> = {};
  let count = 0;
  for (const [k, v] of Object.entries(progress.answers || {})) {
    if (count >= BLUEPRINT_LIMITS.QUIZ_MAX_ANSWERS) break;
    const cleanKey = sanitizeFormInput(k, 16);
    if (
      cleanKey &&
      BLUEPRINT_LIMITS.ID_PATTERN.test(cleanKey) &&
      typeof v === 'number' &&
      Number.isInteger(v) &&
      v >= 0 &&
      v <= 5
    ) {
      cleanAnswers[cleanKey] = v;
      count += 1;
    }
  }

  const payload = {
    userId: safeUid,
    currentIndex: clampInt(progress.currentIndex, 0, BLUEPRINT_LIMITS.QUIZ_MAX_INDEX),
    answers: cleanAnswers,
    completed: Boolean(progress.completed),
    bestScore: clampInt(progress.bestScore, 0, BLUEPRINT_LIMITS.QUIZ_MAX_INDEX),
    totalAttempts: clampInt(progress.totalAttempts, 0, BLUEPRINT_LIMITS.QUIZ_MAX_ATTEMPTS),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'users', safeUid, 'quizProgress', 'current'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, progressPath);
  }
}
