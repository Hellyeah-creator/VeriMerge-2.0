import { useState, useEffect, FormEvent } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  ArrowRight, 
  Lock, 
  KeyRound, 
  RotateCw, 
  AlertCircle, 
  CheckCircle2, 
  ChevronLeft, 
  Database, 
  Layers, 
  Building2, 
  Cpu,
  GitMerge,
  Sparkles,
  ShieldCheck,
  Sun,
  Moon,
  Eye,
  EyeOff
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import DataFlowGoldenRecordVisual from './DataFlowGoldenRecordVisual';

interface LoginPageProps {
  onSuccess?: () => void;
  onContinueAsGuest?: () => void;
  onBackToApp?: () => void;
}

type AuthMode = 'default' | 'email' | 'phone';

const COUNTRY_CODES = [
  { code: '+1', label: 'US/CA (+1)' },
  { code: '+91', label: 'IN (+91)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+61', label: 'AU (+61)' },
  { code: '+49', label: 'DE (+49)' },
  { code: '+33', label: 'FR (+33)' },
  { code: '+81', label: 'JP (+81)' },
  { code: '+65', label: 'SG (+65)' },
];

export default function LoginPage({ onSuccess, onContinueAsGuest, onBackToApp }: LoginPageProps) {
  const { theme, isDark, toggleTheme } = useTheme();
  const { 
    login, 
    signup, 
    resetPassword,
    requestOtp, 
    verifyOtp, 
    loginWithGoogle, 
    loginWithGithub,
    continueAsGuest,
    user 
  } = useAuth();

  const [mode, setMode] = useState<AuthMode>('default');
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  // 1. Handle Google OAuth Login
  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      const res = await loginWithGoogle();
      if (res.success) {
        setSuccessMessage(res.message || 'Signed in with Google!');
        setTimeout(() => onSuccess?.(), 400);
      } else {
        setErrorMessage(res.message || 'Google sign-in failed.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // 1b. Handle GitHub OAuth Login
  const handleGithubLogin = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      const res = await loginWithGithub();
      if (res.success) {
        setSuccessMessage(res.message || 'Signed in with GitHub!');
        setTimeout(() => onSuccess?.(), 400);
      } else {
        setErrorMessage(res.message || 'GitHub sign-in failed.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Handle Continue as Guest (Firebase Anonymous Auth)
  const handleGuestLogin = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      const res = await continueAsGuest();
      if (res.success) {
        setSuccessMessage(res.message || 'Welcome to VeriMerge as Guest!');
        setTimeout(() => {
          onContinueAsGuest?.();
          onSuccess?.();
        }, 400);
      } else {
        setErrorMessage(res.message || 'Guest sign-in failed.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Handle Email submission (Sign In or Sign Up)
  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      if (isSignUp) {
        const res = await signup(email, password, fullName || 'Data Steward');
        if (res.success) {
          setSuccessMessage(res.message || 'VeriMerge workspace account created successfully!');
          setTimeout(() => {
            onSuccess?.();
          }, 700);
        } else {
          setErrorMessage(res.message || 'Registration failed.');
        }
      } else {
        const res = await login(email, password);
        if (res.success) {
          setSuccessMessage(res.message || 'Signed in to VeriMerge successfully!');
          setTimeout(() => {
            onSuccess?.();
          }, 600);
        } else {
          setErrorMessage(res.message || 'Invalid email or password.');
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  // 3b. Handle Forgot Password
  const handleForgotPassword = async () => {
    if (!email.trim()) {
      setErrorMessage('Enter your email address above first to receive a password reset link.');
      return;
    }
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      const res = await resetPassword(email);
      if (res.success) {
        setSuccessMessage(res.message || `Password reset email sent to ${email}.`);
      } else {
        setErrorMessage(res.message || 'Could not send password reset email.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // 4. Handle Phone OTP Request & Verify
  const formatE164Phone = () => {
    const digits = phone.replace(/\D/g, '');
    return `${countryCode}${digits}`;
  };

  const handleSendOtp = async () => {
    const fullPhoneNumber = formatE164Phone();
    if (fullPhoneNumber.length < 8) {
      setErrorMessage('Please enter a valid mobile number.');
      return;
    }
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      const res = await requestOtp(fullPhoneNumber, 'recaptcha-container');
      if (res.success) {
        setOtpSent(true);
        setResendCooldown(60);
        setSuccessMessage(res.message || `Verification SMS sent to ${fullPhoneNumber}.`);
      } else {
        setErrorMessage(res.message || 'Failed to send OTP.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      await handleSendOtp();
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      const res = await verifyOtp(otpCode);
      if (res.success) {
        setSuccessMessage('Phone verified! Loading workspace dashboard...');
        setTimeout(() => {
          onSuccess?.();
        }, 500);
      } else {
        setErrorMessage(res.message || 'Invalid verification code.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen w-full flex flex-col lg:flex-row font-sans antialiased transition-colors duration-300 selection:bg-[#F4512A]/25 selection:text-[#F4512A] ${
      isDark ? 'bg-[#0C0E12] text-white' : 'bg-[#FAF9F5] text-[#121417]'
    }`}>
      
      {/* ========================================================= */}
      {/* LEFT COLUMN: AUTHENTICATION FORM & OPTIONS               */}
      {/* (Theme coordinated with right side)                      */}
      {/* ========================================================= */}
      <div className={`w-full lg:w-1/2 min-h-screen flex flex-col justify-between p-6 sm:p-10 lg:p-14 xl:p-18 transition-colors duration-300 z-10 relative border-r ${
        isDark ? 'bg-[#0E1117] border-white/10 text-white' : 'bg-[#FAF9F5] border-stone-200/80 text-[#121417]'
      }`}>
        
        {/* Top Header: Brand Logo & Controls */}
        <div className="flex items-center justify-between w-full">
          <button 
            type="button"
            onClick={onBackToApp} 
            className="flex items-center gap-3 group text-left cursor-pointer transition-transform hover:scale-[1.02]"
            title="Return to VeriMerge Platform"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#F4512A] to-[#DC3E17] flex items-center justify-center text-white shadow-sm shadow-[#F4512A]/25 group-hover:scale-105 transition-transform">
              <Layers className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                <span className="w-1 h-1 bg-white rounded-full animate-ping" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-bold tracking-tight flex items-center gap-1.5 font-sans ${
                isDark ? 'text-white' : 'text-[#121417]'
              }`}>
                Veri<span className="text-[#F4512A]">Merge</span>
              </span>
              <span className={`text-[10px] font-semibold uppercase tracking-widest ${
                isDark ? 'text-stone-400' : 'text-[#737882]'
              }`}>
                Data Reconciliation Platform
              </span>
            </div>
          </button>

          <div className="flex items-center gap-2">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className={`p-2 rounded-full border transition-all cursor-pointer flex items-center justify-center ${
                isDark 
                  ? 'bg-white/10 hover:bg-white/15 text-amber-400 border-white/10 hover:border-white/20' 
                  : 'bg-stone-200/70 hover:bg-stone-200 text-stone-700 border-stone-300/80'
              }`}
              title={isDark ? "Switch to Light theme" : "Switch to Dark theme"}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {onBackToApp && (
              <button
                onClick={onBackToApp}
                className={`text-xs font-semibold transition-colors flex items-center gap-1.5 px-3.5 py-1.5 rounded-full cursor-pointer border ${
                  isDark
                    ? 'bg-white/10 hover:bg-white/15 text-white/90 border-white/10'
                    : 'bg-stone-200/70 hover:bg-stone-200 text-stone-700 border-stone-300/60'
                }`}
              >
                <span>Explore Platform</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Center Container: Main Auth Box */}
        <div className="max-w-[420px] w-full mx-auto my-auto py-8">
          
          {/* User Squircle Avatar Badge */}
          <div className="flex justify-center mb-6">
            <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center shadow-xs transition-colors ${
              isDark
                ? 'bg-[#F4512A]/10 border-[#F4512A]/30 text-[#F4512A]'
                : 'bg-[#FFF1EE] border-[#F4512A]/20 text-[#F4512A]'
            }`}>
              <User className="w-7 h-7 stroke-[2.2]" />
            </div>
          </div>

          {/* Heading and Subtitle */}
          <div className="text-center mb-8">
            <h1 className={`text-3xl sm:text-[34px] font-extrabold tracking-tight mb-2 ${
              isDark ? 'text-white' : 'text-[#0F141C]'
            }`}>
              {mode === 'email' 
                ? (isSignUp ? 'Create your account' : 'Sign in with mail')
                : mode === 'phone'
                  ? 'Sign in with phone'
                  : 'Welcome back'
              }
            </h1>
            <p className={`text-sm sm:text-[15px] ${isDark ? 'text-stone-400' : 'text-[#6B7280]'}`}>
              {mode === 'email'
                ? 'Access your Golden Records and reconciliation pipelines'
                : mode === 'phone'
                  ? 'Enter your mobile number to receive a secure login code'
                  : 'Continue to your VeriMerge workspace'
              }
            </p>
          </div>

          {/* Error & Success Feedback Banners */}
          {errorMessage && (
            <div className={`mb-5 p-3.5 rounded-2xl border flex items-start gap-2.5 text-xs sm:text-sm animate-in fade-in ${
              isDark 
                ? 'bg-red-950/40 border-red-800/60 text-red-300' 
                : 'bg-red-50 border-red-200 text-red-700'
            }`}>
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className={`mb-5 p-3.5 rounded-2xl border flex items-start gap-2.5 text-xs sm:text-sm animate-in fade-in ${
              isDark
                ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}>
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
              <div>
                <span className="font-semibold block">{successMessage}</span>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* VIEW 1: DEFAULT SCREEN                                     */}
          {/* ========================================================= */}
          {mode === 'default' && (
            <div className="space-y-3.5">
              
              {/* 1. Continue with Google */}
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isLoading}
                id="login-btn-google"
                className={`w-full py-3.5 px-5 rounded-2xl font-bold text-sm sm:text-[15px] flex items-center justify-center gap-3 transition-all border shadow-xs hover:shadow-sm cursor-pointer disabled:opacity-50 ${
                  isDark
                    ? 'bg-[#151921] hover:bg-[#1C222E] border-white/10 hover:border-white/20 text-white'
                    : 'bg-white hover:bg-stone-50/90 border-stone-200 hover:border-stone-300 text-[#1F2937]'
                }`}
              >
                {isLoading ? (
                  <RotateCw className="w-5 h-5 animate-spin text-[#F4512A]" />
                ) : (
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                    />
                  </svg>
                )}
                <span>Continue with Google</span>
              </button>

              {/* 1b. Continue with GitHub */}
              <button
                type="button"
                onClick={handleGithubLogin}
                disabled={isLoading}
                id="login-btn-github"
                className={`w-full py-3.5 px-5 rounded-2xl font-bold text-sm sm:text-[15px] flex items-center justify-center gap-3 transition-all border shadow-xs hover:shadow-sm cursor-pointer disabled:opacity-50 ${
                  isDark
                    ? 'bg-[#151921] hover:bg-[#1C222E] border-white/10 hover:border-white/20 text-white'
                    : 'bg-white hover:bg-stone-50/90 border-stone-200 hover:border-stone-300 text-[#1F2937]'
                }`}
              >
                <svg className="w-5 h-5 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>Continue with GitHub</span>
              </button>

              {/* 2. Continue with mail */}
              <button
                type="button"
                onClick={() => {
                  setErrorMessage(null);
                  setSuccessMessage(null);
                  setMode('email');
                }}
                id="login-btn-mail"
                className={`w-full py-3.5 px-5 rounded-2xl font-semibold text-sm sm:text-[15px] flex items-center justify-center gap-3 transition-all border shadow-xs hover:shadow-sm cursor-pointer ${
                  isDark
                    ? 'bg-[#151921] hover:bg-[#1C222E] border-white/10 hover:border-white/20 text-white'
                    : 'bg-white hover:bg-stone-50/90 border-stone-200 hover:border-stone-300 text-[#1F2937]'
                }`}
              >
                <Mail className={`w-5 h-5 ${isDark ? 'text-stone-400' : 'text-gray-500'}`} />
                <span>Continue with mail</span>
              </button>

              {/* 3. Continue with phone number */}
              <button
                type="button"
                onClick={() => {
                  setErrorMessage(null);
                  setSuccessMessage(null);
                  setMode('phone');
                }}
                id="login-btn-phone"
                className={`w-full py-3.5 px-5 rounded-2xl font-semibold text-sm sm:text-[15px] flex items-center justify-center gap-3 transition-all border shadow-xs hover:shadow-sm cursor-pointer ${
                  isDark
                    ? 'bg-[#151921] hover:bg-[#1C222E] border-white/10 hover:border-white/20 text-white'
                    : 'bg-white hover:bg-stone-50/90 border-stone-200 hover:border-stone-300 text-[#1F2937]'
                }`}
              >
                <Phone className={`w-5 h-5 ${isDark ? 'text-stone-400' : 'text-gray-500'}`} />
                <span>Continue with phone number</span>
              </button>

              {/* 4. Continue as guest */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleGuestLogin}
                  id="login-btn-guest"
                  className={`w-full py-3 px-5 rounded-2xl border font-medium text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isDark
                      ? 'bg-[#11141A] hover:bg-[#171C24] border-white/10 text-stone-300 hover:text-white'
                      : 'bg-[#F4EFEA] hover:bg-[#EAE4DC] border-stone-200 text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  <Building2 className={`w-4 h-4 ${isDark ? 'text-stone-500' : 'text-gray-400'}`} />
                  <span>Continue as guest</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isDark ? 'text-stone-500' : 'text-gray-400'}`} />
                </button>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* VIEW 2: EMAIL LOGIN & REGISTRATION                       */}
          {/* ========================================================= */}
          {mode === 'email' && (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <button
                type="button"
                onClick={() => setMode('default')}
                className={`text-xs font-semibold flex items-center gap-1 mb-2 cursor-pointer transition-colors ${
                  isDark ? 'text-stone-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>All sign in options</span>
              </button>

              {isSignUp && (
                <div className="space-y-1.5">
                  <label className={`text-xs font-semibold ${isDark ? 'text-stone-300' : 'text-gray-700'}`}>Full Name</label>
                  <div className="relative">
                    <User className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${isDark ? 'text-stone-500' : 'text-gray-400'}`} />
                    <input
                      type="text"
                      required
                      placeholder="Elena Rostova"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-hidden focus:border-[#F4512A] focus:ring-2 focus:ring-[#F4512A]/20 transition-all ${
                        isDark 
                          ? 'bg-[#151921] border-white/15 text-white placeholder-stone-500' 
                          : 'bg-white border-stone-200 text-stone-900 placeholder-stone-400'
                      }`}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className={`text-xs font-semibold ${isDark ? 'text-stone-300' : 'text-gray-700'}`}>Work Email address</label>
                <div className="relative">
                  <Mail className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${isDark ? 'text-stone-500' : 'text-gray-400'}`} />
                  <input
                    type="email"
                    required
                    placeholder="steward@enterprise.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-hidden focus:border-[#F4512A] focus:ring-2 focus:ring-[#F4512A]/20 transition-all ${
                      isDark 
                        ? 'bg-[#151921] border-white/15 text-white placeholder-stone-500' 
                        : 'bg-white border-stone-200 text-stone-900 placeholder-stone-400'
                      }`}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className={`text-xs font-semibold ${isDark ? 'text-stone-300' : 'text-gray-700'}`}>Password</label>
                  {!isSignUp && (
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      disabled={isLoading}
                      className="text-xs text-[#F4512A] hover:underline font-semibold cursor-pointer disabled:opacity-50"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${isDark ? 'text-stone-500' : 'text-gray-400'}`} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full pl-10 pr-10 py-3 rounded-xl border text-sm focus:outline-hidden focus:border-[#F4512A] focus:ring-2 focus:ring-[#F4512A]/20 transition-all ${
                      isDark 
                        ? 'bg-[#151921] border-white/15 text-white placeholder-stone-500' 
                        : 'bg-white border-stone-200 text-stone-900 placeholder-stone-400'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded cursor-pointer ${
                      isDark ? 'text-stone-400 hover:text-white' : 'text-gray-400 hover:text-gray-700'
                    }`}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-xl bg-[#F4512A] hover:bg-[#E0421C] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50 mt-4"
              >
                {isLoading ? (
                  <RotateCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>{isSignUp ? 'Create Workspace Account' : 'Sign In to VeriMerge'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setErrorMessage(null);
                    setSuccessMessage(null);
                  }}
                  className={`text-xs transition-colors cursor-pointer ${
                    isDark ? 'text-stone-400 hover:text-[#F4512A]' : 'text-gray-600 hover:text-[#F4512A]'
                  }`}
                >
                  {isSignUp 
                    ? 'Already have an enterprise account? Sign in' 
                    : "Need a new workspace account? Sign up"
                  }
                </button>
              </div>
            </form>
          )}

          {/* ========================================================= */}
          {/* VIEW 3: PHONE NUMBER & OTP VERIFICATION                  */}
          {/* ========================================================= */}
          {mode === 'phone' && (
            <form onSubmit={handlePhoneSubmit} className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMode('default');
                  setOtpSent(false);
                }}
                className={`text-xs font-semibold flex items-center gap-1 mb-2 cursor-pointer transition-colors ${
                  isDark ? 'text-stone-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>All sign in options</span>
              </button>

              <div className="space-y-1.5">
                <label className={`text-xs font-semibold ${isDark ? 'text-stone-300' : 'text-gray-700'}`}>Mobile Phone Number</label>
                <div className="flex gap-2">
                  {/* Country Code Selector */}
                  <select
                    value={countryCode}
                    disabled={otpSent}
                    onChange={(e) => setCountryCode(e.target.value)}
                    aria-label="Country Code"
                    className={`w-28 px-2.5 py-3 rounded-xl border text-xs font-semibold focus:outline-hidden focus:border-[#F4512A] focus:ring-2 focus:ring-[#F4512A]/20 transition-all cursor-pointer ${
                      isDark 
                        ? 'bg-[#151921] border-white/15 text-white disabled:bg-white/5' 
                        : 'bg-white border-stone-200 text-stone-900 disabled:bg-gray-50'
                    }`}
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code} className={isDark ? 'bg-[#151921]' : 'bg-white'}>
                        {c.label}
                      </option>
                    ))}
                  </select>

                  <div className="relative flex-1">
                    <Phone className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${isDark ? 'text-stone-500' : 'text-gray-400'}`} />
                    <input
                      type="tel"
                      required
                      disabled={otpSent}
                      placeholder="(555) 234-8901"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-hidden focus:border-[#F4512A] focus:ring-2 focus:ring-[#F4512A]/20 transition-all font-mono ${
                        isDark 
                          ? 'bg-[#151921] border-white/15 text-white placeholder-stone-500 disabled:bg-white/5' 
                          : 'bg-white border-stone-200 text-stone-900 placeholder-stone-400 disabled:bg-gray-50'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {otpSent && (
                <div className="space-y-2 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <label className={`text-xs font-semibold ${isDark ? 'text-stone-300' : 'text-gray-700'}`}>Enter 6-Digit SMS Code</label>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpSent(false);
                        setOtpCode('');
                      }}
                      className="text-xs text-[#F4512A] hover:underline cursor-pointer"
                    >
                      Change Number
                    </button>
                  </div>
                  <div className="relative">
                    <KeyRound className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${isDark ? 'text-stone-500' : 'text-gray-400'}`} />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      placeholder="123456"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border text-base tracking-widest text-center font-mono focus:outline-hidden focus:border-[#F4512A] focus:ring-2 focus:ring-[#F4512A]/20 transition-all ${
                        isDark 
                          ? 'bg-[#151921] border-white/15 text-white' 
                          : 'bg-white border-stone-200 text-stone-900'
                      }`}
                    />
                  </div>

                  <div className="flex items-center justify-end">
                    <button
                      type="button"
                      disabled={resendCooldown > 0 || isLoading}
                      onClick={handleSendOtp}
                      className="text-xs font-semibold text-[#F4512A] hover:underline disabled:opacity-50 disabled:no-underline cursor-pointer"
                    >
                      {resendCooldown > 0 ? `Resend OTP in ${resendCooldown}s` : 'Resend Verification SMS'}
                    </button>
                  </div>
                </div>
              )}

              <div id="recaptcha-container" />

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-xl bg-[#F4512A] hover:bg-[#E0421C] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50 mt-4"
              >
                {isLoading ? (
                  <RotateCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>{otpSent ? 'Confirm Code & Open Dashboard' : 'Send Verification SMS'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Active Session info if already logged in */}
          {user && (
            <div className={`mt-6 p-3 rounded-xl border flex items-center justify-between text-xs ${
              isDark 
                ? 'bg-orange-950/40 border-orange-800/50 text-orange-200' 
                : 'bg-orange-50/70 border-orange-200/60 text-orange-950'
            }`}>
              <div className="truncate">
                <span className="font-semibold block truncate">
                  Logged in as: {user.email || user.phone || 'User'}
                </span>
                <span className={`text-[11px] ${isDark ? 'text-orange-300' : 'text-orange-800'}`}>Role: {user.role || 'Member'}</span>
              </div>
              <button
                onClick={onSuccess}
                className="px-2.5 py-1 rounded-lg bg-[#F4512A] text-white font-semibold hover:bg-[#E0421C] shrink-0 ml-2 cursor-pointer"
              >
                Go to Workspace
              </button>
            </div>
          )}

        </div>

        {/* Bottom Terms & Privacy Policy */}
        <div className={`text-center pt-8 border-t ${isDark ? 'border-white/10' : 'border-stone-200/80'}`}>
          <p className={`text-xs sm:text-[13px] ${isDark ? 'text-stone-500' : 'text-[#6B7280]'}`}>
            By signing in, you agree to our{' '}
            <a href="#terms" className="text-[#F4512A] hover:underline font-medium">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#privacy" className="text-[#F4512A] hover:underline font-medium">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>

      {/* ========================================================= */}
      {/* RIGHT COLUMN: BRAND HERO WITH DATA FLOW VISUAL           */}
      {/* (100% Theme coordinated with left side)                  */}
      {/* ========================================================= */}
      <div className={`w-full lg:w-1/2 min-h-screen relative overflow-hidden flex flex-col justify-between p-6 sm:p-10 lg:p-12 xl:p-14 selection:bg-[#F4512A]/30 transition-colors duration-300 border-l ${
        isDark 
          ? 'bg-gradient-to-br from-[#0C0E12] via-[#161413] to-[#2B140E] text-white border-white/5 selection:text-white' 
          : 'bg-gradient-to-br from-[#F5F2EA] via-[#F8F6F0] to-[#EFEAE0] text-stone-900 border-stone-200/80 selection:text-stone-900'
      }`}>
        
        {/* Subtle geometric background grid */}
        <div 
          className={`absolute inset-0 pointer-events-none ${isDark ? 'opacity-15' : 'opacity-25'}`}
          style={{
            backgroundImage: `linear-gradient(to right, rgba(244, 81, 42, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 81, 42, 0.15) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Ambient atmospheric brand orange radial glows */}
        <div className={`absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
          isDark ? 'bg-[#F4512A]/20' : 'bg-[#F4512A]/10'
        }`} />
        <div className={`absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none ${
          isDark ? 'bg-[#F59E0B]/15' : 'bg-[#F59E0B]/10'
        }`} />

        {/* Top Headline Section */}
        <div className="relative z-10 max-w-xl pt-2">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider mb-2.5 shadow-xs ${
            isDark 
              ? 'bg-[#F4512A]/10 border-[#F4512A]/30 text-[#FF7A59]' 
              : 'bg-[#F4512A]/10 border-[#F4512A]/30 text-[#E03A12]'
          }`}>
            <GitMerge className="w-3.5 h-3.5 text-[#F4512A]" />
            <span>Deterministic Master Index</span>
          </div>
          <h2 className={`text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight leading-[1.2] ${
            isDark ? 'text-white' : 'text-stone-950'
          }`}>
            Reconcile Conflicting Enterprise Data Into One Trusted <span className="text-[#F4512A]">Golden Record</span>
          </h2>
          <p className={`text-xs sm:text-sm leading-relaxed mt-2 ${
            isDark ? 'text-white/70' : 'text-stone-600'
          }`}>
            Watch disparate multi-system records continuously stream, align, and seal into auditable master truth with 100% deterministic evidence.
          </p>
        </div>

        {/* Center: Dynamic Data Flowing Into A Golden Record Visualization */}
        <div className="relative z-10 w-full my-auto py-4">
          <DataFlowGoldenRecordVisual theme={isDark ? 'dark' : 'light'} />
        </div>

        {/* Bottom Trust & Enterprise Metrics Bar */}
        <div className={`relative z-10 pt-4 border-t flex flex-wrap items-center justify-between gap-4 text-xs font-mono ${
          isDark ? 'border-white/10 text-white/60' : 'border-stone-300/80 text-stone-600'
        }`}>
          <div className={`flex items-center gap-2 font-bold ${isDark ? 'text-[#FF7A59]' : 'text-[#E03A12]'}`}>
            <ShieldCheck className="w-4 h-4 text-[#F4512A]" />
            <span>Zero-Loss Audit Provenance</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Latency: <strong className={isDark ? 'text-white font-semibold' : 'text-stone-950 font-semibold'}>&lt; 14ms</strong></span>
            <span>Consensus: <strong className={isDark ? 'text-emerald-400 font-semibold' : 'text-emerald-600 font-semibold'}>99.8% Match</strong></span>
            <span>Audit: <strong className={isDark ? 'text-white font-semibold' : 'text-stone-950 font-semibold'}>100% Traceable</strong></span>
          </div>
        </div>

      </div>

    </div>
  );
}
