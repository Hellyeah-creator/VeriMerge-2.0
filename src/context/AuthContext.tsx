import React, { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInAnonymously,
  signInWithPhoneNumber,
  RecaptchaVerifier,
  linkWithPopup,
  linkWithCredential,
  EmailAuthProvider,
  signOut as firebaseSignOut,
  type User as FirebaseUser,
  type ConfirmationResult,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  githubProvider,
  isFirebaseConfigured,
  getFirebaseDiagnosticMessage,
} from '../lib/firebase';

export interface UserProfile {
  id: string;
  email?: string;
  phone?: string;
  full_name?: string;
  role?: string;
  avatar_url?: string;
  providerId?: string;
  isAnonymous?: boolean;
  emailVerified?: boolean;
}

export interface AuthActionResult {
  success: boolean;
  message?: string;
  needsVerification?: boolean;
}

export interface AuthContextType {
  user: UserProfile | null;
  firebaseUser: FirebaseUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  getIdToken: () => Promise<string | null>;
  login: (email: string, pass: string) => Promise<AuthActionResult>;
  signup: (email: string, pass: string, fullName: string) => Promise<AuthActionResult>;
  resendVerificationEmail: () => Promise<AuthActionResult>;
  resetPassword: (email: string) => Promise<AuthActionResult>;
  requestOtp: (phone: string, recaptchaContainerId?: string) => Promise<AuthActionResult>;
  verifyOtp: (code: string) => Promise<AuthActionResult>;
  loginWithGoogle: () => Promise<AuthActionResult>;
  loginWithGithub: () => Promise<AuthActionResult>;
  continueAsGuest: () => Promise<AuthActionResult>;
  linkGuestWithGoogle: () => Promise<AuthActionResult>;
  linkGuestWithGithub: () => Promise<AuthActionResult>;
  linkGuestWithEmail: (email: string, pass: string, fullName?: string) => Promise<AuthActionResult>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function mapFirebaseError(err: any): string {
  const code = err?.code || '';
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Contact support.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please check your credentials.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment before trying again.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Sign-in was cancelled.';
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using a different sign-in method.';
    case 'auth/credential-already-in-use':
      return 'This account is already linked to another user.';
    case 'auth/invalid-phone-number':
      return 'Please enter a valid phone number including country code (e.g. +919876543210).';
    case 'auth/invalid-verification-code':
      return 'Invalid verification code. Please check the 6-digit OTP and try again.';
    case 'auth/code-expired':
      return 'The verification code has expired. Please request a new OTP.';
    case 'auth/missing-verification-code':
      return 'Please enter the 6-digit verification code.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection and try again.';
    case 'auth/operation-not-allowed':
      return 'This sign-in provider is not enabled or OAuth credentials are missing in Firebase Console.';
    case 'auth/unauthorized-domain':
      return `Domain "${typeof window !== 'undefined' ? window.location.hostname : 'this domain'}" is not authorized in Firebase Console → Authentication → Settings → Authorized domains.`;
    case 'auth/invalid-api-key':
      return 'Invalid Firebase API key. Verify VITE_FIREBASE_API_KEY in your environment configuration.';
    default:
      return err?.message || 'Authentication failed. Please try again.';
  }
}

function toUserProfile(fbUser: FirebaseUser): UserProfile {
  const primaryProvider = fbUser.isAnonymous
    ? 'anonymous'
    : fbUser.providerData[0]?.providerId || 'password';

  return {
    id: fbUser.uid,
    email: fbUser.email || undefined,
    phone: fbUser.phoneNumber || undefined,
    full_name:
      fbUser.displayName ||
      (fbUser.isAnonymous
        ? 'Guest Operator'
        : fbUser.email?.split('@')[0] || fbUser.phoneNumber || 'Verified Operator'),
    role: fbUser.isAnonymous ? 'Guest Data Steward' : 'Verified Data Steward',
    avatar_url: fbUser.photoURL || undefined,
    providerId: primaryProvider,
    isAnonymous: fbUser.isAnonymous,
    emailVerified: fbUser.emailVerified,
  };
}

async function syncUserProfileToFirestore(fbUser: FirebaseUser) {
  if (!db) return;
  try {
    const provider = fbUser.isAnonymous
      ? 'anonymous'
      : fbUser.providerData[0]?.providerId || 'password';
    await setDoc(
      doc(db, 'users', fbUser.uid),
      {
        uid: fbUser.uid,
        displayName: fbUser.displayName || (fbUser.isAnonymous ? 'Guest Operator' : null),
        email: fbUser.email || null,
        phoneNumber: fbUser.phoneNumber || null,
        photoURL: fbUser.photoURL || null,
        provider,
        isAnonymous: fbUser.isAnonymous,
        emailVerified: fbUser.emailVerified,
        status: 'active',
        createdAt: fbUser.metadata.creationTime || new Date().toISOString(),
        lastLoginAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn('[VeriMerge] Firestore profile sync notice:', err);
  }
}

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const confirmationResultRef = useRef<ConfirmationResult | null>(null);
  const recaptchaVerifierRef = useRef<RecaptchaVerifier | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setIsLoading(false);
      return;
    }

    // Handle redirect result (e.g. if popup was blocked on mobile or desktop)
    getRedirectResult(auth).catch((err) => {
      console.warn('[VeriMerge] OAuth redirect notice:', err);
    });

    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        setFirebaseUser(fbUser);
        setUser(toUserProfile(fbUser));
        syncUserProfileToFirestore(fbUser);
      } else {
        setFirebaseUser(null);
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => {
      unsubscribe();
      if (recaptchaVerifierRef.current) {
        try {
          recaptchaVerifierRef.current.clear();
        } catch {
          // ignore
        }
        recaptchaVerifierRef.current = null;
      }
    };
  }, []);

  const getIdToken = useCallback(async (): Promise<string | null> => {
    if (!auth?.currentUser) return null;
    try {
      return await auth.currentUser.getIdToken();
    } catch {
      return null;
    }
  }, []);

  // 1. Email/Password Login
  const login = useCallback(async (email: string, pass: string): Promise<AuthActionResult> => {
    if (!auth) return { success: false, message: getFirebaseDiagnosticMessage() };
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), pass);
      setFirebaseUser(cred.user);
      setUser(toUserProfile(cred.user));
      return {
        success: true,
        message: cred.user.emailVerified
          ? 'Signed in successfully!'
          : 'Signed in. Please verify your email address from your inbox.',
        needsVerification: !cred.user.emailVerified,
      };
    } catch (err: any) {
      return { success: false, message: mapFirebaseError(err) };
    }
  }, []);

  // 2. Email/Password Registration
  const signup = useCallback(async (email: string, pass: string, fullName: string): Promise<AuthActionResult> => {
    if (!auth) return { success: false, message: getFirebaseDiagnosticMessage() };
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), pass);
      if (fullName.trim()) {
        await updateProfile(cred.user, { displayName: fullName.trim() });
      }
      try {
        await sendEmailVerification(cred.user);
      } catch (verErr) {
        console.warn('[VeriMerge] Verification email notice:', verErr);
      }
      await syncUserProfileToFirestore(cred.user);
      setFirebaseUser(cred.user);
      setUser(toUserProfile(cred.user));
      return {
        success: true,
        message: 'Account created! A verification email has been sent to your inbox.',
        needsVerification: !cred.user.emailVerified,
      };
    } catch (err: any) {
      return { success: false, message: mapFirebaseError(err) };
    }
  }, []);

  // 2b. Resend Email Verification
  const resendVerificationEmail = useCallback(async (): Promise<AuthActionResult> => {
    if (!auth?.currentUser) return { success: false, message: 'No active user session.' };
    try {
      await sendEmailVerification(auth.currentUser);
      return { success: true, message: `Verification email sent to ${auth.currentUser.email}.` };
    } catch (err: any) {
      return { success: false, message: mapFirebaseError(err) };
    }
  }, []);

  // 3. Forgot Password / Reset Email
  const resetPassword = useCallback(async (email: string): Promise<AuthActionResult> => {
    if (!auth) return { success: false, message: getFirebaseDiagnosticMessage() };
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return {
        success: true,
        message: `Password reset email sent to ${email.trim()}. Check your inbox.`,
      };
    } catch (err: any) {
      return { success: false, message: mapFirebaseError(err) };
    }
  }, []);

  // 4. Phone OTP Request with reCAPTCHA
  const requestOtp = useCallback(
    async (phone: string, recaptchaContainerId = 'recaptcha-container'): Promise<AuthActionResult> => {
      if (!auth) return { success: false, message: getFirebaseDiagnosticMessage() };
      try {
        if (recaptchaVerifierRef.current) {
          try {
            recaptchaVerifierRef.current.clear();
          } catch {
            // ignore
          }
          recaptchaVerifierRef.current = null;
        }

        const containerEl = document.getElementById(recaptchaContainerId);
        if (!containerEl) {
          return { success: false, message: 'reCAPTCHA container not found. Please try again.' };
        }

        const verifier = new RecaptchaVerifier(auth, recaptchaContainerId, {
          size: 'invisible',
        });
        recaptchaVerifierRef.current = verifier;

        const confirmationResult = await signInWithPhoneNumber(auth, phone.trim(), verifier);
        confirmationResultRef.current = confirmationResult;
        return {
          success: true,
          message: `Verification SMS sent to ${phone.trim()}.`,
        };
      } catch (err: any) {
        if (recaptchaVerifierRef.current) {
          try {
            recaptchaVerifierRef.current.clear();
          } catch {
            // ignore
          }
          recaptchaVerifierRef.current = null;
        }
        return { success: false, message: mapFirebaseError(err) };
      }
    },
    []
  );

  // 5. Phone OTP Verify
  const verifyOtp = useCallback(async (code: string): Promise<AuthActionResult> => {
    if (!confirmationResultRef.current) {
      return { success: false, message: 'No pending OTP session. Please request a new code.' };
    }
    try {
      const cred = await confirmationResultRef.current.confirm(code.trim());
      setFirebaseUser(cred.user);
      setUser(toUserProfile(cred.user));
      confirmationResultRef.current = null;
      return { success: true, message: 'Phone number verified successfully!' };
    } catch (err: any) {
      return { success: false, message: mapFirebaseError(err) };
    }
  }, []);

  // 6. Google OAuth Sign-In
  const loginWithGoogle = useCallback(async (): Promise<AuthActionResult> => {
    if (!auth) return { success: false, message: getFirebaseDiagnosticMessage() };
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      setFirebaseUser(cred.user);
      setUser(toUserProfile(cred.user));
      return {
        success: true,
        message: `Signed in as ${cred.user.displayName || cred.user.email}`,
      };
    } catch (err: any) {
      if (err?.code === 'auth/popup-blocked') {
        await signInWithRedirect(auth, googleProvider);
        return { success: true, message: 'Redirecting to Google Sign-In...' };
      }
      return { success: false, message: mapFirebaseError(err) };
    }
  }, []);

  // 7. GitHub OAuth Sign-In
  const loginWithGithub = useCallback(async (): Promise<AuthActionResult> => {
    if (!auth) return { success: false, message: getFirebaseDiagnosticMessage() };
    try {
      const cred = await signInWithPopup(auth, githubProvider);
      setFirebaseUser(cred.user);
      setUser(toUserProfile(cred.user));
      return {
        success: true,
        message: `Signed in with GitHub as ${cred.user.displayName || cred.user.email || 'Operator'}`,
      };
    } catch (err: any) {
      if (err?.code === 'auth/popup-blocked') {
        await signInWithRedirect(auth, githubProvider);
        return { success: true, message: 'Redirecting to GitHub Sign-In...' };
      }
      return { success: false, message: mapFirebaseError(err) };
    }
  }, []);

  // 8. Anonymous Guest Sign-In
  const continueAsGuest = useCallback(async (): Promise<AuthActionResult> => {
    if (!auth) return { success: false, message: getFirebaseDiagnosticMessage() };
    try {
      const cred = await signInAnonymously(auth);
      setFirebaseUser(cred.user);
      setUser(toUserProfile(cred.user));
      return { success: true, message: 'Signed in as Guest Operator.' };
    } catch (err: any) {
      return { success: false, message: mapFirebaseError(err) };
    }
  }, []);

  // 9. Link Anonymous Guest Account to Permanent Provider
  const linkGuestWithGoogle = useCallback(async (): Promise<AuthActionResult> => {
    if (!auth?.currentUser) return { success: false, message: 'No active session to link.' };
    try {
      const cred = await linkWithPopup(auth.currentUser, googleProvider);
      await syncUserProfileToFirestore(cred.user);
      setFirebaseUser(cred.user);
      setUser(toUserProfile(cred.user));
      return { success: true, message: 'Guest account upgraded and linked to Google!' };
    } catch (err: any) {
      return { success: false, message: mapFirebaseError(err) };
    }
  }, []);

  const linkGuestWithGithub = useCallback(async (): Promise<AuthActionResult> => {
    if (!auth?.currentUser) return { success: false, message: 'No active session to link.' };
    try {
      const cred = await linkWithPopup(auth.currentUser, githubProvider);
      await syncUserProfileToFirestore(cred.user);
      setFirebaseUser(cred.user);
      setUser(toUserProfile(cred.user));
      return { success: true, message: 'Guest account upgraded and linked to GitHub!' };
    } catch (err: any) {
      return { success: false, message: mapFirebaseError(err) };
    }
  }, []);

  const linkGuestWithEmail = useCallback(
    async (email: string, pass: string, fullName?: string): Promise<AuthActionResult> => {
      if (!auth?.currentUser) return { success: false, message: 'No active session to link.' };
      try {
        const credential = EmailAuthProvider.credential(email.trim(), pass);
        const cred = await linkWithCredential(auth.currentUser, credential);
        if (fullName?.trim()) {
          await updateProfile(cred.user, { displayName: fullName.trim() });
        }
        try {
          await sendEmailVerification(cred.user);
        } catch {
          // ignore verification email notice
        }
        await syncUserProfileToFirestore(cred.user);
        setFirebaseUser(cred.user);
        setUser(toUserProfile(cred.user));
        return { success: true, message: 'Guest account linked to Email & Password!' };
      } catch (err: any) {
        return { success: false, message: mapFirebaseError(err) };
      }
    },
    []
  );

  // 10. Sign Out
  const signOut = useCallback(async () => {
    if (auth) {
      try {
        await firebaseSignOut(auth);
      } catch (e) {
        console.warn('[VeriMerge] Sign out notice:', e);
      }
    }
    confirmationResultRef.current = null;
    setFirebaseUser(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        firebaseUser,
        isAuthenticated: Boolean(user),
        isLoading,
        getIdToken,
        login,
        signup,
        resendVerificationEmail,
        resetPassword,
        requestOtp,
        verifyOtp,
        loginWithGoogle,
        loginWithGithub,
        continueAsGuest,
        linkGuestWithGoogle,
        linkGuestWithGithub,
        linkGuestWithEmail,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
