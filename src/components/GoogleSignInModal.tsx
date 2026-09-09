import React, { useState } from 'react';
import { X, UserPlus, ArrowRight, ShieldCheck, Check, RotateCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface GoogleAccountOption {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
  initial: string;
  badge?: string;
}

const PRESET_ACCOUNTS: GoogleAccountOption[] = [
  {
    id: 'anubhav',
    name: 'Anubhav Kumar',
    email: 'anubhavkumar9805@gmail.com',
    avatarColor: 'bg-blue-600',
    initial: 'A',
    badge: 'Signed In',
  },
  {
    id: 'elena',
    name: 'Elena Rostova',
    email: 'steward@enterprise.verimerge.io',
    avatarColor: 'bg-emerald-600',
    initial: 'E',
    badge: 'Enterprise Lead',
  },
];

interface GoogleSignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function GoogleSignInModal({ isOpen, onClose, onSuccess }: GoogleSignInModalProps) {
  const { loginWithGoogle } = useAuth();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customEmail, setCustomEmail] = useState('');
  const [customName, setCustomName] = useState('');

  if (!isOpen) return null;

  const handleSelectAccount = async (account: GoogleAccountOption) => {
    setSelectedId(account.id);
    setIsSigningIn(true);
    try {
      await loginWithGoogle({
        email: account.email,
        full_name: account.name,
      });
      setTimeout(() => {
        setIsSigningIn(false);
        onClose();
        onSuccess();
      }, 700);
    } catch {
      setIsSigningIn(false);
    }
  };

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEmail) return;
    setIsSigningIn(true);
    const resolvedName = customName || customEmail.split('@')[0].replace('.', ' ').replace(/^\w/, c => c.toUpperCase());
    try {
      await loginWithGoogle({
        email: customEmail,
        full_name: resolvedName,
      });
      setTimeout(() => {
        setIsSigningIn(false);
        onClose();
        onSuccess();
      }, 700);
    } catch {
      setIsSigningIn(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-[440px] rounded-3xl bg-white dark:bg-[#181B20] border border-stone-200 dark:border-white/10 shadow-2xl p-6 sm:p-8 text-[#1f1f1f] dark:text-stone-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-100 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            {/* Google G Logo */}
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
            <span className="font-semibold text-sm tracking-tight text-stone-700 dark:text-stone-300">
              Sign in with Google
            </span>
          </div>

          <button
            onClick={onClose}
            disabled={isSigningIn}
            className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-white/10 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="pt-6">
          <h2 className="text-xl font-bold tracking-tight text-stone-900 dark:text-white">
            Choose an account
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            to continue to <strong className="text-[#F4512A] font-semibold">VeriMerge Operations Console</strong>
          </p>

          {/* Account Picker List */}
          {!showCustomInput ? (
            <div className="mt-5 space-y-2">
              {PRESET_ACCOUNTS.map((acc) => {
                const isSelected = selectedId === acc.id;
                return (
                  <button
                    key={acc.id}
                    type="button"
                    disabled={isSigningIn}
                    onClick={() => handleSelectAccount(acc)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'border-[#4285F4] bg-blue-50/50 dark:bg-blue-950/30'
                        : 'border-stone-200/80 dark:border-white/10 hover:border-[#4285F4]/50 hover:bg-stone-50 dark:hover:bg-white/5'
                    } disabled:opacity-60`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Avatar Circle */}
                      <div className={`w-10 h-10 rounded-full ${acc.avatarColor} text-white flex items-center justify-center font-bold text-sm shadow-xs shrink-0`}>
                        {acc.initial}
                      </div>

                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-stone-900 dark:text-white truncate">
                            {acc.name}
                          </span>
                          {acc.badge && (
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-stone-100 dark:bg-white/10 text-stone-600 dark:text-stone-300">
                              {acc.badge}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-stone-500 dark:text-stone-400 truncate">
                          {acc.email}
                        </span>
                      </div>
                    </div>

                    <div>
                      {isSelected && isSigningIn ? (
                        <RotateCw className="w-4 h-4 text-[#4285F4] animate-spin" />
                      ) : (
                        <ArrowRight className="w-4 h-4 text-stone-300 dark:text-stone-600 group-hover:text-[#4285F4]" />
                      )}
                    </div>
                  </button>
                );
              })}

              {/* Use Another Account Button */}
              <button
                type="button"
                disabled={isSigningIn}
                onClick={() => setShowCustomInput(true)}
                className="w-full flex items-center gap-3 p-3.5 rounded-2xl border border-dashed border-stone-200 dark:border-white/15 hover:border-stone-300 dark:hover:border-white/30 hover:bg-stone-50/80 dark:hover:bg-white/5 transition-all text-left cursor-pointer text-stone-700 dark:text-stone-300 text-sm font-medium"
              >
                <div className="w-10 h-10 rounded-full bg-stone-100 dark:bg-white/10 flex items-center justify-center text-stone-500 dark:text-stone-400 shrink-0">
                  <UserPlus className="w-4 h-4" />
                </div>
                <span>Use another Google account</span>
              </button>
            </div>
          ) : (
            /* Custom Google Email Form */
            <form onSubmit={handleCustomSubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                  Full Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Alex Morgan"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full mt-1 px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-white/15 bg-white dark:bg-[#121418] text-sm focus:outline-hidden focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/20"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                  Google Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@gmail.com"
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  className="w-full mt-1 px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-white/15 bg-white dark:bg-[#121418] text-sm focus:outline-hidden focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/20"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCustomInput(false)}
                  className="flex-1 py-2.5 rounded-xl border border-stone-200 dark:border-white/15 text-xs font-semibold hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Back to List
                </button>
                <button
                  type="submit"
                  disabled={isSigningIn || !customEmail}
                  className="flex-1 py-2.5 rounded-xl bg-[#4285F4] hover:bg-[#3367D6] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isSigningIn ? (
                    <RotateCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <>
                      <span>Continue</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Privacy & Permissions Disclosure */}
          <div className="mt-6 pt-4 border-t border-stone-100 dark:border-white/10 text-[11px] text-stone-400 dark:text-stone-500 leading-relaxed flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
            <span>
              To continue, Google will securely share your verified name, email address, and profile picture with VeriMerge to access your workspace.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
