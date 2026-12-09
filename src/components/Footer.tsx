import { Layers, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

interface FooterProps {
  onOpenDemo: () => void;
}

export default function Footer({ onOpenDemo }: FooterProps) {
  return (
    <footer className="bg-[#F5F3EC] dark:bg-[#121417] text-[#121417] dark:text-white pt-20 pb-12 border-t border-[#E2DFD5] dark:border-[#23272F] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Call to Action Banner inside Footer */}
        <div className="mb-16 p-8 sm:p-12 rounded-3xl bg-white dark:bg-gradient-to-r dark:from-[#1E2229] dark:via-[#1A1D23] dark:to-[#251A18] border border-[#E2DFD5] dark:border-[#343A45] shadow-sm dark:shadow-none flex flex-col md:flex-row md:items-center justify-between gap-8 text-left relative overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F4512A] mb-2 block">
              Enterprise Readiness
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#121417] dark:text-white tracking-tight mb-3">
              Ready to eliminate conflicting records across your enterprise?
            </h3>
            <p className="text-sm text-[#555A64] dark:text-[#A2A7B5] leading-relaxed">
              Start reconciling raw feeds in minutes with complete provenance preservation and automated confidence gates.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenDemo}
              className="px-6 py-3.5 rounded-xl bg-[#F4512A] hover:bg-[#DC3E17] text-white font-semibold text-sm shadow-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Launch Live Engine</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#technology"
              className="px-5 py-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#242932] hover:bg-[#EFECE3] dark:hover:bg-[#313744] text-[#121417] dark:text-[#D8DCE5] border border-[#E2DFD5] dark:border-transparent font-semibold text-sm transition-colors"
            >
              View API Docs
            </a>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-16 border-b border-[#E2DFD5] dark:border-[#23272F] text-left">
          
          {/* Brand Col */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F4512A] to-[#DC3E17] flex items-center justify-center text-white shadow-xs">
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#121417] dark:text-white">
                Veri<span className="text-[#F4512A]">Merge</span>
              </span>
            </div>
            <p className="text-xs text-[#555A64] dark:text-[#8A909C] max-w-sm leading-relaxed mb-6">
              The intelligent enterprise data reconciliation platform. Detects duplicates, resolves field conflicts, and outputs trusted Golden Records with immutable evidence provenance.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#555A64] dark:text-[#A0A6B2]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              <span>SOC2 Type II • HIPAA Ready • GDPR Right-to-Explanation</span>
            </div>
          </div>

          {/* Product */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#121417] dark:text-white mb-4">
              Platform
            </div>
            <ul className="space-y-2.5 text-xs text-[#555A64] dark:text-[#8A909C]">
              <li><a href="#how-it-works" className="hover:text-[#121417] dark:hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#golden-record" className="hover:text-[#121417] dark:hover:text-white transition-colors">Golden Record Engine</a></li>
              <li><a href="#evidence-trust" className="hover:text-[#121417] dark:hover:text-white transition-colors">Evidence & Provenance</a></li>
              <li><a href="#dashboard-preview" className="hover:text-[#121417] dark:hover:text-white transition-colors">Operations Console</a></li>
              <li><a href="#interactive-demo" className="hover:text-[#121417] dark:hover:text-white transition-colors">Dataset Uploader</a></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#121417] dark:text-white mb-4">
              Solutions
            </div>
            <ul className="space-y-2.5 text-xs text-[#555A64] dark:text-[#8A909C]">
              <li><a href="#use-cases" className="hover:text-[#121417] dark:hover:text-white transition-colors">Healthcare & EHR</a></li>
              <li><a href="#use-cases" className="hover:text-[#121417] dark:hover:text-white transition-colors">FinTech & KYC</a></li>
              <li><a href="#use-cases" className="hover:text-[#121417] dark:hover:text-white transition-colors">Government Registry</a></li>
              <li><a href="#use-cases" className="hover:text-[#121417] dark:hover:text-white transition-colors">Retail & Catalog</a></li>
              <li><a href="#differentiator" className="hover:text-[#121417] dark:hover:text-white transition-colors">Audit Defense</a></li>
            </ul>
          </div>

          {/* Developers & Trust */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#121417] dark:text-white mb-4">
              Developers
            </div>
            <ul className="space-y-2.5 text-xs text-[#555A64] dark:text-[#8A909C]">
              <li><a href="#technology" className="hover:text-[#121417] dark:hover:text-white transition-colors">REST API Spec</a></li>
              <li><a href="#technology" className="hover:text-[#121417] dark:hover:text-white transition-colors">Python SDK</a></li>
              <li><a href="#technology" className="hover:text-[#121417] dark:hover:text-white transition-colors">TypeScript SDK</a></li>
              <li><a href="#evidence-trust" className="hover:text-[#121417] dark:hover:text-white transition-colors">SHA-256 Certificates</a></li>
              <li><span className="text-emerald-700 dark:text-emerald-400 font-medium">Status: Operational (99.99%)</span></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#666B75] dark:text-[#737882] gap-4">
          <div>
            © 2026 VeriMerge Technologies, Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#121417] dark:hover:text-white cursor-pointer">Security Whitepaper</span>
            <span className="hover:text-[#121417] dark:hover:text-white cursor-pointer">Privacy Notice</span>
            <span className="hover:text-[#121417] dark:hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
