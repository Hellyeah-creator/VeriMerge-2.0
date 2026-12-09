import { useState, FormEvent } from 'react';
import { 
  X, 
  Mail, 
  Lock, 
  User, 
  Phone, 
  ArrowRight, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles,
  KeyRound,
  RotateCw
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export type AuthTab = 'login' | 'signup' | 'forgot_password' | 'phone_otp';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: AuthTab;
  onAuthenticatedSuccess?: () => void;
}

export default function AuthModal({
  isOpen,
  onClose,
  initialTab = 'login',
  onAuthenticatedSuccess,
}: AuthModalProps) {
  const { login, signup, resetPassword, requestOtp, verifyOtp, user, signOut } = useAuth();
  
  const [activeTab, setActiveTab] = useState<AuthTab>(initialTab);

  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+1 (555) 019-2834');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [demoCodeNotice, setDemoCodeNotice] = useState<string | null>(null);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Switch tab and reset form states
  const handleTabChange = (tab: AuthTab) => {
    setActiveTab(tab);
    setErrorMessage(null);
    setSuccessMessage(null);
    setOtpSent(false);
    setDemoCodeNotice(null);
  };

  // Form submission handler
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setIsSubmitting(true);

    try {
      if (activeTab === 'login') {
        const res = await login(email, password);
        if (res.success) {
          setSuccessMessage('Successfully authenticated! Welcome back.');
          setTimeout(() => {
            onAuthenticatedSuccess?.();
            onClose();
          }, 1000);
        } else {
          setErrorMessage(res.message || 'Authentication failed.');
        }
      } else if (activeTab === 'signup') {
        const res = await signup(email, password, fullName);
        if (res.success) {
          setSuccessMessage('Account created successfully! Redirecting...');
          setTimeout(() => {
            onAuthenticatedSuccess?.();
            onClose();
          }, 1000);
        } else {
          setErrorMessage(res.message || 'Registration failed.');
        }
      } else if (activeTab === 'forgot_password') {
        const res = await resetPassword(email);
        if (res.success) {
          setSuccessMessage(res.message || 'Password reset link dispatched.');
        } else {
          setErrorMessage(res.message || 'Unable to process reset request.');
        }
      } else if (activeTab === 'phone_otp') {
        if (!otpSent) {
          const cleanPhone = phone.startsWith('+') ? phone.replace(/[^\d+]/g, '') : `+${phone.replace(/\D/g, '')}`;
          const res = await requestOtp(cleanPhone, 'modal-recaptcha-container');
          if (res.success) {
            setOtpSent(true);
            setSuccessMessage(res.message || 'Verification code sent.');
          } else {
            setErrorMessage(res.message || 'Unable to send OTP.');
          }
        } else {
          const res = await verifyOtp(otpCode);
          if (res.success) {
            setSuccessMessage('Phone verified successfully!');
            setTimeout(() => {
              onAuthenticatedSuccess?.();
              onClose();
            }, 1000);
          } else {
            setErrorMessage(res.message || 'Invalid verification code.');
          }
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Unexpected request failure.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm transition-opacity"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-lg rounded-3xl bg-[#FAF9F5] dark:bg-[#12151B] border border-[#E5E1D5] dark:border-[#272D3A] shadow-2xl overflow-hidden my-6 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Banner Accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#F4512A] via-[#DC3E17] to-amber-500" />

        {/* Header */}
        <div className="p-6 sm:p-7 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#F4512A] text-white flex items-center justify-center shadow-xs">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#121417] dark:text-white">
                  VeriMerge Platform Access
                </h3>
                <span className="text-[11px] font-mono text-[#737882] dark:text-[#8E95A2]">
                  Enterprise Authentication Gateway
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#737882] dark:text-[#AEB4C2] hover:text-[#121417] dark:hover:text-white hover:bg-[#EFEBE0] dark:hover:bg-[#1E232E] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Already authenticated prompt */}
          {user && (
            <div className="mt-4 p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
              <div className="text-xs">
                <span className="text-emerald-800 dark:text-emerald-300 font-semibold block">
                  Signed in as: {user.email || user.phone || 'Enterprise User'}
                </span>
                <span className="text-[10px] text-emerald-700 dark:text-emerald-400">
                  Role: {user.role || 'Data Steward'}
                </span>
              </div>
              <button
                onClick={signOut}
                className="text-xs px-3 py-1 rounded-lg bg-emerald-200 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 font-semibold hover:bg-emerald-300 cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="grid grid-cols-4 gap-1 p-1 mt-4 rounded-xl bg-[#EFECE3] dark:bg-[#1A1E26] text-xs font-semibold">
            <button
              type="button"
              onClick={() => handleTabChange('login')}
              className={`py-2 px-1 text-center rounded-lg transition-all cursor-pointer truncate ${
                activeTab === 'login'
                  ? 'bg-white dark:bg-[#101318] text-[#121417] dark:text-white shadow-2xs font-bold'
                  : 'text-[#636873] dark:text-[#AEB4C2] hover:text-[#121417] dark:hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('signup')}
              className={`py-2 px-1 text-center rounded-lg transition-all cursor-pointer truncate ${
                activeTab === 'signup'
                  ? 'bg-white dark:bg-[#101318] text-[#121417] dark:text-white shadow-2xs font-bold'
                  : 'text-[#636873] dark:text-[#AEB4C2] hover:text-[#121417] dark:hover:text-white'
              }`}
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('phone_otp')}
              className={`py-2 px-1 text-center rounded-lg transition-all cursor-pointer truncate ${
                activeTab === 'phone_otp'
                  ? 'bg-white dark:bg-[#101318] text-[#121417] dark:text-white shadow-2xs font-bold'
                  : 'text-[#636873] dark:text-[#AEB4C2] hover:text-[#121417] dark:hover:text-white'
              }`}
            >
              Phone OTP
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('forgot_password')}
              className={`py-2 px-1 text-center rounded-lg transition-all cursor-pointer truncate ${
                activeTab === 'forgot_password'
                  ? 'bg-white dark:bg-[#101318] text-[#121417] dark:text-white shadow-2xs font-bold'
                  : 'text-[#636873] dark:text-[#AEB4C2] hover:text-[#121417] dark:hover:text-white'
              }`}
            >
              Forgot
            </button>
          </div>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-7 pt-2 space-y-4">
          
          {/* Notifications */}
          {errorMessage && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800/80 flex items-start gap-2.5 text-xs text-red-700 dark:text-red-300 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/80 flex items-start gap-2.5 text-xs text-emerald-800 dark:text-emerald-300 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <span className="font-semibold block">{successMessage}</span>
                {demoCodeNotice && (
                  <span className="mt-1 font-mono text-[11px] block bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded w-fit">
                    {demoCodeNotice}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* TAB 1: SIGN IN */}
          {activeTab === 'login' && (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#121417] dark:text-[#E2E6EE] flex items-center justify-between">
                  <span>Work Email</span>
                  <span className="text-[10px] text-[#737882]">SSO or Supabase Auth</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#858B96] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="steward@enterprise.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#161A22] border border-[#E2DFD5] dark:border-[#2A313F] text-xs text-[#121417] dark:text-white focus:outline-hidden focus:border-[#F4512A] focus:ring-1 focus:ring-[#F4512A] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#121417] dark:text-[#E2E6EE]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => handleTabChange('forgot_password')}
                    className="text-[11px] text-[#F4512A] hover:underline cursor-pointer"
                  >
                    Forgot?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#858B96] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#161A22] border border-[#E2DFD5] dark:border-[#2A313F] text-xs text-[#121417] dark:text-white focus:outline-hidden focus:border-[#F4512A] focus:ring-1 focus:ring-[#F4512A] transition-all"
                  />
                </div>
              </div>
            </>
          )}

          {/* TAB 2: SIGN UP */}
          {activeTab === 'signup' && (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#121417] dark:text-[#E2E6EE]">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#858B96] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#161A22] border border-[#E2DFD5] dark:border-[#2A313F] text-xs text-[#121417] dark:text-white focus:outline-hidden focus:border-[#F4512A] focus:ring-1 focus:ring-[#F4512A] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#121417] dark:text-[#E2E6EE]">
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#858B96] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#161A22] border border-[#E2DFD5] dark:border-[#2A313F] text-xs text-[#121417] dark:text-white focus:outline-hidden focus:border-[#F4512A] focus:ring-1 focus:ring-[#F4512A] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#121417] dark:text-[#E2E6EE]">
                  Create Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#858B96] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={8}
                    placeholder="Min 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#161A22] border border-[#E2DFD5] dark:border-[#2A313F] text-xs text-[#121417] dark:text-white focus:outline-hidden focus:border-[#F4512A] focus:ring-1 focus:ring-[#F4512A] transition-all"
                  />
                </div>
              </div>
            </>
          )}

          {/* TAB 3: PHONE OTP */}
          {activeTab === 'phone_otp' && (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#121417] dark:text-[#E2E6EE] flex items-center justify-between">
                  <span>Mobile Phone</span>
                  <span className="text-[10px] text-[#737882]">SMS Verification</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#858B96] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    disabled={otpSent}
                    placeholder="+1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#161A22] border border-[#E2DFD5] dark:border-[#2A313F] text-xs text-[#121417] dark:text-white focus:outline-hidden focus:border-[#F4512A] focus:ring-1 focus:ring-[#F4512A] disabled:opacity-60 transition-all font-mono"
                  />
                </div>
              </div>

              {otpSent && (
                <div className="space-y-1.5 animate-in fade-in">
                  <label className="text-xs font-semibold text-[#121417] dark:text-[#E2E6EE] flex items-center justify-between">
                    <span>Enter 6-Digit Code</span>
                    <button
                      type="button"
                      onClick={() => setOtpSent(false)}
                      className="text-[10px] text-[#F4512A] hover:underline cursor-pointer"
                    >
                      Change Number
                    </button>
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-[#858B96] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      placeholder="123456"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#161A22] border border-[#E2DFD5] dark:border-[#2A313F] text-sm tracking-widest text-[#121417] dark:text-white focus:outline-hidden focus:border-[#F4512A] focus:ring-1 focus:ring-[#F4512A] transition-all font-mono text-center"
                    />
                  </div>
                </div>
              )}
              <div id="modal-recaptcha-container" />
            </>
          )}

          {/* TAB 4: FORGOT PASSWORD */}
          {activeTab === 'forgot_password' && (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#121417] dark:text-[#E2E6EE]">
                  Registered Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#858B96] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="steward@enterprise.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white dark:bg-[#161A22] border border-[#E2DFD5] dark:border-[#2A313F] text-xs text-[#121417] dark:text-white focus:outline-hidden focus:border-[#F4512A] focus:ring-1 focus:ring-[#F4512A] transition-all"
                  />
                </div>
                <p className="text-[11px] text-[#737882] dark:text-[#8E95A2] pt-1 leading-relaxed">
                  A password reset link will be dispatched to your email address.
                </p>
              </div>
            </>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-4 rounded-xl bg-[#F4512A] hover:bg-[#E0421C] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm shadow-[#F4512A]/30 hover:shadow-md transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer mt-2"
          >
            {isSubmitting ? (
              <>
                <RotateCw className="w-4 h-4 animate-spin" />
                <span>Processing...</span>
              </>
            ) : activeTab === 'login' ? (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : activeTab === 'signup' ? (
              <>
                <span>Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : activeTab === 'phone_otp' ? (
              <>
                <span>{otpSent ? 'Confirm Code' : 'Send Phone OTP'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>Send Recovery Instructions</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <div className="pt-2 flex items-center justify-between text-[11px] text-[#737882] dark:text-[#8E95A2] border-t border-[#EAE6DC] dark:border-[#222834]">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#F4512A]" />
              Direct Authentication
            </span>
            <span>VeriMerge Data Platform</span>
          </div>
        </form>
      </div>
    </div>
  );
}
