import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  GitMerge, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Cpu, 
  FileText, 
  Building2, 
  Landmark, 
  Database,
  ArrowRight,
  Info,
  Layers,
  ChevronDown
} from 'lucide-react';
import { HERO_DEMO_SCENARIO, HEALTHCARE_SCENARIO, ECOMMERCE_SCENARIO } from '../data/mockData';
import { ReconciledCluster } from '../types';

export default function GoldenRecordVisualizer() {
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState<number>(0);
  const scenarios: { label: string; data: ReconciledCluster; icon: string }[] = [
    { label: "FinTech KYC Identity (Rahul Sharma)", data: HERO_DEMO_SCENARIO, icon: "Landmark" },
    { label: "Healthcare Patient Safety (Elena Chen)", data: HEALTHCARE_SCENARIO, icon: "ShieldCheck" },
    { label: "Omnichannel E-Commerce (Sony XM5)", data: ECOMMERCE_SCENARIO, icon: "Building2" }
  ];

  const currentCluster = scenarios[selectedScenarioIndex].data;
  const [selectedFieldIdx, setSelectedFieldIdx] = useState<number>(0);

  const activeComparison = currentCluster.fieldComparisons[selectedFieldIdx] || currentCluster.fieldComparisons[0];

  return (
    <section id="golden-record" className="py-24 bg-[#FAF9F5] dark:bg-[#0D0F12] border-b border-[#EAE7DF] dark:border-[#222730] relative overflow-hidden transition-colors">
      {/* Visual background elements */}
      <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#F4512A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-[#1A1E25] border border-[#E5E2D8] dark:border-[#2C3340] text-[#F4512A] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Demonstration</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#121417] dark:text-white tracking-tight mb-4">
            Witness conflicting data become one Golden Record
          </h2>
          <p className="text-base sm:text-lg text-[#555A64] dark:text-[#9DA4B0]">
            VeriMerge makes evidence-based decisions rather than simple string concatenations. Inspect how conflicting attributes are evaluated, scored, and synthesized.
          </p>

          {/* Scenario Picker Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {scenarios.map((sc, idx) => (
              <button
                key={sc.label}
                onClick={() => {
                  setSelectedScenarioIndex(idx);
                  setSelectedFieldIdx(0);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                  selectedScenarioIndex === idx
                    ? 'bg-[#121417] text-white dark:bg-[#F4512A] shadow-sm scale-102'
                    : 'bg-white dark:bg-[#1A1E26] text-[#555A64] dark:text-[#AEB4C2] border border-[#DDD9CE] dark:border-[#2B323F] hover:border-[#F4512A] hover:text-[#121417] dark:hover:text-white'
                }`}
              >
                <span>{sc.label}</span>
                {selectedScenarioIndex === idx && (
                  <span className="w-2 h-2 rounded-full bg-[#F4512A] dark:bg-white" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Main Interactive Stage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Input Conflicting Sources (Col-span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#737882] dark:text-[#8E95A2] flex items-center gap-1.5">
                <Database className="w-4 h-4 text-[#F4512A]" />
                {currentCluster.sourcesCount} Conflicting Inbound Feeds
              </span>
              <span className="text-xs font-mono text-[#858B96] dark:text-[#747B88]">
                entity: {currentCluster.entityType}
              </span>
            </div>

            {currentCluster.sources.map((src, i) => {
              const sourceBadges = [
                'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800', 
                'bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800', 
                'bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800'
              ];
              return (
                <motion.div
                  key={src.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="p-5 rounded-2xl bg-white dark:bg-[#14171D] border border-[#E2DFD5] dark:border-[#262C38] shadow-xs hover:border-[#F4512A]/50 transition-all text-left"
                >
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#F0ECE1] dark:border-[#242A34]">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-md border ${sourceBadges[i % sourceBadges.length]}`}>
                        Source {String.fromCharCode(65 + i)}
                      </span>
                      <span className="text-xs font-bold text-[#121417] dark:text-white">
                        {src.sourceName}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-[#858B96] dark:text-[#7A818E]">
                      {src.timestamp.split(' ')[0]}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {Object.entries(src.data).map(([k, v]) => {
                      const isFieldActive = activeComparison.field.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(activeComparison.field.toLowerCase());
                      return (
                        <div
                          key={k}
                          className={`flex items-center justify-between text-xs p-1.5 rounded-lg transition-colors ${
                            isFieldActive 
                              ? 'bg-[#FFF3EF] dark:bg-[#2B1814] text-[#121417] dark:text-white font-semibold' 
                              : 'text-[#555A64] dark:text-[#A0A6B2]'
                          }`}
                        >
                          <span className="text-[#858B96] dark:text-[#7E8592] font-medium">{k}:</span>
                          <span className="font-mono">{String(v)}</span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Center / Right: Engine Decision Breakdown & Golden Record (Col-span 7) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Reconciliation Confidence Meter Banner */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#14171D] border border-[#E2DFD5] dark:border-[#262C38] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F4512A] to-[#DC3E17] flex flex-col items-center justify-center text-white shadow-sm shadow-[#F4512A]/30 shrink-0">
                  <span className="text-xl font-extrabold font-mono leading-none">
                    {Math.round(currentCluster.confidenceScore * 100)}%
                  </span>
                  <span className="text-[9px] uppercase font-bold tracking-wider opacity-90 mt-1">
                    Match
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-[#121417] dark:text-white">
                      High-Confidence Resolution
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      {currentCluster.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#555A64] dark:text-[#9DA4B0] mt-0.5">
                    Surpasses the 90% enterprise confidence threshold for automated consolidation.
                  </p>
                </div>
              </div>

              <div className="sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-[#EFECE3] dark:border-[#242A34]">
                <div className="text-[11px] text-[#858B96] dark:text-[#7A818E] font-mono">Provenance Hash:</div>
                <div className="text-xs font-mono font-bold text-[#121417] dark:text-white truncate max-w-[200px]" title={currentCluster.provenanceHash}>
                  {currentCluster.provenanceHash.substring(0, 18)}...
                </div>
              </div>
            </div>

            {/* Field-by-Field Evidence Decision Inspector */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#14171D] border border-[#E2DFD5] dark:border-[#262C38] shadow-xs text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-[#EFECE3] dark:border-[#242A34] gap-2">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#F4512A]" />
                  <span className="text-sm font-bold text-[#121417] dark:text-white">
                    Field Decision Rationale
                  </span>
                </div>

                {/* Field Selector Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                  {currentCluster.fieldComparisons.map((fc, idx) => (
                    <button
                      key={fc.field}
                      onClick={() => setSelectedFieldIdx(idx)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        selectedFieldIdx === idx
                          ? 'bg-[#F4512A] text-white'
                          : 'bg-[#F2EFE9] dark:bg-[#20252F] text-[#555A64] dark:text-[#AEB4C2] hover:bg-[#E8E4D8] dark:hover:bg-[#2A313E]'
                      }`}
                    >
                      {fc.field}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Comparison Decision Box */}
              <div className="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#181C23] border border-[#E8E5DC] dark:border-[#2A313E] mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-[#F4512A] uppercase">
                    Field: {activeComparison.field}
                  </span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-white dark:bg-[#12151B] text-[#121417] dark:text-white border border-[#DDD9CE] dark:border-[#2C3340]">
                    Attribute Confidence: {Math.round(activeComparison.confidence * 100)}%
                  </span>
                </div>

                <div className="text-sm font-bold text-[#121417] dark:text-white mb-1 flex items-center gap-2">
                  <span>Winning Value:</span>
                  <span className="text-[#F4512A] font-mono text-base bg-white dark:bg-[#12151B] px-2.5 py-0.5 rounded border border-[#F4512A]/30">
                    "{String(activeComparison.winningValue)}"
                  </span>
                </div>

                <div className="text-xs text-[#555A64] dark:text-[#AEB4C2] leading-relaxed mt-2 p-2.5 rounded-lg bg-white dark:bg-[#12151B] border border-[#E9E6DC] dark:border-[#282F3B]">
                  <span className="font-bold text-[#121417] dark:text-white">Evidence Reason: </span>
                  {activeComparison.decisionReason}
                </div>
              </div>

              {/* Source values table */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-[#858B96] dark:text-[#7A818E] uppercase tracking-wider block mb-1">
                  Evaluated Raw Candidate Values
                </span>
                {activeComparison.values.map((v, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between text-xs p-2 rounded-lg bg-[#FAF9F5] dark:bg-[#181C23] border border-[#ECE9DF] dark:border-[#282F3B]"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#121417] dark:text-white">{v.source}:</span>
                      <span className="font-mono text-[#555A64] dark:text-[#AEB4C2]">"{String(v.value)}"</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-[#858B96] dark:text-[#7A818E] font-mono">
                        reliability: {Math.round(v.reliabilityScore * 100)}%
                      </span>
                      {String(v.value) === String(activeComparison.winningValue) ? (
                        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950 px-1.5 py-0.5 rounded">
                          Selected
                        </span>
                      ) : (
                        <span className="text-[10px] text-[#858B96] dark:text-[#7A818E] bg-[#ECE9DF] dark:bg-[#252B35] px-1.5 py-0.5 rounded">
                          Preserved
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* The Resulting Golden Record Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-white to-[#FFFBF9] dark:from-[#171A21] dark:to-[#221815] border-2 border-[#F4512A] shadow-lg relative overflow-hidden text-left">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#F4512A]/15 to-transparent rounded-bl-full pointer-events-none" />

              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#F4E2DC] dark:border-[#2C2321]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4512A] text-white flex items-center justify-center shadow-sm">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-[#121417] dark:text-white tracking-tight uppercase">
                      Golden Record
                    </h4>
                    <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Canonical Single Source of Truth
                    </span>
                  </div>
                </div>

                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#121417] dark:bg-[#222732] text-white border border-transparent dark:border-[#353D4E]">
                  Match Confidence: {currentCluster.goldenRecord["Match Confidence"] || "96%"}
                </span>
              </div>

              {/* Master Attributes Table */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                {Object.entries(currentCluster.goldenRecord).map(([key, val]) => (
                  <div
                    key={key}
                    className="p-3 rounded-xl bg-white dark:bg-[#1C2028] border border-[#F0E4DE] dark:border-[#2D3340] shadow-2xs"
                  >
                    <div className="text-[10px] uppercase font-bold tracking-wider text-[#8A909C]">
                      {key}
                    </div>
                    <div className="text-sm font-extrabold text-[#121417] dark:text-white mt-0.5 truncate">
                      {String(val)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-[#F4E2DC] dark:border-[#2C2321] flex items-center justify-between text-xs text-[#737882] dark:text-[#8E95A2]">
                <span>Status: Reconciled & Stored in Master Index</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">100% Traceable</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
