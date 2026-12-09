import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  HeartPulse, 
  Landmark, 
  ShieldCheck, 
  ShoppingBag, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { USE_CASES_DATA } from '../data/mockData';

export default function UseCasesSection() {
  const [selectedCase, setSelectedCase] = useState<string>('healthcare');

  const iconsMap: Record<string, any> = {
    HeartPulse,
    Landmark,
    ShieldCheck,
    ShoppingBag
  };

  return (
    <section id="use-cases" className="py-24 bg-[#FAF9F5] dark:bg-[#0D0F12] border-b border-[#EAE7DF] dark:border-[#222730] relative transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-[#1A1E25] border border-[#E5E2D8] dark:border-[#2C3340] text-[#F4512A] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Mission-Critical Industry Applications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#121417] dark:text-white tracking-tight mb-4">
            Engineered for domains where mistakes carry real costs
          </h2>
          <p className="text-base sm:text-lg text-[#555A64] dark:text-[#9DA4B0]">
            From clinical patient safety to regulatory anti-money laundering compliance, VeriMerge guarantees mathematical rigor and complete auditability.
          </p>
        </div>

        {/* 4 Distinct Industry Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {USE_CASES_DATA.map((uc) => {
            const Icon = iconsMap[uc.icon] || ShieldCheck;
            const isSelected = selectedCase === uc.id;

            return (
              <div
                key={uc.id}
                onClick={() => setSelectedCase(uc.id)}
                className={`p-8 rounded-3xl vm-hover-card cursor-pointer text-left flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white dark:bg-[#14171E] border-2 border-[#F4512A] shadow-lg'
                    : 'bg-white dark:bg-[#14171E] border border-[#E2DFD5] dark:border-[#262C38] shadow-xs hover:bg-[#FCFBF8] dark:hover:bg-[#1A1E27] hover:border-[#D0CCC0] dark:hover:border-[#3A4354]'
                }`}
              >
                <div>
                  {/* Top Bar with Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#FFF3EF] dark:bg-[#2A1813] border border-[#F4512A]/30 flex items-center justify-center text-[#F4512A]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FAF9F5] dark:bg-[#1C2028] text-[#32363D] dark:text-[#E2E6EE] border border-[#E5E2D8] dark:border-[#2E3544]">
                      {uc.badge}
                    </span>
                  </div>

                  {/* Industry Title & Headline */}
                  <h3 className="text-xl font-bold text-[#121417] dark:text-white mb-2">
                    {uc.title}
                  </h3>
                  <h4 className="text-sm font-semibold text-[#F4512A] mb-4 leading-snug">
                    "{uc.headline}"
                  </h4>

                  {/* How conflicting records occur */}
                  <div className="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#1A1E26] border border-[#EAE6DC] dark:border-[#2A313E] mb-4">
                    <div className="text-xs font-bold text-[#121417] dark:text-white flex items-center gap-1.5 mb-1">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                      <span>How Conflicts Occur:</span>
                    </div>
                    <p className="text-xs text-[#555A64] dark:text-[#AEB4C2] leading-relaxed">
                      {uc.conflictText}
                    </p>
                  </div>

                  {/* How VeriMerge solves it */}
                  <div className="p-4 rounded-xl bg-[#FFFBF9] dark:bg-[#201815] border border-[#F4E3DD] dark:border-[#382622] mb-6">
                    <div className="text-xs font-bold text-[#121417] dark:text-white flex items-center gap-1.5 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>The VeriMerge Resolution:</span>
                    </div>
                    <p className="text-xs text-[#555A64] dark:text-[#AEB4C2] leading-relaxed">
                      {uc.solutionText}
                    </p>
                  </div>
                </div>

                {/* Impact Stat Footer */}
                <div className="pt-4 border-t border-[#EAE7DF] dark:border-[#262C38] flex items-center justify-between text-xs">
                  <span className="text-[#858B96] dark:text-[#7A818E] font-medium">Demonstrated Impact:</span>
                  <span className="font-bold text-[#121417] dark:text-white">{uc.impact}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
