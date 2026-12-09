import { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Menu, 
  X, 
  Sparkles, 
  Layers, 
  Sun, 
  Moon, 
  LogOut 
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { AuthTab } from './AuthModal';

interface NavbarProps {
  onOpenDemo: () => void;
  onOpenAuth: (tab?: AuthTab) => void;
  onOpenLoginPage?: () => void;
  onOpenDashboard?: () => void;
}

export default function Navbar({ onOpenDemo, onOpenAuth, onOpenLoginPage, onOpenDashboard }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toggleTheme, isDark } = useTheme();
  const { user, isAuthenticated, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF9F5]/90 dark:bg-[#0D0F12]/90 backdrop-blur-md border-b border-[#E8E5DC] dark:border-[#222730] shadow-xs py-3.5'
          : 'bg-[#FAF9F5]/60 dark:bg-[#0D0F12]/60 backdrop-blur-xs border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group no-vm-lift">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#F4512A] to-[#DC3E17] flex items-center justify-center text-white shadow-sm shadow-[#F4512A]/25 group-hover:scale-105 transition-transform">
              <Layers className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#FAF9F5] dark:border-[#0D0F12] flex items-center justify-center">
                <span className="w-1 h-1 bg-white rounded-full animate-ping" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-[#121417] dark:text-white flex items-center gap-1.5 font-sans">
                Veri<span className="text-[#F4512A]">Merge</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#737882] dark:text-[#8E95A2]">
                Data Reconciliation Platform
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1.5">
            <a
              href="#how-it-works"
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-[#464B53] dark:text-[#AEB4C2] hover:text-[#F4512A] dark:hover:text-[#F4512A] vm-hover-surface"
            >
              How It Works
            </a>
            <a
              href="#golden-record"
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-[#464B53] dark:text-[#AEB4C2] hover:text-[#F4512A] dark:hover:text-[#F4512A] vm-hover-surface"
            >
              Golden Record
            </a>
            <a
              href="#evidence-trust"
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-[#464B53] dark:text-[#AEB4C2] hover:text-[#F4512A] dark:hover:text-[#F4512A] vm-hover-surface"
            >
              Evidence & Trust
            </a>
            {onOpenDashboard ? (
              <button
                type="button"
                onClick={onOpenDashboard}
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-[#464B53] dark:text-[#AEB4C2] hover:text-[#F4512A] dark:hover:text-[#F4512A] vm-hover-surface cursor-pointer"
              >
                Dashboard
              </button>
            ) : (
              <a
                href="#dashboard-preview"
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-[#464B53] dark:text-[#AEB4C2] hover:text-[#F4512A] dark:hover:text-[#F4512A] vm-hover-surface"
              >
                Dashboard
              </a>
            )}
            <a
              href="#technology"
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-[#464B53] dark:text-[#AEB4C2] hover:text-[#F4512A] dark:hover:text-[#F4512A] vm-hover-surface"
            >
              Integrations
            </a>
            <a
              href="#interactive-demo"
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-[#F4512A] flex items-center gap-1 hover:text-[#DC3E17] vm-hover-surface"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F4512A]" />
              Live Demo
            </a>
          </nav>

          {/* Right Controls: Theme Toggle + Auth / Profile + CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Dark/Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              id="theme-mode-toggle"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-xl bg-white dark:bg-[#1A1E25] border border-[#E2DFD5] dark:border-[#2C3340] text-[#464B53] dark:text-[#D0D5E0] hover:text-[#F4512A] dark:hover:text-[#F4512A] hover:border-[#F4512A]/40 transition-all cursor-pointer shadow-2xs"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#555A64]" />
              )}
            </button>

            {/* Authentication Buttons / Profile */}
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2 pl-1">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#EFECE3] dark:bg-[#1C2028] border border-[#E2DFD5] dark:border-[#2B323E]">
                  <div className="w-6 h-6 rounded-full bg-[#F4512A] text-white flex items-center justify-center text-[10px] font-bold">
                    {user.email ? user.email.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-[#121417] dark:text-white max-w-[120px] truncate leading-tight">
                      {user.email || user.phone}
                    </span>
                    <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      Verified
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => signOut()}
                  title="Sign Out"
                  className="p-2 rounded-xl text-[#737882] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => onOpenLoginPage ? onOpenLoginPage() : onOpenAuth('login')}
                  id="navbar-signin-btn"
                  className="text-xs font-semibold px-3 py-2 rounded-xl text-[#32363D] dark:text-[#D4D8E2] hover:bg-[#EFECE3] dark:hover:bg-[#1F232B] transition-colors cursor-pointer"
                >
                  Sign In
                </button>

                <button
                  onClick={() => onOpenLoginPage ? onOpenLoginPage() : onOpenAuth('signup')}
                  id="navbar-signup-btn"
                  className="group relative inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F4512A] hover:bg-[#E0421C] text-white text-xs font-bold shadow-xs shadow-[#F4512A]/30 hover:shadow-sm transition-all active:scale-98 cursor-pointer"
                >
                  <span>Sign Up</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu & Theme Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              id="theme-mode-toggle-mobile"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-lg bg-white dark:bg-[#1A1E25] border border-[#E2DFD5] dark:border-[#2C3340] text-[#464B53] dark:text-[#D0D5E0]"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#555A64]" />
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#121417] dark:text-white hover:bg-[#EFECE3] dark:hover:bg-[#1A1E25] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-6 mt-3 border-t border-[#E8E5DC] dark:border-[#222730] flex flex-col gap-2">
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#121417] dark:text-[#E2E6EE] px-2 py-1.5 rounded-md hover:bg-[#F2EFE9] dark:hover:bg-[#1A1E25]"
            >
              How It Works
            </a>
            <a
              href="#golden-record"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#121417] dark:text-[#E2E6EE] px-2 py-1.5 rounded-md hover:bg-[#F2EFE9] dark:hover:bg-[#1A1E25]"
            >
              Golden Record
            </a>
            <a
              href="#evidence-trust"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#121417] dark:text-[#E2E6EE] px-2 py-1.5 rounded-md hover:bg-[#F2EFE9] dark:hover:bg-[#1A1E25]"
            >
              Evidence & Trust
            </a>
            <a
              href="#dashboard-preview"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#121417] dark:text-[#E2E6EE] px-2 py-1.5 rounded-md hover:bg-[#F2EFE9] dark:hover:bg-[#1A1E25]"
            >
              Dashboard
            </a>
            <a
              href="#interactive-demo"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#F4512A] px-2 py-1.5 rounded-md hover:bg-[#F2EFE9] dark:hover:bg-[#1A1E25]"
            >
              Live Demo & Upload
            </a>

            <div className="pt-2 border-t border-[#E8E5DC] dark:border-[#222730] flex flex-col gap-2">
              {isAuthenticated && user ? (
                <div className="p-3 rounded-xl bg-[#EFECE3] dark:bg-[#1C2028] flex items-center justify-between">
                  <span className="text-xs font-bold text-[#121417] dark:text-white truncate">
                    {user.email || user.phone}
                  </span>
                  <button
                    onClick={() => {
                      signOut();
                      setMobileMenuOpen(false);
                    }}
                    className="text-xs text-red-600 font-semibold"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (onOpenLoginPage) onOpenLoginPage();
                      else onOpenAuth('login');
                    }}
                    className="py-2.5 rounded-xl border border-[#DCD8CC] dark:border-[#2C3340] text-xs font-bold text-[#121417] dark:text-white"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (onOpenLoginPage) onOpenLoginPage();
                      else onOpenAuth('signup');
                    }}
                    className="py-2.5 rounded-xl bg-[#F4512A] text-white text-xs font-bold"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
