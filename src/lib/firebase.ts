import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  browserLocalPersistence,
  setPersistence,
  GoogleAuthProvider,
  GithubAuthProvider,
  type Auth,
} from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || '',
};

const REQUIRED_ENV_KEYS: Array<{ key: keyof typeof firebaseConfig; envName: string }> = [
  { key: 'apiKey', envName: 'VITE_FIREBASE_API_KEY' },
  { key: 'authDomain', envName: 'VITE_FIREBASE_AUTH_DOMAIN' },
  { key: 'projectId', envName: 'VITE_FIREBASE_PROJECT_ID' },
  { key: 'storageBucket', envName: 'VITE_FIREBASE_STORAGE_BUCKET' },
  { key: 'messagingSenderId', envName: 'VITE_FIREBASE_MESSAGING_SENDER_ID' },
  { key: 'appId', envName: 'VITE_FIREBASE_APP_ID' },
];

export const missingFirebaseEnvKeys: string[] = REQUIRED_ENV_KEYS.filter(
  ({ key }) => !firebaseConfig[key]
).map(({ envName }) => envName);

export const isFirebaseConfigured = missingFirebaseEnvKeys.length === 0;

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let firebaseInitError: string | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    setPersistence(auth, browserLocalPersistence).catch((err) => {
      console.warn('[VeriMerge] Could not set Firebase persistence:', err);
    });
    db = getFirestore(app);
  } catch (err: any) {
    firebaseInitError = err?.message || 'Unknown Firebase initialization error.';
    console.error('[VeriMerge] Firebase initialization failed:', err);
  }
} else {
  console.error(
    `[VeriMerge] Missing Firebase environment variables: ${missingFirebaseEnvKeys.join(', ')}`
  );
}

export function getFirebaseDiagnosticMessage(): string {
  if (!isFirebaseConfigured) {
    return `Missing Firebase configuration (${missingFirebaseEnvKeys.join(', ')}). Add VITE_FIREBASE_* variables to .env (local) or Vercel Environment Variables and redeploy.`;
  }
  if (firebaseInitError || !auth) {
    return `Firebase initialization failed: ${firebaseInitError || 'Auth instance unavailable.'}`;
  }
  return 'Firebase is configured and initialized.';
}

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const githubProvider = new GithubAuthProvider();
githubProvider.addScope('read:user');
githubProvider.addScope('user:email');

export { app, auth, db, firebaseInitError };
