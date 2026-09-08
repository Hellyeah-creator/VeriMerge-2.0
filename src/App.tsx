import { useState, useCallback } from 'react';
import { ThemeProvider } from './context/ThemeContext';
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
import { LogIn, LayoutDashboard, UserCheck } from 'lucide-react';

function AppContent() {
  // Start on the VeriMerge branded login page requested by user
  const [viewMode, setViewMode] = useState<'login' | 'platform'>('login');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState<AuthTab>('login');
  const { user, signOut } = useAuth();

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

  // 1. LOGIN PAGE VIEW (Split screen adapted for VeriMerge)
  if (viewMode === 'login') {
    return (
      <div className="relative min-h-screen">
        <LoginPage 
          onSuccess={() => setViewMode('platform')}
          onContinueAsGuest={() => setViewMode('platform')}
          onBackToApp={() => setViewMode('platform')}
        />

        {/* Floating Quick Switcher: Access Platform Preview directly */}
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={() => setViewMode('platform')}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#121417]/90 hover:bg-[#121417] text-white text-xs font-semibold backdrop-blur-md shadow-lg border border-white/20 transition-all hover:scale-105 cursor-pointer"
            title="Preview Platform Dashboard"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-[#F4512A]" />
            <span>Preview Platform</span>
          </button>
        </div>
      </div>
    );
  }

  // 2. MAIN PLATFORM DASHBOARD VIEW
  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#0D0F12] text-[#121417] dark:text-[#F0F2F6] flex flex-col font-sans selection:bg-[#F4512A]/20 selection:text-[#F4512A] transition-colors duration-200">
      
      {/* Top Banner indicating active session */}
      {user && (
        <div className="bg-gradient-to-r from-[#141211] via-[#241714] to-[#381B14] border-b border-[#F4512A]/30 text-white text-xs py-2 px-4 flex items-center justify-between z-50">
          <div className="flex items-center gap-2">
            <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              Signed in as <strong>{user.full_name || user.email || user.phone || 'Operator'}</strong> ({user.role || 'Data Steward'})
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setViewMode('login')}
              className="text-xs font-semibold underline text-[#FF8566] hover:text-white cursor-pointer"
            >
              Switch to Login Page
            </button>
            <button
              onClick={() => signOut()}
              className="text-xs font-semibold bg-white/20 hover:bg-white/30 px-2 py-0.5 rounded-sm cursor-pointer"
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
      <div className="fixed bottom-5 right-5 z-50">
        <button
          onClick={() => setViewMode('login')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F4512A] hover:bg-[#E0421C] text-white text-xs font-bold shadow-xl border border-white/20 transition-all hover:scale-105 cursor-pointer"
          title="Return to VeriMerge Login Page"
        >
          <LogIn className="w-4 h-4" />
          <span>VeriMerge Login Page</span>
        </button>
      </div>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialTab={authTab}
        onAuthenticatedSuccess={() => {
          const dashboardElem = document.getElementById('dashboard-preview');
          if (dashboardElem) {
            dashboardElem.scrollIntoView({ behavior: 'smooth' });
          }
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
