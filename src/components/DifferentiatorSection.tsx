import { motion } from 'motion/react';
import { XCircle, CheckCircle2, ShieldCheck, ArrowRight, GitFork, Undo2, Lock, History } from 'lucide-react';

export default function DifferentiatorSection() {
  return (
    <section id="differentiator" className="py-24 bg-white dark:bg-[#0D0F12] border-b border-[#EAE7DF] dark:border-[#222730] relative overflow-hidden transition-colors">
      {/* Background accents */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#F4512A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF3EF] dark:bg-[#2A1813] text-[#F4512A] text-xs font-bold uppercase tracking-wider mb-3">
            <GitFork className="w-3.5 h-3.5" />
            <span>Architectural Paradigm</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#121417] dark:text-white tracking-tight mb-6">
            Merge data. <span className="text-[#F4512A]">Keep the evidence.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#555A64] dark:text-[#9DA4B0] leading-relaxed">
            Most data merging tools treat conflicting records like a database migration: they pick one value, overwrite the other, and throw away the history. VeriMerge preserves ancestral lineage so every decision is 100% auditable.
          </p>
        </div>

        {/* Visual Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Column 1: Traditional Data Merge (Flawed) */}
          <div className="p-8 rounded-3xl bg-[#FAF9F5] dark:bg-[#14171E] border border-[#E5E2D8] dark:border-[#262C38] text-left relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E8E4D8] dark:border-[#262C38]">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8A909C] dark:text-[#7A818E]">
                  Legacy Approach
                </span>
                <h3 className="text-xl font-bold text-[#121417] dark:text-white mt-0.5">
                  Traditional Data Merge
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center">
                <XCircle className="w-5 h-5" />
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="mt-1 w-5 h-5 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                  <XCircle className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#121417] dark:text-white">
                    Destructive Overwrites
                  </h4>
                  <p className="text-xs text-[#636873] dark:text-[#AEB4C2] mt-1 leading-relaxed">
                    Overwrites previous records permanently. Once merged, conflicting phone numbers, addresses, or aliases are erased from memory.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-1 w-5 h-5 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                  <XCircle className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#121417] dark:text-white">
                    Loses Context & Reasoning
                  </h4>
                  <p className="text-xs text-[#636873] dark:text-[#AEB4C2] mt-1 leading-relaxed">
                    No record of why record A was preferred over record B. When customers dispute an address or billing issue, engineers cannot explain the origin.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-1 w-5 h-5 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                  <XCircle className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#121417] dark:text-white">
                    Impossible to Audit or Revert
                  </h4>
                  <p className="text-xs text-[#636873] dark:text-[#AEB4C2] mt-1 leading-relaxed">
                    Regulatory inquiries from banking examiners or healthcare auditors turn into multi-week forensic database dumpster dives.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#E8E4D8] dark:border-[#262C38] text-xs font-mono text-[#8A909C] dark:text-[#7A818E]">
              Result: Fragile data silos with hidden corruption
            </div>
          </div>

          {/* Column 2: VeriMerge (Next-Gen Intelligence) */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-white to-[#FFF9F6] dark:from-[#171A22] dark:to-[#221815] border-2 border-[#F4512A] shadow-xl text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F4512A]/10 rounded-bl-full pointer-events-none" />

            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#F4E2DC] dark:border-[#2C2320]">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F4512A]">
                  VeriMerge Platform
                </span>
                <h3 className="text-xl font-bold text-[#121417] dark:text-white mt-0.5">
                  Intelligent Provenance
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#F4512A] text-white flex items-center justify-center shadow-xs">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="mt-1 w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#121417] dark:text-white">
                    Intelligent Reconciliation
                  </h4>
                  <p className="text-xs text-[#555A64] dark:text-[#AEB4C2] mt-1 leading-relaxed">
                    Synthesizes disparate feeds using field-by-field multi-attribute probabilistic weights and consensus voting.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-1 w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#121417] dark:text-white">
                    Preserves Complete Evidence
                  </h4>
                  <p className="text-xs text-[#555A64] dark:text-[#AEB4C2] mt-1 leading-relaxed">
                    Original raw source payloads, timestamps, and rejected candidate values remain permanently linked and accessible.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-1 w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#121417] dark:text-white">
                    Fully Traceable & Cryptographically Sealed
                  </h4>
                  <p className="text-xs text-[#555A64] dark:text-[#AEB4C2] mt-1 leading-relaxed">
                    Every Golden Record receives a verifiable SHA-256 evidence certificate. Point-in-time rollbacks take 1 click.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#F4E2DC] dark:border-[#2C2320] text-xs font-mono font-bold text-[#F4512A]">
              Result: Authoritative Golden Record with zero loss of truth
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
