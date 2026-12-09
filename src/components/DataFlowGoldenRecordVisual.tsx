import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, 
  GitMerge, 
  ShieldCheck, 
  CheckCircle2, 
  Layers, 
  Sparkles, 
  Lock, 
  Cpu, 
  FileCheck2,
  RefreshCw
} from 'lucide-react';

interface DataFlowVisualProps {
  compact?: boolean;
  theme?: 'dark' | 'light';
  showControls?: boolean;
}

interface DataSource {
  id: string;
  name: string;
  type: string;
  color: string;
  accentBg: string;
  borderColor: string;
  fields: { key: string; value: string; status?: 'match' | 'conflict' | 'partial' }[];
}

const SOURCES: DataSource[] = [
  {
    id: 'sfdc',
    name: 'Salesforce CRM',
    type: 'Customer Portal',
    color: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.1)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    fields: [
      { key: 'Legal Name', value: 'Acme Corp Ltd', status: 'conflict' },
      { key: 'Tax ID', value: '94-281002', status: 'match' },
      { key: 'Annual ARR', value: '$2,400,000', status: 'partial' },
    ]
  },
  {
    id: 'sap',
    name: 'SAP S/4HANA',
    type: 'Enterprise ERP',
    color: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.1)',
    borderColor: 'rgba(245, 158, 11, 0.25)',
    fields: [
      { key: 'Legal Name', value: 'Acme Corporation', status: 'match' },
      { key: 'Tax ID', value: 'US-94281002', status: 'match' },
      { key: 'Annual ARR', value: '$2,450,000', status: 'match' },
    ]
  },
  {
    id: 'snowflake',
    name: 'Snowflake DW',
    type: 'Data Warehouse',
    color: '#00F0FF',
    accentBg: 'rgba(0, 240, 255, 0.1)',
    borderColor: 'rgba(0, 240, 255, 0.25)',
    fields: [
      { key: 'Legal Name', value: 'Acme Global Inc', status: 'conflict' },
      { key: 'Primary Domain', value: 'acmeglobal.com', status: 'match' },
      { key: 'State / Reg', value: 'Delaware (DE)', status: 'match' },
    ]
  }
];

const GOLDEN_RECORD_FIELDS = [
  { label: 'Canonical Entity', value: 'Acme Corporation', source: 'SAP ERP (100% Confidence)' },
  { label: 'Validated Tax ID', value: 'US-94281002', source: 'IRS Match + SFDC' },
  { label: 'Consolidated ARR', value: '$2,450,000', source: 'Stripe + SAP Certified' },
  { label: 'Primary Domain', value: 'acmeglobal.com', source: 'Snowflake Verified' },
];

export default function DataFlowGoldenRecordVisual({ 
  compact = false, 
  theme = 'dark',
  showControls = true 
}: DataFlowVisualProps) {
  const isLight = theme === 'light';
  const [activeCycle, setActiveCycle] = useState<number>(0);
  const [isMerging, setIsMerging] = useState<boolean>(true);
  const [pulseKey, setPulseKey] = useState<number>(0);

  // Auto-cycle through data convergence pulses
  useEffect(() => {
    if (!isMerging) return;
    const timer = setInterval(() => {
      setActiveCycle((prev) => (prev + 1) % 3);
      setPulseKey((k) => k + 1);
    }, 3200);
    return () => clearInterval(timer);
  }, [isMerging]);

  return (
    <div className="w-full flex flex-col items-center select-none font-sans text-left">
      
      {/* Visual Subtitle & Stream Status */}
      <div className="w-full flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F4512A] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F4512A]" />
          </div>
          <span className={`text-xs font-mono font-bold uppercase tracking-wider ${isLight ? 'text-[#E03A12]' : 'text-[#FF7A59]'}`}>
            Continuous Evidence Pipeline Active
          </span>
        </div>

        {showControls && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPulseKey((k) => k + 1)}
              className={`text-[11px] font-mono flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                isLight 
                  ? 'text-stone-700 hover:text-stone-950 bg-stone-100 hover:bg-stone-200/80 border-stone-200' 
                  : 'text-white/60 hover:text-white bg-white/5 hover:bg-white/10 border-white/10'
              }`}
              title="Trigger Data Stream"
            >
              <RefreshCw className="w-3 h-3 text-[#F4512A]" />
              <span>Simulate Flow</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Flow Stage Canvas */}
      <div className={`w-full relative rounded-3xl border p-5 sm:p-6 shadow-2xl backdrop-blur-xl overflow-hidden transition-colors duration-300 ${
        isLight 
          ? 'bg-white/95 border-stone-200/90 shadow-stone-200/50' 
          : 'bg-[#12141A]/90 border-white/15'
      }`}>
        
        {/* Warm Ambient Glows Behind the Golden Record */}
        <div className="absolute top-1/2 right-12 -translate-y-1/2 w-72 h-72 bg-[#F4512A]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-10 w-48 h-48 bg-[#F59E0B]/12 rounded-full blur-3xl pointer-events-none" />

        {/* Ambient Circuit Grid Lines */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(244, 81, 42, 0.4) 1px, transparent 0)`,
            backgroundSize: '24px 24px'
          }}
        />

        {/* 3-Part Flow: Disparate Sources -> Flow Beams & Engine -> Master Golden Record */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          
          {/* ======================================================== */}
          {/* 1. LEFT: DISPARATE INBOUND DATA SOURCES (5 cols)         */}
          {/* ======================================================== */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex items-center justify-between mb-1 px-1">
              <span className={`text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                isLight ? 'text-stone-700' : 'text-white/60'
              }`}>
                <Database className="w-3.5 h-3.5 text-[#F4512A]" />
                Inbound Source Feeds
              </span>
              <span className="text-[10px] font-mono text-[#F4512A] bg-[#F4512A]/10 border border-[#F4512A]/30 px-2 py-0.5 rounded-full font-semibold">
                3 Disparate Silos
              </span>
            </div>

            {SOURCES.map((source, idx) => {
              const isSelected = activeCycle === idx;
              return (
                <motion.div
                  key={source.id}
                  animate={{
                    borderColor: isSelected 
                      ? '#F4512A' 
                      : isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255, 255, 255, 0.1)',
                    scale: isSelected ? 1.015 : 1,
                    backgroundColor: isSelected 
                      ? isLight ? 'rgba(244, 81, 42, 0.05)' : 'rgba(244, 81, 42, 0.08)' 
                      : isLight ? '#FAFAFA' : 'rgba(255, 255, 255, 0.03)'
                  }}
                  transition={{ duration: 0.3 }}
                  className={`rounded-2xl p-3.5 border transition-all text-left relative overflow-hidden ${
                    isLight ? 'shadow-xs' : ''
                  }`}
                >
                  {/* Left Color Indicator Strip */}
                  <div 
                    className="absolute left-0 top-0 bottom-0 w-1" 
                    style={{ backgroundColor: source.color }} 
                  />

                  {/* Header */}
                  <div className="flex items-center justify-between pl-1.5 mb-2">
                    <div className="flex items-center gap-2">
                      <span 
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: source.color }} 
                      />
                      <span className={`text-xs font-bold tracking-tight ${isLight ? 'text-stone-900' : 'text-white'}`}>
                        {source.name}
                      </span>
                    </div>
                    <span className={`text-[10px] font-mono ${isLight ? 'text-stone-500' : 'text-white/50'}`}>
                      {source.type}
                    </span>
                  </div>

                  {/* Attributes snippet */}
                  <div className="space-y-1 pl-1.5">
                    {source.fields.map((f) => (
                      <div 
                        key={f.key}
                        className={`flex items-center justify-between text-[11px] py-0.5 px-2 rounded-md font-mono ${
                          isLight ? 'bg-white border border-stone-200/60' : 'bg-white/5'
                        }`}
                      >
                        <span className={isLight ? 'text-stone-500' : 'text-white/50'}>{f.key}:</span>
                        <span className={
                          f.status === 'match' 
                            ? isLight ? 'text-emerald-700 font-semibold' : 'text-emerald-400 font-semibold'
                            : isLight ? 'text-amber-800 font-medium' : 'text-amber-300 font-medium'
                        }>
                          {f.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Stream indicator line */}
                  <div className={`mt-2 pl-1.5 flex items-center justify-between text-[9px] font-mono ${
                    isLight ? 'text-stone-500' : 'text-white/40'
                  }`}>
                    <span>feed_id: {source.id}_sync</span>
                    <span className="text-[#F4512A] font-semibold">Streaming →</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* ======================================================== */}
          {/* 2. CENTER: DATA CONDUIT & RECONCILIATION ENGINE (2 cols) */}
          {/* ======================================================== */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center my-3 lg:my-0 relative min-h-[150px] lg:min-h-[220px] w-full">
            
            {/* Animated SVG Conduit Beams */}
            <svg
              viewBox="0 0 200 160"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block overflow-visible"
            >
              <defs>
                <linearGradient id="beamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F4512A" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#F4512A" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#FF8566" stopOpacity="1" />
                </linearGradient>
              </defs>
              {/* Upper beam from SFDC into center */}
              <path d="M 0 28 Q 50 80, 100 80" fill="none" stroke="url(#beamGradient)" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
              {/* Middle beam from SAP through center to Golden Record */}
              <path d="M 0 80 L 200 80" fill="none" stroke="url(#beamGradient)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              {/* Lower beam from Snowflake into center */}
              <path d="M 0 132 Q 50 80, 100 80" fill="none" stroke="url(#beamGradient)" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
            </svg>

            {/* Reconciliation Core Orb — centered horizontally and vertically */}
            <div className="relative z-10 flex flex-col items-center justify-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#F4512A] via-[#FF663B] to-[#FF8C6B] p-0.5 shadow-lg shadow-[#F4512A]/30 flex items-center justify-center"
              >
                <div className={`w-full h-full rounded-[14px] flex items-center justify-center ${
                  isLight ? 'bg-white text-[#F4512A]' : 'bg-[#12141A] text-[#F4512A]'
                }`}>
                  <Cpu className="w-6 h-6 animate-pulse" />
                </div>
              </motion.div>

              {/* Data stream label — positioned below orb without offsetting orb center on desktop */}
              <div className="mt-2.5 text-center lg:absolute lg:top-full lg:left-1/2 lg:-translate-x-1/2 lg:mt-2.5">
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full whitespace-nowrap shadow-xs border ${
                  isLight 
                    ? 'text-stone-900 bg-[#F4512A]/15 border-[#F4512A]/30' 
                    : 'text-white bg-[#F4512A]/20 border-[#F4512A]/40'
                }`}>
                  Deterministic Logic
                </span>
                <span className={`block text-[9px] font-mono mt-1 whitespace-nowrap ${isLight ? 'text-stone-500' : 'text-white/50'}`}>
                  &lt; 12ms latency
                </span>
              </div>
            </div>

          </div>

          {/* ======================================================== */}
          {/* 3. RIGHT: CANONICAL GOLDEN RECORD (5 cols)               */}
          {/* ======================================================== */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between mb-1 px-1">
              <span className={`text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                isLight ? 'text-[#E03A12]' : 'text-[#FF7A59]'
              }`}>
                <GitMerge className="w-3.5 h-3.5 text-[#F4512A]" />
                Single Source of Truth
              </span>
              <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-2.5 h-2.5" />
                100% Evidence Proof
              </span>
            </div>

            {/* Master Golden Record Card */}
            <motion.div
              key={pulseKey}
              initial={{ scale: 0.98, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className={`rounded-2xl border-2 border-[#F4512A] p-4 sm:p-5 shadow-2xl relative overflow-hidden text-left ${
                isLight 
                  ? 'bg-gradient-to-br from-[#FFF8F5] via-[#FFF3EC] to-[#FFEDE4] text-stone-900 shadow-[#F4512A]/10' 
                  : 'bg-gradient-to-br from-[#1E1715] via-[#1A181C] to-[#14161C] text-white shadow-black/40'
              }`}
            >
              {/* Radiant Corner Crest */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#F4512A]/20 to-transparent rounded-bl-full pointer-events-none" />

              {/* Top Card Header */}
              <div className={`flex items-center justify-between pb-3 mb-3 border-b ${
                isLight ? 'border-[#F4512A]/15' : 'border-white/10'
              }`}>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#F4512A] text-white flex items-center justify-center shadow-md shadow-[#F4512A]/30">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className={`text-sm font-extrabold uppercase tracking-tight flex items-center gap-1.5 ${
                      isLight ? 'text-stone-950' : 'text-white'
                    }`}>
                      <span>Golden Record</span>
                      <span className={`text-[10px] font-mono font-normal ${isLight ? 'text-amber-800' : 'text-amber-400'}`}>#GR-89412</span>
                    </h4>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                      <Lock className="w-2.5 h-2.5" />
                      Sealed with Cryptographic Hash
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-mono font-extrabold text-[#F4512A] bg-[#F4512A]/15 border border-[#F4512A]/30 px-2 py-0.5 rounded-md">
                    99.8% Match
                  </span>
                </div>
              </div>

              {/* Synthesized Master Fields */}
              <div className="space-y-2">
                {GOLDEN_RECORD_FIELDS.map((item) => (
                  <div 
                    key={item.label}
                    className={`p-2 rounded-xl border transition-colors ${
                      isLight 
                        ? 'bg-white/90 border-[#F4512A]/15 hover:border-[#F4512A]/40' 
                        : 'bg-white/5 border-white/10 hover:border-[#F4512A]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-wider">
                      <span className={isLight ? 'text-stone-500' : 'text-white/50'}>{item.label}</span>
                      <span className={`text-[9px] font-mono lowercase ${isLight ? 'text-[#C9330D]' : 'text-[#FF7A59]'}`}>{item.source}</span>
                    </div>
                    <div className={`text-xs sm:text-[13px] font-extrabold mt-0.5 tracking-tight font-sans ${
                      isLight ? 'text-stone-900' : 'text-white'
                    }`}>
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Lineage & Cryptographic Merkle Hash Bar */}
              <div className={`mt-3 pt-2.5 border-t flex items-center justify-between text-[10px] font-mono ${
                isLight ? 'border-[#F4512A]/15 text-stone-600' : 'border-white/10 text-white/60'
              }`}>
                <span className={`flex items-center gap-1 ${isLight ? 'text-stone-700' : 'text-white/80'}`}>
                  <FileCheck2 className="w-3 h-3 text-[#F4512A]" />
                  hash: sha256:7f8a...9c42
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">Consensus Verified</span>
              </div>
            </motion.div>

          </div>

        </div>

      </div>

      {/* Trust & Provenance Footnote */}
      <div className={`w-full mt-3 px-2 flex flex-wrap items-center justify-between gap-2 text-[11px] ${
        isLight ? 'text-stone-600' : 'text-white/60'
      }`}>
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#F4512A]" />
          <span>Every Golden Record maintains unbroken audit provenance back to its raw feeds.</span>
        </span>
        <span className={`font-mono ${isLight ? 'text-stone-500' : 'text-white/40'}`}>Zero string concatenations · 100% Auditable</span>
      </div>

    </div>
  );
}
