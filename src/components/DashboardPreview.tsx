import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  Layers, 
  GitMerge, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  Sliders, 
  ShieldAlert, 
  ShieldCheck,
  ChevronRight, 
  Eye, 
  TrendingUp, 
  Database,
  ArrowUpRight,
  Sparkles,
  X
} from 'lucide-react';
import { ENTERPRISE_METRICS, RECENT_ACTIVITIES, HERO_DEMO_SCENARIO } from '../data/mockData';
import { ActivityItem } from '../types';

export default function DashboardPreview() {
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);
  const [filterType, setFilterType] = useState<string>('ALL');

  const filteredActivities = filterType === 'ALL' 
    ? RECENT_ACTIVITIES 
    : RECENT_ACTIVITIES.filter(a => a.type === filterType);

  return (
    <section id="dashboard-preview" className="py-24 bg-[#FAF9F5] dark:bg-[#0D0F12] border-b border-[#EAE7DF] dark:border-[#222730] relative transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-[#1A1E25] border border-[#E5E2D8] dark:border-[#2C3340] text-[#F4512A] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <Activity className="w-3.5 h-3.5" />
            <span>Operations Console Preview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#121417] dark:text-white tracking-tight mb-4">
            Mission control for enterprise data integrity
          </h2>
          <p className="text-base sm:text-lg text-[#555A64] dark:text-[#9DA4B0]">
            Monitor high-throughput reconciliation pipelines across global clusters, review confidence distributions, and resolve policy edge-cases in real time.
          </p>
        </div>

        {/* Dashboard Shell Card */}
        <div className="rounded-3xl bg-white dark:bg-[#14171D] border border-[#E2DFD5] dark:border-[#262C38] shadow-2xl overflow-hidden text-left transition-colors">
          
          {/* Top Dashboard Nav Bar */}
          <div className="px-6 py-4 bg-[#FAF9F5] dark:bg-[#0E1116] text-[#121417] dark:text-white flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE7DF] dark:border-[#2C313B] transition-colors">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#F4512A]" />
                <span className="font-bold text-sm tracking-tight text-[#121417] dark:text-white">VeriMerge Operations Console</span>
              </div>
              <span className="hidden sm:inline-block text-xs font-mono text-[#555A64] dark:text-[#8C93A0] px-2 py-0.5 rounded bg-[#EFECE3] dark:bg-[#242932]">
                cluster::prod-us-east-1
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/80 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                <span>Engine Healthy (99.99% SLA)</span>
              </div>
              <span className="text-xs text-[#737882] dark:text-[#8C93A0] font-mono hidden md:inline">
                Synced 4s ago
              </span>
            </div>
          </div>

          {/* Metrics Overview Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#EAE7DF] dark:divide-[#242A36] border-b border-[#EAE7DF] dark:border-[#242A36] bg-[#FAF9F5] dark:bg-[#11141A]">
            <div className="p-6 text-left">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#737882] dark:text-[#8E95A2] mb-1">
                Total Records Ingested
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#121417] dark:text-white tracking-tight">
                {ENTERPRISE_METRICS.totalProcessed.toLocaleString()}
              </div>
              <div className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-1 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+12.4% this week</span>
              </div>
            </div>

            <div className="p-6 text-left">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#737882] dark:text-[#8E95A2] mb-1">
                Duplicates Detected
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#F4512A] tracking-tight">
                {ENTERPRISE_METRICS.duplicatesDetected.toLocaleString()}
              </div>
              <div className="text-xs text-[#555A64] dark:text-[#9DA4B0] mt-1">
                2.39% duplicate rate isolated
              </div>
            </div>

            <div className="p-6 text-left">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#737882] dark:text-[#8E95A2] mb-1">
                Conflicts Resolved
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#121417] dark:text-white tracking-tight">
                {ENTERPRISE_METRICS.conflictsResolved.toLocaleString()}
              </div>
              <div className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-1">
                98.1% auto-resolved via policy
              </div>
            </div>

            <div className="p-6 text-left">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#737882] dark:text-[#8E95A2] mb-1">
                Average Confidence Score
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#121417] dark:text-white tracking-tight">
                {ENTERPRISE_METRICS.avgConfidence}%
              </div>
              <div className="text-xs text-[#555A64] dark:text-[#9DA4B0] mt-1">
                Calibrated Bayesian certainty
              </div>
            </div>
          </div>

          {/* Main Dashboard Body */}
          <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Col: Source Distribution & Alerts (Col-span 4) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Inbound Source Breakdown */}
              <div className="p-5 rounded-2xl bg-[#FAF9F5] dark:bg-[#1A1E26] border border-[#E2DFD5] dark:border-[#2A313E] text-left">
                <h4 className="text-sm font-bold text-[#121417] dark:text-white mb-3 flex items-center justify-between">
                  <span>Source Breakdown</span>
                  <span className="text-xs font-mono text-[#858B96] dark:text-[#7A818E]">4 Connectors</span>
                </h4>

                <div className="space-y-3">
                  {ENTERPRISE_METRICS.sourcesBreakdown.map((src) => (
                    <div key={src.name}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-[#121417] dark:text-white">{src.name}</span>
                        <span className="font-mono text-[#555A64] dark:text-[#AEB4C2]">{src.percentage}% ({src.count.toLocaleString()})</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#E5E2D8] dark:bg-[#2A313E] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${src.percentage}%`, backgroundColor: src.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Conflict Alerts Card */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#1A1E26] border border-[#E2DFD5] dark:border-[#2A313E] shadow-xs text-left">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-bold text-[#121417] dark:text-white flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <span>Real-Time Conflict Alerts</span>
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                    1 Pending Action
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/60 mb-3">
                  <div className="text-xs font-bold text-[#121417] dark:text-white mb-1">
                    Tax ID Divergence: Delaware vs Texas
                  </div>
                  <p className="text-[11px] text-[#555A64] dark:text-[#AEB4C2] leading-relaxed">
                    Merchant #TAX-7729 shows legal reincorporation. Confidence 88% falls beneath automated 90% threshold.
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <button className="px-2.5 py-1 rounded-md bg-[#121417] dark:bg-[#F4512A] text-white text-[11px] font-semibold cursor-pointer">
                      Review in Queue
                    </button>
                    <span className="text-[10px] text-[#858B96] dark:text-[#7A818E] font-mono">ID: ALR-401</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#14171E] border border-[#E8E5DC] dark:border-[#282F3B]">
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-1 mb-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    Auto-Resolutions Today: 1,842 records
                  </div>
                  <div className="text-[11px] text-[#737882] dark:text-[#8E95A2]">
                    Zero manual review backlog for KYC identity tier.
                  </div>
                </div>
              </div>

            </div>

            {/* Right Col: Recent Activity Stream & Record Preview (Col-span 8) */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              
              <div>
                {/* Header & Filter Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-[#EAE7DF] dark:border-[#242A36] gap-3">
                  <div>
                    <h4 className="text-base font-bold text-[#121417] dark:text-white text-left">
                      Recent Reconciliation Activity
                    </h4>
                    <p className="text-xs text-[#737882] dark:text-[#8E95A2] text-left">
                      Live event stream across connected enterprise source systems
                    </p>
                  </div>

                  {/* Filter Pills */}
                  <div className="flex items-center gap-1.5 self-start sm:self-auto flex-wrap">
                    {['ALL', 'AUTO_MERGE', 'EVIDENCE_SEALED', 'CONFLICT_DETECTED'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setFilterType(type)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                          filterType === type
                            ? 'bg-[#121417] text-white dark:bg-[#F4512A]'
                            : 'bg-[#F2EFE9] dark:bg-[#1E232C] text-[#555A64] dark:text-[#AEB4C2] hover:bg-[#E8E4D8] dark:hover:bg-[#282F3B]'
                        }`}
                      >
                        {type === 'ALL' ? 'All Events' : type.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Activity List */}
                <div className="space-y-3">
                  {filteredActivities.map((act) => (
                    <div
                      key={act.id}
                      onClick={() => setSelectedActivity(act)}
                      className="p-4 rounded-xl bg-white dark:bg-[#171A21] border border-[#E2DFD5] dark:border-[#262C38] hover:border-[#F4512A] dark:hover:border-[#F4512A] hover:shadow-sm transition-all cursor-pointer text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 w-8 h-8 rounded-lg bg-[#FAF9F5] dark:bg-[#1F242E] border border-[#E5E2D8] dark:border-[#2E3644] flex items-center justify-center shrink-0">
                          {act.type === 'AUTO_MERGE' && <GitMerge className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                          {act.type === 'EVIDENCE_SEALED' && <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                          {act.type === 'CONFLICT_DETECTED' && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#121417] dark:text-white">{act.entity}</span>
                            <span className="text-[10px] font-mono text-[#858B96] dark:text-[#7A818E]">{act.timestamp}</span>
                          </div>
                          <p className="text-xs text-[#555A64] dark:text-[#AEB4C2] mt-0.5">
                            {act.description}
                          </p>
                          <div className="flex items-center gap-1.5 mt-2">
                            <span className="text-[10px] text-[#858B96] dark:text-[#7A818E]">Sources:</span>
                            {act.sources.map((s) => (
                              <span key={s} className="text-[9px] px-1.5 py-0.5 rounded bg-[#F2EFE9] dark:bg-[#252B36] text-[#464B53] dark:text-[#CBD1DC] font-medium">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between shrink-0">
                        <span className="text-xs font-mono font-bold text-[#121417] dark:text-white">
                          {Math.round(act.confidence * 100)}% Conf.
                        </span>
                        <span className="text-xs text-[#F4512A] font-semibold flex items-center gap-1 mt-1">
                          Inspect <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Quick Action Banner */}
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#FFF8F5] to-white dark:from-[#221815] dark:to-[#171A21] border border-[#F4512A]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-[#F4512A] shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-[#121417] dark:text-white">
                      Test with Your Own Enterprise Records
                    </div>
                    <div className="text-[11px] text-[#555A64] dark:text-[#AEB4C2]">
                      Upload CSV or JSON files to run the client-side reconciliation engine.
                    </div>
                  </div>
                </div>
                <a
                  href="#interactive-demo"
                  className="px-4 py-2 rounded-xl bg-[#F4512A] hover:bg-[#E0421C] text-white text-xs font-semibold whitespace-nowrap transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Launch Live Uploader</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

          </div>

        </div>

        {/* Modal / Inspector Drawer for selected Activity */}
        {selectedActivity && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#171A21] p-6 shadow-2xl border border-[#E2DFD5] dark:border-[#2C3340] text-left"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#EAE7DF] dark:border-[#282F3B] mb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#F4512A]" />
                  <span className="font-bold text-base text-[#121417] dark:text-white">
                    Reconciliation Activity Inspector
                  </span>
                </div>
                <button
                  onClick={() => setSelectedActivity(null)}
                  className="p-1.5 rounded-lg hover:bg-[#F2EFE9] dark:hover:bg-[#232832] text-[#737882] dark:text-[#AEB4C2] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[#858B96] dark:text-[#7A818E] uppercase font-bold text-[10px]">Target Entity</span>
                  <div className="text-sm font-bold text-[#121417] dark:text-white mt-0.5">{selectedActivity.entity}</div>
                </div>
                <div>
                  <span className="text-[#858B96] dark:text-[#7A818E] uppercase font-bold text-[10px]">Event Description</span>
                  <div className="text-xs text-[#555A64] dark:text-[#AEB4C2] mt-0.5 leading-relaxed">{selectedActivity.description}</div>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <div className="p-2.5 rounded-lg bg-[#FAF9F5] dark:bg-[#1F242E] border border-[#EAE6DC] dark:border-[#2D3543]">
                    <span className="text-[#858B96] dark:text-[#7A818E] block text-[10px]">Confidence</span>
                    <span className="text-base font-mono font-bold text-[#121417] dark:text-white">
                      {Math.round(selectedActivity.confidence * 100)}%
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#FAF9F5] dark:bg-[#1F242E] border border-[#EAE6DC] dark:border-[#2D3543]">
                    <span className="text-[#858B96] dark:text-[#7A818E] block text-[10px]">Resolved Status</span>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                      Audited & Sealed
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelectedActivity(null)}
                  className="px-4 py-2 rounded-xl bg-[#121417] dark:bg-[#F4512A] text-white text-xs font-semibold cursor-pointer"
                >
                  Close Inspector
                </button>
              </div>
            </motion.div>
          </div>
        )}

      </div>
    </section>
  );
}
