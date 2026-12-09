import { useState, useCallback } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import GoldenRecordVisualizer from './components/GoldenRecordVisualizer';
import EvidenceTrustSection from './components/EvidenceTrustSection';
import DashboardPreview from './components/DashboardPreview';
import InteractiveReconciler from './components/InteractiveReconciler';
import UseCasesSection from './components/UseCasesSection';
import DifferentiatorSection from './components/DifferentiatorSection';
import DeveloperApiSection from './components/DeveloperApiSection';
import Footer from './components/Footer';
import AuthModal, { AuthTab } from './components/AuthModal';
import LoginPage from './components/LoginPage';
import { 
  LogIn, 
  LayoutDashboard, 
  UserCheck, 
  LogOut, 
  Sun, 
  Moon, 
  Layers, 
  ArrowRight,
  Globe,
  ShieldCheck,
  Activity
} from 'lucide-react';

function AppContent() {
  // Start on the VeriMerge branded login page requested by user
  const [viewMode, setViewMode] = useState<'login' | 'dashboard' | 'platform'>('login');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState<AuthTab>('login');
  const { user, signOut } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const handleOpenDemo = useCallback(() => {
    const demoElement = document.getElementById('interactive-demo');
    if (demoElement) {
      demoElement.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenAuth = useCallback((tab: AuthTab = 'login') => {
    setAuthTab(tab);
    setAuthModalOpen(true);
  }, []);

  // 1. LOGIN PAGE VIEW
  if (viewMode === 'login') {
    return (
      <div className="relative min-h-screen">
        <LoginPage 
          onSuccess={() => setViewMode('dashboard')}
          onContinueAsGuest={() => setViewMode('dashboard')}
          onBackToApp={() => setViewMode('platform')}
        />

        {/* Floating Quick Switcher: Access Platform Preview directly */}
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={() => setViewMode('platform')}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 dark:bg-[#121417]/90 hover:bg-[#FAF9F5] dark:hover:bg-[#121417] text-[#121417] dark:text-white text-xs font-semibold backdrop-blur-md shadow-lg border border-[#E2DFD5] dark:border-white/20 transition-all hover:scale-105 cursor-pointer"
            title="Preview Platform"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-[#F4512A]" />
            <span>Preview Platform</span>
          </button>
        </div>
      </div>
    );
  }

  // 2. AUTHENTICATED DEDICATED DASHBOARD VIEW
  if (viewMode === 'dashboard') {
    return (
      <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0D0F12] text-[#121417] dark:text-[#F0F2F6] flex flex-col font-sans transition-colors duration-200">
        
        {/* Top Enterprise Control Bar */}
        <header className="sticky top-0 z-50 bg-white dark:bg-[#16191F] text-[#121417] dark:text-white border-b border-[#E2DFD5] dark:border-[#2C313B] shadow-xs dark:shadow-md transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            
            {/* Logo & Operational Status */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setViewMode('platform')}
                className="flex items-center gap-2.5 text-left cursor-pointer group"
                title="View VeriMerge Platform Showcase"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F4512A] to-[#DC3E17] flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-base font-bold tracking-tight text-[#121417] dark:text-white flex items-center gap-1 leading-none">
                    Veri<span className="text-[#F4512A]">Merge</span>
                  </span>
                  <span className="text-[9px] font-semibold uppercase tracking-widest text-[#737882] dark:text-[#8E95A2]">
                    Operations Console
                  </span>
                </div>
              </button>

              <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                <span>Cluster Online (99.99% SLA)</span>
              </div>
            </div>

            {/* User Profile & Workspace Switchers */}
            <div className="flex items-center gap-3">
              {/* Authenticated User Badge */}
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#FAF9F5] dark:bg-[#20252E] border border-[#E2DFD5] dark:border-white/10">
                <div className="w-7 h-7 rounded-full bg-[#F4512A] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {user?.full_name ? user.full_name.charAt(0).toUpperCase() : (user?.email ? user.email.charAt(0).toUpperCase() : 'U')}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-[#121417] dark:text-white max-w-[140px] truncate leading-tight">
                    {user?.full_name || user?.email || user?.phone || 'Operator'}
                  </span>
                  <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">
                    {user?.role || 'Verified Data Steward'}
                  </span>
                </div>
              </div>

              {/* Theme Toggle Button */}
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#20252E] hover:bg-[#EFECE3] dark:hover:bg-[#282E39] border border-[#E2DFD5] dark:border-white/10 text-amber-500 dark:text-amber-400 hover:text-amber-600 dark:hover:text-amber-300 transition-colors cursor-pointer"
                title={isDark ? "Switch to Light theme" : "Switch to Dark theme"}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Explore Landing Page */}
              <button
                onClick={() => setViewMode('platform')}
                className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#20252E] hover:bg-[#EFECE3] dark:hover:bg-[#282E39] border border-[#E2DFD5] dark:border-white/10 text-xs font-semibold text-[#121417] dark:text-white/90 transition-colors cursor-pointer"
                title="Browse marketing website"
              >
                <Globe className="w-3.5 h-3.5 text-[#F4512A]" />
                <span>Explore Platform</span>
              </button>

              {/* Sign Out Button */}
              <button
                onClick={async () => {
                  await signOut();
                  setViewMode('login');
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/60 border border-red-200 dark:border-red-800/60 text-red-700 dark:text-red-300 text-xs font-semibold transition-colors cursor-pointer"
                title="Sign out of workspace"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>

          </div>
        </header>

        {/* Dashboard Main Workspace */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-12">
          
          {/* Operations Console Section */}
          <div className="space-y-4">
            <DashboardPreview />
          </div>

          {/* Interactive Live Reconciler Engine */}
          <div className="space-y-4 pt-4 border-t border-stone-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#121417] dark:text-white">
                  Interactive Reconciliation & Verification Engine
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  Upload CSV/JSON source records or load mock pipelines to compute confidence scores and generate deterministic Golden Records.
                </p>
              </div>
            </div>
            <InteractiveReconciler />
          </div>

          {/* Golden Record Visualizer */}
          <div className="space-y-4 pt-4 border-t border-stone-200 dark:border-white/10">
            <GoldenRecordVisualizer />
          </div>

        </main>

        {/* Persistent Floating Switchers */}
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
          <button
            onClick={() => setViewMode('platform')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/95 dark:bg-[#1A1D21] hover:bg-[#FAF9F5] dark:hover:bg-[#242930] text-[#121417] dark:text-white text-xs font-bold shadow-xl border border-[#E2DFD5] dark:border-white/20 transition-all hover:scale-105 cursor-pointer backdrop-blur-md"
            title="Explore Landing Page"
          >
            <Globe className="w-4 h-4 text-[#F4512A]" />
            <span>Platform Showcase</span>
          </button>
          <button
            onClick={() => setViewMode('login')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F4512A] hover:bg-[#E0421C] text-white text-xs font-bold shadow-xl border border-white/20 transition-all hover:scale-105 cursor-pointer"
            title="Return to Login Page"
          >
            <LogIn className="w-4 h-4" />
            <span>Switch Account</span>
          </button>
        </div>

        <Footer onOpenDemo={handleOpenDemo} />
      </div>
    );
  }

  // 3. MAIN PLATFORM DASHBOARD / SHOWCASE VIEW
  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0D0F12] text-[#121417] dark:text-[#F0F2F6] flex flex-col font-sans selection:bg-[#F4512A]/20 selection:text-[#F4512A] transition-colors duration-200">
      
      {/* Top Banner indicating active session */}
      {user && (
        <div className="bg-[#FFF3EF] dark:bg-gradient-to-r dark:from-[#141211] dark:via-[#241714] dark:to-[#381B14] border-b border-[#F4512A]/25 dark:border-[#F4512A]/30 text-[#121417] dark:text-white text-xs py-2 px-4 flex items-center justify-between z-50 transition-colors">
          <div className="flex items-center gap-2">
            <UserCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>
              Signed in as <strong>{user.full_name || user.email || user.phone || 'Operator'}</strong> ({user.role || 'Data Steward'})
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setViewMode('dashboard')}
              className="text-xs font-bold text-white bg-[#F4512A] hover:bg-[#E0421C] px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 shadow-xs"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Open Operations Dashboard</span>
            </button>
            <button
              onClick={() => setViewMode('login')}
              className="text-xs font-semibold underline text-[#D9401B] dark:text-[#FF8566] hover:text-[#121417] dark:hover:text-white cursor-pointer"
            >
              Switch Account
            </button>
            <button
              onClick={async () => {
                await signOut();
                setViewMode('login');
              }}
              className="text-xs font-semibold bg-[#121417]/10 dark:bg-white/20 hover:bg-[#121417]/20 dark:hover:bg-white/30 px-2 py-0.5 rounded-sm cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Sticky Navigation with Dark/Light Toggle */}
      <Navbar 
        onOpenDemo={handleOpenDemo} 
        onOpenAuth={handleOpenAuth}
        onOpenLoginPage={() => setViewMode('login')}
        onOpenDashboard={() => setViewMode('dashboard')}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section with Live Flow Visualizer */}
        <Hero 
          onOpenDemo={handleOpenDemo} 
          onOpenAuth={handleOpenAuth}
        />

        {/* 5-Step Interactive Process Flow */}
        <HowItWorks />

        {/* Standout Interactive Golden Record Reconciliation Showcase */}
        <GoldenRecordVisualizer />

        {/* Evidence & Provenance Trust Section (Zero Code, Certified Audit Proof) */}
        <EvidenceTrustSection />

        {/* Enterprise Operations Dashboard Preview */}
        <DashboardPreview />

        {/* Working File Upload & Client-Side Reconciliation Engine */}
        <InteractiveReconciler />

        {/* Real-World Industry Use Cases */}
        <UseCasesSection />

        {/* Major Differentiator: Merge Data. Keep the Evidence. */}
        <DifferentiatorSection />

        {/* Enterprise Integrations & Pipelines (Zero Code) */}
        <DeveloperApiSection />
      </main>

      {/* Enterprise Footer */}
      <Footer onOpenDemo={handleOpenDemo} />

      {/* Persistent Floating Switcher to easily view Login Webpage */}
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
        <button
          onClick={() => setViewMode('dashboard')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/95 dark:bg-[#121417]/90 hover:bg-[#FAF9F5] dark:hover:bg-[#121417] text-[#121417] dark:text-white text-xs font-bold shadow-xl border border-[#E2DFD5] dark:border-white/20 transition-all hover:scale-105 cursor-pointer backdrop-blur-md"
          title="Open Operations Dashboard"
        >
          <LayoutDashboard className="w-4 h-4 text-[#F4512A]" />
          <span>Operations Dashboard</span>
        </button>
        <button
          onClick={() => setViewMode('login')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F4512A] hover:bg-[#E0421C] text-white text-xs font-bold shadow-xl border border-white/20 transition-all hover:scale-105 cursor-pointer"
          title="Return to VeriMerge Login Page"
        >
          <LogIn className="w-4 h-4" />
          <span>VeriMerge Login</span>
        </button>
      </div>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialTab={authTab}
        onAuthenticatedSuccess={() => {
          setViewMode('dashboard');
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
