import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Lock, 
  History, 
  GitCommit, 
  CheckCircle2, 
  FileText, 
  Scale, 
  ArrowRight, 
  Fingerprint, 
  Copy, 
  Check, 
  Layers,
  Award,
  Sparkles
} from 'lucide-react';

export default function EvidenceTrustSection() {
  const [activeEvidenceTab, setActiveEvidenceTab] = useState<'lineage' | 'rules' | 'auditCertificate'>('lineage');
  const [verifiedToast, setVerifiedToast] = useState(false);

  const lineageNodes = [
    {
      source: "Aadhaar / National KYC Vault",
      type: "Statutory Identity Authority",
      confidence: 0.99,
      timestamp: "2026-03-01 10:14:00",
      relevance: "Primary Name & Identity Anchor",
      attributesSupplied: ["Legal Full Name", "Residential Address", "Statutory Status"],
      color: "border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400"
    },
    {
      source: "Salesforce Global CRM",
      type: "Customer Interaction Stream",
      confidence: 0.85,
      timestamp: "2026-01-15 08:30:00",
      relevance: "Primary Verified Mobile Phone",
      attributesSupplied: ["Mobile Phone", "Nick Name Variant", "Account Status"],
      color: "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
    },
    {
      source: "Core Banking System (CBS)",
      type: "Financial Transaction Ledger",
      confidence: 0.92,
      timestamp: "2025-11-20 14:22:00",
      relevance: "Consensus Validation & PIN Code",
      attributesSupplied: ["Normalized City", "Postal Pin Code", "Branch Routing"],
      color: "border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400"
    }
  ];

  const handleVerifyAttestation = () => {
    setVerifiedToast(true);
    setTimeout(() => setVerifiedToast(false), 2500);
  };

  return (
    <section id="evidence-trust" className="py-24 bg-white dark:bg-[#0D0F12] border-b border-[#EAE7DF] dark:border-[#222730] relative overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF3EF] dark:bg-[#2A1813] text-[#F4512A] text-xs font-bold uppercase tracking-wider mb-3">
            <Lock className="w-3.5 h-3.5" />
            <span>Unbreakable Provenance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#121417] dark:text-white tracking-tight mb-4">
            Every decision has evidence.
          </h2>
          <p className="text-base sm:text-lg text-[#555A64] dark:text-[#9DA4B0]">
            Never wonder why a record merged or who overwrote what. VeriMerge stores the full mathematical justification, source timestamps, and raw alternatives for every single field.
          </p>

          {/* Sub tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setActiveEvidenceTab('lineage')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeEvidenceTab === 'lineage'
                  ? 'bg-[#121417] text-white dark:bg-[#F4512A] shadow-xs'
                  : 'bg-[#F4F2EB] dark:bg-[#1A1E24] text-[#555A64] dark:text-[#AEB4C2] hover:bg-[#EAE6DC] dark:hover:bg-[#252B34]'
              }`}
            >
              Visual Provenance Lineage
            </button>
            <button
              onClick={() => setActiveEvidenceTab('rules')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeEvidenceTab === 'rules'
                  ? 'bg-[#121417] text-white dark:bg-[#F4512A] shadow-xs'
                  : 'bg-[#F4F2EB] dark:bg-[#1A1E24] text-[#555A64] dark:text-[#AEB4C2] hover:bg-[#EAE6DC] dark:hover:bg-[#252B34]'
              }`}
            >
              Decision Rule Matrix
            </button>
            <button
              onClick={() => setActiveEvidenceTab('auditCertificate')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeEvidenceTab === 'auditCertificate'
                  ? 'bg-[#121417] text-white dark:bg-[#F4512A] shadow-xs'
                  : 'bg-[#F4F2EB] dark:bg-[#1A1E24] text-[#555A64] dark:text-[#AEB4C2] hover:bg-[#EAE6DC] dark:hover:bg-[#252B34]'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-[#F4512A] dark:text-white" />
              Cryptographic Audit Certificate
            </button>
          </div>
        </div>

        {/* Tab 1: Visual Lineage Graph */}
        {activeEvidenceTab === 'lineage' && (
          <div className="rounded-2xl bg-[#FAF9F5] dark:bg-[#14171D] border border-[#E2DFD5] dark:border-[#262C38] p-6 sm:p-8 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Sources Column (Col-span 4) */}
              <div className="lg:col-span-4 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#737882] dark:text-[#8E95A2] flex items-center gap-2 mb-2">
                  <History className="w-4 h-4 text-[#F4512A]" />
                  Original Inbound Sources (Raw History)
                </div>

                {lineageNodes.map((node, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-white dark:bg-[#1A1E25] border border-[#E5E2D8] dark:border-[#2C3340] shadow-xs hover:border-[#F4512A]/50 transition-all text-left"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-[#121417] dark:text-white">{node.source}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FAF9F5] dark:bg-[#242A36] text-[#555A64] dark:text-[#AEB4C2] border border-[#E8E4D8] dark:border-[#343D4E]">
                        Weight: {Math.round(node.confidence * 100)}%
                      </span>
                    </div>

                    <div className="text-[11px] text-[#737882] dark:text-[#8E95A2] mb-2">{node.type}</div>

                    <div className="flex flex-wrap gap-1 mb-2">
                      {node.attributesSupplied.map((attr, aIdx) => (
                        <span
                          key={aIdx}
                          className="text-[10px] px-2 py-0.5 rounded bg-[#FAF9F5] dark:bg-[#222834] text-[#333842] dark:text-[#CBD1DC] border border-[#EAE6DC] dark:border-[#323A4A]"
                        >
                          {attr}
                        </span>
                      ))}
                    </div>

                    <div className="text-[10px] text-[#858B96] dark:text-[#7A818E] font-mono flex items-center justify-between pt-2 border-t border-[#F2EEE4] dark:border-[#2A313E]">
                      <span>{node.timestamp}</span>
                      <span className="text-emerald-700 dark:text-emerald-400 font-bold">Anchored</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Center Connectors (Col-span 4) */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-[#FFF3EF] dark:bg-[#2A1813] border border-[#F4512A]/40 flex items-center justify-center text-[#F4512A]">
                  <GitCommit className="w-8 h-8 animate-pulse" />
                </div>

                <div>
                  <h4 className="text-base font-bold text-[#121417] dark:text-white">
                    VeriMerge Fusion Engine
                  </h4>
                  <p className="text-xs text-[#626873] dark:text-[#9DA4B0] max-w-xs mt-1 leading-relaxed">
                    Evaluates token distance, field recency decay, and domain authority matrices to synthesize optimal values without deleting alternatives.
                  </p>
                </div>

                <div className="w-full max-w-xs p-3 rounded-xl bg-white dark:bg-[#1A1E25] border border-[#E5E2D8] dark:border-[#2C3340] text-left">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#8A909C] mb-1">
                    Consensus Logic Check
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#121417] dark:text-white">
                    <span>Field Agreement</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-mono">100% (Phone, City)</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#121417] dark:text-white mt-1">
                    <span>Authority Preference</span>
                    <span className="text-[#F4512A] font-mono">KYC Vault (Name)</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-[#F4512A]">
                  <span>SHA-256 Merkle Provenance</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Right Output Golden Entity (Col-span 4) */}
              <div className="lg:col-span-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#737882] dark:text-[#8E95A2] flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Synthesized Master Entity (Golden Record)
                </div>

                <div className="p-6 rounded-2xl bg-white dark:bg-[#1A1E25] border-2 border-emerald-500/80 shadow-md text-left relative">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#F0ECE1] dark:border-[#2B323F]">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        AUDITED MASTER RECORD
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                      96.2% Confidence
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="text-[10px] text-[#858B96] uppercase font-bold block">Master Full Name</span>
                      <span className="text-sm font-extrabold text-[#121417] dark:text-white">Rahul Sharma</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#858B96] uppercase font-bold block">Primary Mobile</span>
                      <span className="text-xs font-bold font-mono text-[#121417] dark:text-white">+91 98765 43210</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#858B96] uppercase font-bold block">Validated City</span>
                      <span className="text-xs font-bold text-[#121417] dark:text-white">Chennai</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#858B96] uppercase font-bold block">Physical Address</span>
                      <span className="text-xs text-[#4A505A] dark:text-[#A0A6B2]">42 Anna Salai, Guindy, Chennai 600032</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#F0ECE1] dark:border-[#2B323F] grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[#858B96] block text-[10px] uppercase font-bold">Lineage Ancestors</span>
                      <span className="font-mono text-[#555A64] dark:text-[#AEB4C2]">3 raw sources linked</span>
                    </div>
                    <div>
                      <span className="text-[#858B96] block text-[10px] uppercase font-bold">Audit Hash</span>
                      <span className="font-mono text-[11px] text-[#F4512A] truncate block">
                        sha256:7f83b165...
                      </span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Tab 2: Decision Rule Matrix */}
        {activeEvidenceTab === 'rules' && (
          <div className="rounded-2xl bg-white dark:bg-[#14171D] border border-[#E2DFD5] dark:border-[#262C38] p-6 sm:p-8 shadow-xs">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="text-sm font-bold text-[#121417] dark:text-white flex items-center gap-2 mb-2">
                <Scale className="w-4 h-4 text-[#F4512A]" />
                Configurable Decision Heuristics & Trust Policies
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-[#FAF9F5] dark:bg-[#1A1E25] border border-[#E8E5DC] dark:border-[#2A313E] text-left">
                  <div className="text-xs font-bold text-[#F4512A] uppercase mb-1">Rule #1</div>
                  <h4 className="text-sm font-bold text-[#121417] dark:text-white mb-2">Source Authority Tiering</h4>
                  <p className="text-xs text-[#555A64] dark:text-[#AEB4C2] leading-relaxed">
                    Prioritizes statutory records (e.g. Government registries, verified EHRs) over self-reported portal feeds.
                  </p>
                  <div className="mt-3 text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                    Govt KYC: 0.99 &gt; CRM: 0.85
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#FAF9F5] dark:bg-[#1A1E25] border border-[#E8E5DC] dark:border-[#2A313E] text-left">
                  <div className="text-xs font-bold text-[#F4512A] uppercase mb-1">Rule #2</div>
                  <h4 className="text-sm font-bold text-[#121417] dark:text-white mb-2">Recency with Decay</h4>
                  <p className="text-xs text-[#555A64] dark:text-[#AEB4C2] leading-relaxed">
                    For dynamic attributes (phone numbers, physical addresses, stock counts), fresher timestamps receive progressive weight.
                  </p>
                  <div className="mt-3 text-[11px] font-mono text-[#F4512A] font-bold">
                    Half-life: 180 days decay
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#FAF9F5] dark:bg-[#1A1E25] border border-[#E8E5DC] dark:border-[#2A313E] text-left">
                  <div className="text-xs font-bold text-[#F4512A] uppercase mb-1">Rule #3</div>
                  <h4 className="text-sm font-bold text-[#121417] dark:text-white mb-2">Consensus Quorum</h4>
                  <p className="text-xs text-[#555A64] dark:text-[#AEB4C2] leading-relaxed">
                    When 3 or more independent feeds agree on an attribute, confidence locks to 100% consensus agreement.
                  </p>
                  <div className="mt-3 text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                    Quorum Threshold: 3 feeds
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Visual Cryptographic Audit Certificate (Zero Code) */}
        {activeEvidenceTab === 'auditCertificate' && (
          <div className="rounded-2xl bg-white dark:bg-[#14171D] text-[#121417] dark:text-white p-6 sm:p-10 border border-[#E2DFD5] dark:border-[#2B303A] shadow-xl dark:shadow-2xl max-w-4xl mx-auto text-left relative overflow-hidden transition-colors">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#F4512A]/5 dark:bg-[#F4512A]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Certificate Header Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-[#EAE7DF] dark:border-[#2B313D] gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F4512A] to-[#C93310] flex items-center justify-center text-white shadow-md">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 tracking-wider uppercase">
                      Official Cryptographic Ledger Certificate
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#121417] dark:text-white mt-0.5">
                    Attestation of Golden Record Authenticity
                  </h3>
                </div>
              </div>

              <button
                onClick={handleVerifyAttestation}
                className="px-4 py-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#242A34] hover:bg-[#EFECE3] dark:hover:bg-[#303846] text-xs font-semibold text-[#121417] dark:text-[#E0E4EE] flex items-center gap-2 transition-all cursor-pointer border border-[#E2DFD5] dark:border-[#3A4354] shrink-0"
              >
                {verifiedToast ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <ShieldCheck className="w-4 h-4 text-[#F4512A]" />}
                <span>{verifiedToast ? 'Ledger Verified!' : 'Verify Attestation'}</span>
              </button>
            </div>

            {/* Structured Certificate Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B1F27] border border-[#E8E5DC] dark:border-[#2B313E]">
                <span className="text-[10px] uppercase font-bold text-[#737882] dark:text-[#8A919E] block mb-1">
                  Certificate Serial Number
                </span>
                <span className="text-xs font-mono font-bold text-[#121417] dark:text-white">
                  CERT-VM-2026-8941A
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B1F27] border border-[#E8E5DC] dark:border-[#2B313E]">
                <span className="text-[10px] uppercase font-bold text-[#737882] dark:text-[#8A919E] block mb-1">
                  Ledger Seal Timestamp
                </span>
                <span className="text-xs font-mono font-bold text-[#121417] dark:text-white">
                  2026-09-08 18:32:01 UTC
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B1F27] border border-[#E8E5DC] dark:border-[#2B313E]">
                <span className="text-[10px] uppercase font-bold text-[#737882] dark:text-[#8A919E] block mb-1">
                  Reconciliation Engine
                </span>
                <span className="text-xs font-bold text-[#121417] dark:text-white">
                  Bayesian Field Fusion v4.2
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B1F27] border border-[#E8E5DC] dark:border-[#2B313E]">
                <span className="text-[10px] uppercase font-bold text-[#737882] dark:text-[#8A919E] block mb-1">
                  Verified Entity Identity
                </span>
                <span className="text-xs font-bold text-[#121417] dark:text-white">
                  Rahul Sharma (CUST-89410)
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B1F27] border border-[#E8E5DC] dark:border-[#2B313E]">
                <span className="text-[10px] uppercase font-bold text-[#737882] dark:text-[#8A919E] block mb-1">
                  Lineage Sources Corroborated
                </span>
                <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  3 of 3 Feeds Verified
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1B1F27] border border-[#E8E5DC] dark:border-[#2B313E]">
                <span className="text-[10px] uppercase font-bold text-[#737882] dark:text-[#8A919E] block mb-1">
                  Consensus Confidence
                </span>
                <span className="text-xs font-mono font-bold text-[#F4512A]">
                  96.4% Calibrated Probability
                </span>
              </div>
            </div>

            {/* Cryptographic SHA-256 Fingerprint */}
            <div className="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#101216] border border-[#E8E5DC] dark:border-[#262C36] mb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#666B75] dark:text-[#8A919E] flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#F4512A]" />
                  Cryptographic SHA-256 Merkle Evidence Seal
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                  Immutable Anchored Proof
                </span>
              </div>
              <div className="font-mono text-xs text-[#2B2F36] dark:text-[#D8DCE5] break-all bg-[#F2F0EA] dark:bg-[#171A20] p-3 rounded-lg border border-[#E2DFD5] dark:border-[#242A34]">
                7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069
              </div>
            </div>

            {/* Regulatory Compliance Badges */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#EAE7DF] dark:border-[#292F3B] text-xs text-[#666B75] dark:text-[#8E95A2]">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-1.5 text-[#121417] dark:text-white font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  SOC 2 Type II Certified
                </span>
                <span className="flex items-center gap-1.5 text-[#121417] dark:text-white font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  HIPAA Security Compliant
                </span>
                <span className="flex items-center gap-1.5 text-[#121417] dark:text-white font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  GDPR Article 22 Explanation Guaranteed
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#666B75] dark:text-[#A6ACBA]">
                Anchor Block #184,920
              </span>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
