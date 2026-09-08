import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles, 
  Database, 
  CheckCircle2, 
  ShieldCheck, 
  Cpu, 
  GitMerge, 
  Play, 
  Pause, 
  RefreshCw,
  FileSpreadsheet
} from 'lucide-react';

interface HeroProps {
  onOpenDemo: () => void;
  onOpenAuth?: (tab?: 'login' | 'signup' | 'forgot_password' | 'phone_otp') => void;
}

export default function Hero({ onOpenDemo, onOpenAuth }: HeroProps) {
  // Animation step: 0: Raw Sources, 1: Field Matching, 2: Confidence Score, 3: Decision, 4: Golden Record
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 5);
    }, 2800);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stepLabels = [
    { num: "01", name: "Raw Sources", desc: "Ingesting messy multi-channel records" },
    { num: "02", name: "Field Matching", desc: "Fuzzy phonetic & token alignment" },
    { num: "03", name: "Confidence", desc: "Bayesian multi-attribute scoring" },
    { num: "04", name: "Threshold Decision", desc: "Policy-driven conflict resolution" },
    { num: "05", name: "Golden Record", desc: "Auditable master record sealed" },
  ];

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#FAF9F5] dark:bg-[#0D0F12] transition-colors">
      {/* Subtle ambient gradient mesh & grid */}
      <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-60 pointer-events-none" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[360px] bg-gradient-to-b from-[#F4512A]/12 via-[#FDA788]/10 to-transparent blur-3xl pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Value Prop & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Trust & Category Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-[#1A1E25] border border-[#E5E2D8] dark:border-[#2C3340] shadow-xs text-xs font-semibold text-[#32363D] dark:text-[#D4D8E2] mb-6"
            >
              <span className="flex h-2 w-2 rounded-full bg-[#F4512A] animate-pulse" />
              <span className="text-[#121417] dark:text-white font-semibold">Data Trust & Reconciliation Engine</span>
              <span className="text-[#969BA4]">•</span>
              <span className="text-[#F4512A] font-medium">SOC2 & HIPAA Compliant</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#121417] dark:text-white leading-[1.08] mb-6 font-sans"
            >
              Turn conflicting data into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4512A] via-[#E84620] to-[#DC3510]">
                one trusted record.
              </span>
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-[#4A505A] dark:text-[#AEB4C2] leading-relaxed max-w-xl mb-8 font-normal"
            >
              VeriMerge intelligently reconciles duplicate and conflicting records while preserving the evidence behind every decision.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={onOpenDemo}
                id="hero-try-btn"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#F4512A] hover:bg-[#E0421C] text-white font-semibold text-base shadow-sm shadow-[#F4512A]/35 hover:shadow-md hover:shadow-[#F4512A]/45 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>Try VeriMerge</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#how-it-works"
                id="hero-see-how-btn"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white dark:bg-[#1A1E25] hover:bg-[#F2EFE9] dark:hover:bg-[#232832] border border-[#DDD9CE] dark:border-[#2C3340] text-[#1E2228] dark:text-white font-semibold text-base shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2"
              >
                <span>See how it works</span>
              </a>

              {onOpenAuth && (
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="text-xs font-semibold text-[#555A64] dark:text-[#AEB4C2] hover:text-[#F4512A] dark:hover:text-[#F4512A] transition-colors flex items-center gap-1.5 cursor-pointer ml-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Sign In to Platform</span>
                </button>
              )}
            </motion.div>

            {/* Value Proof Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 pt-8 border-t border-[#E8E5DC] dark:border-[#222730] w-full grid grid-cols-3 gap-4"
            >
              <div>
                <div className="text-2xl font-bold text-[#121417] dark:text-white tracking-tight">99.4%</div>
                <div className="text-xs text-[#666B75] dark:text-[#8E95A2] mt-0.5 font-medium">Reconciliation Accuracy</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#F4512A] tracking-tight">&lt; 14ms</div>
                <div className="text-xs text-[#666B75] dark:text-[#8E95A2] mt-0.5 font-medium">Record Clustering Time</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#121417] dark:text-white tracking-tight">100%</div>
                <div className="text-xs text-[#666B75] dark:text-[#8E95A2] mt-0.5 font-medium">Auditable Lineage</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Animated Data Flow Visualization */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative rounded-2xl bg-white dark:bg-[#14171D] border border-[#E2DFD5] dark:border-[#262B34] shadow-xl p-5 sm:p-6 overflow-hidden glow-orange-subtle transition-colors"
            >
              {/* Header Bar of Animation Card */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#EFECE3] dark:border-[#242A34]">
                <div className="flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-xs font-mono font-medium text-[#7A808C] dark:text-[#8E95A2] pl-2 border-l border-[#E5E2D8] dark:border-[#2A313E]">
                    pipeline: reconcile.stream::live
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-1.5 rounded-md hover:bg-[#F2EFE9] dark:hover:bg-[#20252E] text-[#636873] dark:text-[#AEB4C2] hover:text-[#121417] dark:hover:text-white transition-colors cursor-pointer"
                    title={isPlaying ? "Pause animation" : "Resume animation"}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => setActiveStep(0)}
                    className="p-1.5 rounded-md hover:bg-[#F2EFE9] dark:hover:bg-[#20252E] text-[#636873] dark:text-[#AEB4C2] hover:text-[#121417] dark:hover:text-white transition-colors cursor-pointer"
                    title="Restart flow"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    Active Flow
                  </span>
                </div>
              </div>

              {/* Progress Flow Step Indicators */}
              <div className="grid grid-cols-5 gap-1.5 mb-6">
                {stepLabels.map((s, idx) => {
                  const isActive = activeStep === idx;
                  const isPast = activeStep > idx;
                  return (
                    <button
                      key={s.num}
                      onClick={() => setActiveStep(idx)}
                      className={`text-left p-2 rounded-lg transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#FFF3EF] dark:bg-[#2B1814] border border-[#F4512A]/40'
                          : isPast
                          ? 'bg-[#F7F6F2] dark:bg-[#1A1E26] border border-transparent'
                          : 'bg-white dark:bg-[#181C23] border border-[#EFECE3] dark:border-[#242A34] opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-[#F4512A]' : 'text-[#858B96] dark:text-[#6C7380]'}`}>
                          {s.num}
                        </span>
                        {isPast && <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400" />}
                      </div>
                      <div className={`text-[11px] font-bold truncate mt-0.5 ${isActive ? 'text-[#121417] dark:text-white' : 'text-[#555A63] dark:text-[#9DA4B0]'}`}>
                        {s.name}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Animated Visualization Stage */}
              <div className="relative min-h-[300px] sm:min-h-[320px] rounded-xl bg-[#FAF9F5] dark:bg-[#101318] border border-[#E9E6DC] dark:border-[#222732] p-4 flex flex-col justify-between overflow-hidden">
                {/* Background flow grid lines */}
                <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-40" />

                {/* Stage 1: Incoming Raw Messy Records */}
                <div className="relative z-10">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#737882] dark:text-[#8E95A2] mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5 text-[#F4512A]" />
                      Incoming Disparate Records
                    </span>
                    <span className="text-[10px] text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
                      3 Divergent Feeds
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {/* Source A */}
                    <motion.div
                      animate={{
                        borderColor: activeStep === 1 || activeStep === 0 ? '#F4512A' : '#E2DFD5',
                        scale: activeStep === 1 ? 1.02 : 1
                      }}
                      className="p-2.5 rounded-lg bg-white dark:bg-[#171A21] border border-[#E2DFD5] dark:border-[#2A313E] shadow-2xs text-left"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                          Source A (KYC)
                        </span>
                        <span className="text-[9px] text-[#858B96] dark:text-[#7A818E]">2026-03</span>
                      </div>
                      <div className="text-xs font-bold text-[#121417] dark:text-white">Rahul Sharma</div>
                      <div className="text-[11px] font-mono text-[#555A63] dark:text-[#AEB4C2] mt-0.5">98765 43210</div>
                      <div className="text-[11px] text-[#737882] dark:text-[#8E95A2]">City: Chennai</div>
                    </motion.div>

                    {/* Source B */}
                    <motion.div
                      animate={{
                        borderColor: activeStep === 1 || activeStep === 0 ? '#F4512A' : '#E2DFD5',
                        scale: activeStep === 1 ? 1.02 : 1
                      }}
                      className="p-2.5 rounded-lg bg-white dark:bg-[#171A21] border border-[#E2DFD5] dark:border-[#2A313E] shadow-2xs text-left"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                          Source B (CRM)
                        </span>
                        <span className="text-[9px] text-[#858B96] dark:text-[#7A818E]">2026-01</span>
                      </div>
                      <div className="text-xs font-bold text-[#121417] dark:text-white">Rahul S.</div>
                      <div className="text-[11px] font-mono text-[#555A63] dark:text-[#AEB4C2] mt-0.5">98765 43210</div>
                      <div className="text-[11px] text-[#737882] dark:text-[#8E95A2]">City: Chennai</div>
                    </motion.div>

                    {/* Source C */}
                    <motion.div
                      animate={{
                        borderColor: activeStep === 1 || activeStep === 0 ? '#F4512A' : '#E2DFD5',
                        scale: activeStep === 1 ? 1.02 : 1
                      }}
                      className="p-2.5 rounded-lg bg-white dark:bg-[#171A21] border border-[#E2DFD5] dark:border-[#2A313E] shadow-2xs text-left"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                          Source C (CBS)
                        </span>
                        <span className="text-[9px] text-[#858B96] dark:text-[#7A818E]">2025-11</span>
                      </div>
                      <div className="text-xs font-bold text-[#121417] dark:text-white">R. Sharma</div>
                      <div className="text-[11px] font-mono text-[#555A63] dark:text-[#AEB4C2] mt-0.5">98765 43210</div>
                      <div className="text-[11px] text-[#737882] dark:text-[#8E95A2]">City: Chennai</div>
                    </motion.div>
                  </div>
                </div>

                {/* Stage 2 & 3: Flow Conduit & Engine */}
                <div className="my-3 relative flex items-center justify-center">
                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#F4512A]/30 to-transparent relative">
                    {/* Animated moving pulses */}
                    <motion.div
                      animate={{ x: [-100, 100] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="absolute top-1/2 -translate-y-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-[#F4512A] to-transparent rounded-full"
                    />
                  </div>

                  {/* Central Node Badge */}
                  <div className="absolute px-3.5 py-1.5 rounded-full bg-white dark:bg-[#171A21] border border-[#F4512A] text-xs font-bold text-[#121417] dark:text-white shadow-sm flex items-center gap-2">
                    <Cpu className={`w-3.5 h-3.5 text-[#F4512A] ${activeStep >= 1 ? 'animate-spin' : ''}`} />
                    <span>
                      {activeStep === 0 && "Inbound Ingestion"}
                      {activeStep === 1 && "Fuzzy Matching (Token 0.94)"}
                      {activeStep === 2 && "Confidence Calculated: 96%"}
                      {activeStep === 3 && "Policy Threshold: Auto-Merge"}
                      {activeStep === 4 && "Golden Record Sealed"}
                    </span>
                  </div>
                </div>

                {/* Stage 4: Resulting Golden Record */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737882] dark:text-[#8E95A2] flex items-center gap-1.5">
                      <GitMerge className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      Reconciled Output
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono text-[#737882] dark:text-[#8E95A2]">Match Confidence:</span>
                      <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-emerald-500 text-white shadow-2xs">
                        96%
                      </span>
                    </div>
                  </div>

                  <motion.div
                    animate={{
                      scale: activeStep === 4 ? [1, 1.02, 1] : 1,
                      boxShadow: activeStep === 4 ? '0 10px 25px -5px rgba(244, 81, 42, 0.2)' : 'none'
                    }}
                    className="p-3.5 rounded-xl bg-gradient-to-r from-white via-white to-[#FFF8F5] dark:from-[#171A21] dark:via-[#171A21] dark:to-[#221815] border-2 border-[#F4512A] shadow-sm"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-[#F5E6E1] dark:border-[#2E2422]">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-xs font-extrabold text-[#121417] dark:text-white tracking-tight uppercase">
                          Golden Record
                        </span>
                        <span className="text-[10px] font-mono text-[#F4512A] bg-[#FFF0EB] dark:bg-[#2F1813] px-1.5 py-0.5 rounded font-bold">
                          ID: VM-REC-88410
                        </span>
                      </div>
                      <span className="text-[10px] text-emerald-700 dark:text-emerald-300 font-semibold bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                        Evidence Preserved
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-2.5 text-left">
                      <div>
                        <div className="text-[10px] text-[#737882] dark:text-[#8E95A2] font-medium">Reconciled Name</div>
                        <div className="text-xs font-bold text-[#121417] dark:text-white flex items-center gap-1">
                          Rahul Sharma
                          <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-[#737882] dark:text-[#8E95A2] font-medium">Canonical Phone</div>
                        <div className="text-xs font-mono font-bold text-[#121417] dark:text-white">+91 98765 43210</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-[#737882] dark:text-[#8E95A2] font-medium">City & Locality</div>
                        <div className="text-xs font-bold text-[#121417] dark:text-white">Chennai (Guindy)</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Bottom Footer Info */}
              <div className="mt-3 flex items-center justify-between text-[11px] text-[#737882] dark:text-[#8E95A2] px-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  Full field audit trail anchored to SHA-256 evidence hash
                </span>
                <span className="font-mono text-[10px] text-[#A0A5AE] dark:text-[#747B88]">
                  latency: 11.2ms
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
