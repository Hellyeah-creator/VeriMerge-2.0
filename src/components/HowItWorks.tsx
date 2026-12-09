import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Database, 
  Binary, 
  Gauge, 
  SlidersHorizontal, 
  ShieldCheck, 
  ChevronRight, 
  ArrowRight,
  Fingerprint,
  CheckCircle2,
  Lock,
  GitBranch,
  Cpu,
  ArrowDownRight,
  Sparkles
} from 'lucide-react';

export default function HowItWorks() {
  const [activeHoverStep, setActiveHoverStep] = useState<number | null>(null);
  const [selectedStep, setSelectedStep] = useState<number>(0);

  const steps = [
    {
      stepNumber: "01",
      title: "Raw Sources",
      shortDesc: "Ingest structured & unstructured data from disparate silos.",
      icon: Database,
      tag: "Source Ingestion",
      details: {
        methodology: "Streaming & Batch Multi-Tenant Connectors",
        input: "CRM, ERP databases, flat CSVs, REST APIs, Kafka streams",
        output: "Normalized, typed attribute envelopes with immutable timestamps",
        keyFeature: "Preserves raw payload integrity without destructive transformations."
      }
    },
    {
      stepNumber: "02",
      title: "Field-Level Matching",
      shortDesc: "Phonetic, fuzzy token, and semantic attribute comparisons.",
      icon: Binary,
      tag: "Deep Comparison",
      details: {
        methodology: "Levenshtein + Double Metaphone + Token Jaccard Distance",
        input: "Unstandardized strings ('Rahul S.', 'R. Sharma', 'Rahul Sharma')",
        output: "Attribute-by-attribute pairwise similarity matrices",
        keyFeature: "Detects nicknaming, transposed digits, and localized address syntax."
      }
    },
    {
      stepNumber: "03",
      title: "Confidence Score",
      shortDesc: "Multi-attribute Bayesian weighting yields calibrated probability.",
      icon: Gauge,
      tag: "Statistical Scoring",
      details: {
        methodology: "Weighted Attribute Probability Distribution",
        input: "Phone (weight 0.40), Name (0.35), City (0.15), Address (0.10)",
        output: "Calibrated match confidence (e.g., 96% Match Probability)",
        keyFeature: "Eliminates false-positive merges with dynamic confidence bounds."
      }
    },
    {
      stepNumber: "04",
      title: "Threshold Decision",
      shortDesc: "Deterministic policy rules govern automated vs review actions.",
      icon: SlidersHorizontal,
      tag: "Governance Gate",
      details: {
        methodology: "Configurable Enterprise SLA Threshold Engine",
        input: "Score >= 95% -> Auto Merge; 80%-94% -> Staged; <80% -> Keep Distinct",
        output: "Action routing: Automated Resolution vs Data Steward Review Queue",
        keyFeature: "Guarantees zero uncontrolled automated merges for sensitive records."
      }
    },
    {
      stepNumber: "05",
      title: "Golden Record",
      shortDesc: "Unified master entity sealed with cryptographic provenance.",
      icon: ShieldCheck,
      tag: "Master Entity",
      details: {
        methodology: "Deterministic Field Fusion & SHA-256 Lineage Sealing",
        input: "Winning attributes synthesized from verified authoritative feeds",
        output: "Canonical Master Record with bidirectional lineage pointers",
        keyFeature: "Every field links back to its source timestamp, reliability, and reason."
      }
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white dark:bg-[#0D0F12] border-y border-[#EAE7DF] dark:border-[#222730] relative overflow-hidden transition-colors">
      {/* Background accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#F4512A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF3EF] dark:bg-[#2B1814] text-[#F4512A] text-xs font-bold uppercase tracking-wider mb-3">
            <GitBranch className="w-3.5 h-3.5" />
            <span>Architecture & Flow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#121417] dark:text-white tracking-tight mb-4">
            How VeriMerge turns chaos into clarity
          </h2>
          <p className="text-lg text-[#555A64] dark:text-[#9DA4B0]">
            An intelligent, five-stage reconciliation pipeline that compares fields, computes statistical confidence, and outputs verifiable master entities.
          </p>
        </div>

        {/* 5-Step Interactive Horizontal Flow */}
        <div className="relative mb-12">
          {/* Connecting Line behind the steps */}
          <div className="hidden lg:block absolute top-1/2 -translate-y-6 left-12 right-12 h-1 bg-[#E8E4D8] dark:bg-[#252B35] z-0">
            {/* Animated glowing progress along connector */}
            <motion.div
              animate={{
                left: activeHoverStep !== null ? `${activeHoverStep * 20}%` : '0%',
                width: activeHoverStep !== null ? '20%' : '100%'
              }}
              transition={{ duration: 0.3 }}
              className="h-full bg-gradient-to-r from-[#F4512A] via-[#E84620] to-[#DC3510]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isHovered = activeHoverStep === idx;
              const isSelected = selectedStep === idx;
              const isConnectedNext = activeHoverStep !== null && (activeHoverStep === idx || activeHoverStep + 1 === idx);

              return (
                <div
                  key={step.stepNumber}
                  onMouseEnter={() => setActiveHoverStep(idx)}
                  onMouseLeave={() => setActiveHoverStep(null)}
                  onClick={() => setSelectedStep(idx)}
                  className={`group relative p-5 rounded-2xl vm-hover-card cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#FFF8F5] dark:bg-[#201815] border-2 border-[#F4512A] shadow-md -translate-y-1'
                      : isHovered
                      ? 'bg-white dark:bg-[#1E232C] border-2 border-[#F4512A]/60'
                      : 'bg-[#FAF9F5] dark:bg-[#15181E] border border-[#E8E5DC] dark:border-[#262C38] hover:bg-white dark:hover:bg-[#1E232C] hover:border-[#D0CCC2] dark:hover:border-[#384152]'
                  }`}
                >
                  {/* Top Badge: Number and Status */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-xs font-mono font-extrabold px-2 py-0.5 rounded-md ${
                        isSelected || isHovered
                          ? 'bg-[#F4512A] text-white'
                          : 'bg-[#EAE6DC] dark:bg-[#252B35] text-[#464B53] dark:text-[#AEB4C2]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8A909C]">
                      {step.tag}
                    </span>
                  </div>

                  {/* Icon Circle */}
                  <div className="mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                        isSelected || isHovered
                          ? 'bg-[#F4512A] text-white shadow-sm shadow-[#F4512A]/30 scale-105'
                          : 'bg-white dark:bg-[#1F242D] text-[#121417] dark:text-white border border-[#E2DFD5] dark:border-[#2B313E]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title and Short Description */}
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-[#121417] dark:text-white mb-1 group-hover:text-[#F4512A] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#555A64] dark:text-[#9DA4B0] leading-relaxed">
                      {step.shortDesc}
                    </p>
                  </div>

                  {/* Micro link indicating details */}
                  <div className="mt-4 pt-3 border-t border-[#EAE6DC] dark:border-[#252B35] flex items-center justify-between text-[11px] font-semibold text-[#F4512A]">
                    <span>Inspect Step</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>

                  {/* Connection highlight beam to next step on desktop */}
                  {idx < 4 && isConnectedNext && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20">
                      <span className="flex h-3 w-3 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F4512A] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#F4512A]"></span>
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Step Deep Dive Inspector Panel */}
        <motion.div
          key={selectedStep}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl bg-white dark:bg-[#14171D] text-[#121417] dark:text-white p-6 sm:p-8 border border-[#E2DFD5] dark:border-[#262C38] shadow-lg dark:shadow-xl transition-colors"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 text-left">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#F4512A] uppercase tracking-wider mb-2">
                <span>Phase {steps[selectedStep].stepNumber} Deep Dive</span>
                <span>•</span>
                <span>{steps[selectedStep].tag}</span>
              </div>
              <h3 className="text-2xl font-bold text-[#121417] dark:text-white tracking-tight mb-3">
                {steps[selectedStep].title}
              </h3>
              <p className="text-sm text-[#555A64] dark:text-[#A7ACB8] leading-relaxed mb-6">
                {steps[selectedStep].shortDesc} {steps[selectedStep].details.keyFeature}
              </p>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedStep((prev) => (prev + 1) % 5)}
                  className="px-4 py-2 rounded-xl bg-[#F4512A] hover:bg-[#E0421C] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Next Pipeline Phase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs text-[#666B75] dark:text-[#8A909C]">
                  Step {selectedStep + 1} of 5
                </span>
              </div>
            </div>

            {/* Technical Specifications Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {/* Card 1: Engine Methodology */}
              <div className="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#23272E] border border-[#F4512A]/25 dark:border-white/10 hover:border-[#F4512A]/50 dark:hover:border-[#F4512A]/30 transition-colors flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-[11px] font-mono text-[#F4512A] uppercase font-bold flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>Engine Methodology</span>
                  </div>
                  <span className="text-[9px] font-mono text-[#666B75] dark:text-white/40 bg-[#EFECE3] dark:bg-white/5 px-2 py-0.5 rounded-sm">
                    Core Logic
                  </span>
                </div>
                <div className="text-xs text-[#121417] dark:text-white font-medium leading-relaxed">
                  {steps[selectedStep].details.methodology}
                </div>
              </div>

              {/* Card 2: Integrity Guarantee */}
              <div className="p-4 rounded-xl bg-emerald-50/50 dark:bg-[#23272E] border border-emerald-200 dark:border-white/10 hover:border-emerald-300 dark:hover:border-emerald-500/30 transition-colors flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 uppercase font-bold flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Integrity Guarantee</span>
                  </div>
                  <span className="text-[9px] font-mono text-emerald-700 dark:text-emerald-400/80 bg-emerald-100/80 dark:bg-emerald-500/10 px-2 py-0.5 rounded-sm border border-emerald-200 dark:border-emerald-500/20">
                    SLA Sealed
                  </span>
                </div>
                <div className="text-xs text-[#121417] dark:text-white font-medium flex items-center gap-1.5 leading-relaxed">
                  <span>Immutable Audit Timestamp &amp; Lineage Lock</span>
                </div>
              </div>

              {/* Card 3: Stage Ingest Payload (Inbound Data) */}
              <div className="p-4 rounded-xl bg-[#FFF8F5] dark:bg-[#23272E] border border-[#F4512A]/25 dark:border-[#F4512A]/30 hover:border-[#F4512A]/50 dark:hover:border-[#F4512A]/60 transition-colors flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-[11px] font-mono text-[#D9401B] dark:text-[#FF7A59] uppercase font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#F4512A] animate-pulse" />
                      <ArrowDownRight className="w-3.5 h-3.5 text-[#F4512A]" />
                      <span>Stage Ingest Payload</span>
                    </div>
                    <span className="text-[9px] font-mono text-[#D9401B] dark:text-[#FF7A59] bg-[#F4512A]/10 dark:bg-[#F4512A]/15 border border-[#F4512A]/25 dark:border-[#F4512A]/30 px-2 py-0.5 rounded-sm font-semibold">
                      Raw Inbound
                    </span>
                  </div>
                  <div className="text-xs font-mono text-[#2B2F36] dark:text-[#FEE8E2] leading-relaxed bg-[#F2F0EA] dark:bg-black/35 p-2.5 rounded-lg border border-[#E2DFD5] dark:border-white/5 break-words">
                    {steps[selectedStep].details.input}
                  </div>
                </div>
                <span className="text-[10px] text-[#666B75] dark:text-white/40 font-mono mt-2 block">
                  Incoming data stream for Step {steps[selectedStep].stepNumber}
                </span>
              </div>

              {/* Card 4: Stage Verified Output (Outbound Artifact) */}
              <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-[#23272E] border border-emerald-200 dark:border-emerald-500/30 hover:border-emerald-300 dark:hover:border-emerald-500/60 transition-colors flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 uppercase font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Stage Verified Output</span>
                    </div>
                    <span className="text-[9px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-100/80 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 px-2 py-0.5 rounded-sm font-semibold flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5" />
                      Certified State
                    </span>
                  </div>
                  <div className="text-xs font-mono text-emerald-900 dark:text-emerald-200/90 leading-relaxed bg-emerald-100/60 dark:bg-black/35 p-2.5 rounded-lg border border-emerald-200 dark:border-emerald-500/15 break-words">
                    {steps[selectedStep].details.output}
                  </div>
                </div>
                <span className="text-[10px] text-emerald-700/80 dark:text-emerald-400/60 font-mono mt-2 block">
                  Validated deliverable produced by this phase
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
