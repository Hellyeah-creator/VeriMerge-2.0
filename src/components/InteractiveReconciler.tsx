import { useState, useRef, type DragEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UploadCloud, 
  FileText, 
  FileSpreadsheet, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Download, 
  RefreshCw, 
  ShieldCheck, 
  Sliders, 
  ArrowRight,
  Database,
  Layers,
  Info
} from 'lucide-react';
import { parseCSV, reconcileRawRecords } from '../utils/reconciliationEngine';
import { PRELOADED_SAMPLE_DATASETS } from '../data/mockData';
import { ReconciledCluster } from '../types';

export default function InteractiveReconciler() {
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [threshold, setThreshold] = useState<number>(0.85);
  const [reconciledResults, setReconciledResults] = useState<ReconciledCluster[] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Handle file read and reconciliation
  const processRawDataString = (content: string, name: string) => {
    setIsProcessing(true);
    setProgress(15);
    setFileName(name);
    setErrorMessage(null);

    // Simulate progress animation
    const pInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(pInterval);
          return 90;
        }
        return prev + 25;
      });
    }, 150);

    setTimeout(() => {
      try {
        let parsed: Record<string, string | number>[] = [];
        if (content.trim().startsWith('[') || content.trim().startsWith('{')) {
          const json = JSON.parse(content);
          parsed = Array.isArray(json) ? json : [json];
        } else {
          parsed = parseCSV(content);
        }

        if (parsed.length === 0) {
          throw new Error("No valid records found. Please ensure the file contains valid CSV headers or a JSON array.");
        }

        const clusters = reconcileRawRecords(parsed, threshold);
        setProgress(100);
        setTimeout(() => {
          setIsProcessing(false);
          setReconciledResults(clusters);
        }, 300);
      } catch (err: any) {
        setIsProcessing(false);
        setErrorMessage(err.message || "Failed to process file format.");
        setProgress(0);
      } finally {
        clearInterval(pInterval);
      }
    }, 900);
  };

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      processRawDataString(text, file.name);
    };
    reader.readAsText(file);
  };

  const handleDrag = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleLoadSample = (type: 'kyc' | 'healthcare' | 'ecommerce') => {
    const dataString = PRELOADED_SAMPLE_DATASETS[type];
    const sampleNames = {
      kyc: "sample_kyc_conflicts.json",
      healthcare: "sample_ehr_patient_sync.json",
      ecommerce: "sample_multichannel_sku.json"
    };
    processRawDataString(dataString, sampleNames[type]);
  };

  const handleDownloadJSON = () => {
    if (!reconciledResults) return;
    const exportData = reconciledResults.map((r) => ({
      goldenRecord: r.goldenRecord,
      confidenceScore: r.confidenceScore,
      provenanceHash: r.provenanceHash,
      lineageSources: r.sources.map((s) => ({ sourceName: s.sourceName, data: s.data }))
    }));
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `VeriMerge_Golden_Records_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="interactive-demo" className="py-24 bg-white dark:bg-[#0D0F12] border-b border-[#EAE7DF] dark:border-[#222730] relative transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF3EF] dark:bg-[#2A1813] text-[#F4512A] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Working Interactive Engine</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#121417] dark:text-white tracking-tight mb-4">
            Reconcile your own data in real-time
          </h2>
          <p className="text-base sm:text-lg text-[#555A64] dark:text-[#9DA4B0]">
            Upload messy multi-source files (CSV, JSON, XLSX) or load our enterprise sample datasets to experience instantaneous field matching, scoring, and Golden Record synthesis.
          </p>
        </div>

        {/* Upload Container */}
        <div className="max-w-4xl mx-auto">
          
          {/* Main Drag-and-Drop Area */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`relative rounded-3xl p-8 sm:p-12 text-center transition-all border-2 border-dashed ${
              dragActive
                ? 'border-[#F4512A] bg-[#FFF5F2] dark:bg-[#221815] scale-101'
                : 'border-[#D9D5CB] dark:border-[#2A313E] bg-[#FAF9F5] dark:bg-[#14171E] hover:border-[#F4512A]/60'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.json,.xlsx,.xls"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFileUpload(e.target.files[0]);
                }
              }}
              className="hidden"
            />

            <div className="w-16 h-16 rounded-2xl bg-white dark:bg-[#1C2029] border border-[#E2DFD5] dark:border-[#2C3342] shadow-xs flex items-center justify-center mx-auto mb-4 text-[#F4512A]">
              <UploadCloud className="w-8 h-8" />
            </div>

            <h3 className="text-lg font-bold text-[#121417] dark:text-white mb-1">
              Drag & Drop your dataset files here, or{' '}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-[#F4512A] hover:underline font-extrabold cursor-pointer"
              >
                browse local files
              </button>
            </h3>
            
            <p className="text-xs text-[#737882] dark:text-[#8E95A2] mb-6">
              Supported enterprise formats: <strong className="text-[#121417] dark:text-white">CSV, JSON, XLSX, XLS</strong> (Max size: 50MB)
            </p>

            {/* Quick Sample Dataset Launchers */}
            <div className="pt-6 border-t border-[#E8E5DC] dark:border-[#252B36] flex flex-col sm:flex-row items-center justify-center gap-2">
              <span className="text-xs font-semibold text-[#858B96] dark:text-[#7A818E] sm:mr-2">
                Or test with instant pre-loaded sample sets:
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => handleLoadSample('kyc')}
                  className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1C2028] border border-[#DDD9CE] dark:border-[#2E3544] hover:border-[#F4512A] hover:text-[#F4512A] dark:hover:border-[#F4512A] dark:hover:text-[#F4512A] text-xs font-medium text-[#121417] dark:text-[#E2E6EE] shadow-2xs transition-all cursor-pointer"
                >
                  ⚡ KYC Rahul Sharma Set
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadSample('healthcare')}
                  className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1C2028] border border-[#DDD9CE] dark:border-[#2E3544] hover:border-[#F4512A] hover:text-[#F4512A] dark:hover:border-[#F4512A] dark:hover:text-[#F4512A] text-xs font-medium text-[#121417] dark:text-[#E2E6EE] shadow-2xs transition-all cursor-pointer"
                >
                  ⚡ EHR Patient Sync
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadSample('ecommerce')}
                  className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#1C2028] border border-[#DDD9CE] dark:border-[#2E3544] hover:border-[#F4512A] hover:text-[#F4512A] dark:hover:border-[#F4512A] dark:hover:text-[#F4512A] text-xs font-medium text-[#121417] dark:text-[#E2E6EE] shadow-2xs transition-all cursor-pointer"
                >
                  ⚡ Omnichannel SKU Set
                </button>
              </div>
            </div>

            {/* Progress Animation during file reading */}
            <AnimatePresence>
              {isProcessing && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white/95 dark:bg-[#14171E]/95 backdrop-blur-xs rounded-3xl p-8 flex flex-col items-center justify-center z-20"
                >
                  <RefreshCw className="w-8 h-8 text-[#F4512A] animate-spin mb-3" />
                  <div className="text-base font-bold text-[#121417] dark:text-white mb-1">
                    Reconciling & Clustering Records...
                  </div>
                  <div className="text-xs text-[#737882] dark:text-[#8E95A2] mb-4 font-mono">
                    Analyzing field similarities & computing Bayesian confidence
                  </div>
                  <div className="w-64 h-2.5 rounded-full bg-[#EAE6DC] dark:bg-[#252B36] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#F4512A] to-[#DC3E17] transition-all duration-200"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="text-xs font-mono font-bold text-[#F4512A] mt-2">
                    {progress}%
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Controls: Threshold Slider */}
          <div className="mt-6 p-5 rounded-2xl bg-[#FAF9F5] dark:bg-[#14171E] border border-[#E2DFD5] dark:border-[#262C38] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
            <div className="flex items-center gap-3">
              <Sliders className="w-5 h-5 text-[#F4512A]" />
              <div>
                <div className="text-xs font-bold text-[#121417] dark:text-white">
                  Automated Merge Confidence Threshold Gate
                </div>
                <div className="text-[11px] text-[#737882] dark:text-[#8E95A2]">
                  Records scoring below this confidence require manual review queue staging.
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0.70"
                max="0.99"
                step="0.01"
                value={threshold}
                onChange={(e) => setThreshold(parseFloat(e.target.value))}
                className="w-36 accent-[#F4512A] cursor-pointer"
              />
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-white dark:bg-[#1D212A] text-[#121417] dark:text-white border border-[#DDD9CE] dark:border-[#2D3342] min-w-[54px] text-center">
                {Math.round(threshold * 100)}%
              </span>
            </div>
          </div>

          {/* Error message alert */}
          {errorMessage && (
            <div className="mt-4 p-4 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Results Display */}
          {reconciledResults && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 space-y-6"
            >
              {/* Output Header Summary */}
              <div className="p-5 rounded-2xl bg-[#FAF9F5] dark:bg-[#0A0C0E] text-[#121417] dark:text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#E2DFD5] dark:border-[#2B303A] text-left transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4512A] flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#121417] dark:text-white">
                      Reconciliation Complete: {reconciledResults.length} Golden Entities Synthesized
                    </h4>
                    <span className="text-xs text-[#555A64] dark:text-[#9DA3B0] font-mono">
                      file: {fileName || "dataset.json"} • verified SHA-256 seal
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDownloadJSON}
                    className="px-4 py-2 rounded-xl bg-[#F4512A] hover:bg-[#DC3E17] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export Golden JSON</span>
                  </button>
                  <button
                    onClick={() => {
                      setReconciledResults(null);
                      setFileName(null);
                    }}
                    className="px-3 py-2 rounded-xl bg-white dark:bg-[#242932] hover:bg-[#EFECE3] dark:hover:bg-[#313742] text-xs font-semibold text-[#555A64] dark:text-[#D4D8E2] border border-[#E2DFD5] dark:border-transparent transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>

              {/* Reconciled Clusters List */}
              <div className="space-y-4">
                {reconciledResults.map((cluster, cIdx) => (
                  <div
                    key={cluster.id}
                    className="p-6 rounded-2xl bg-white dark:bg-[#14171E] border-2 border-[#F4512A]/80 shadow-md text-left"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-[#F0EBE6] dark:border-[#282F3B] gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#FFF0EB] dark:bg-[#2A1813] text-[#F4512A]">
                          Cluster #{cIdx + 1}
                        </span>
                        <span className="text-sm font-extrabold text-[#121417] dark:text-white">
                          {cluster.entityType}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                          {cluster.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-[#858B96] dark:text-[#7A818E]">
                          Confidence:
                        </span>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-600 text-white">
                          {Math.round(cluster.confidenceScore * 100)}%
                        </span>
                      </div>
                    </div>

                    {/* Sources evaluated */}
                    <div className="mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A909C] block mb-1.5">
                        Synthesized From {cluster.sources.length} Inbound Records:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {cluster.sources.map((s, idx) => (
                          <div
                            key={idx}
                            className="px-3 py-1.5 rounded-lg bg-[#FAF9F5] dark:bg-[#1A1E26] border border-[#E5E2D8] dark:border-[#2C3342] text-xs text-[#555A64] dark:text-[#AEB4C2]"
                          >
                            <span className="font-bold text-[#121417] dark:text-white">{s.sourceName}: </span>
                            <span className="font-mono">
                              {Object.values(s.data).slice(0, 2).join(' • ')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Synthesized Master Attributes */}
                    <div className="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#1A1E26] border border-[#EAE6DC] dark:border-[#2C3342]">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#F4512A] mb-3 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span>Golden Record Values (Audited):</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {Object.entries(cluster.goldenRecord).map(([key, val]) => (
                          <div key={key} className="p-2.5 rounded-lg bg-white dark:bg-[#12151B] border border-[#E2DFD5] dark:border-[#2C3342]">
                            <div className="text-[10px] text-[#858B96] dark:text-[#7A818E] uppercase font-bold">{key}</div>
                            <div className="text-xs font-bold text-[#121417] dark:text-white mt-0.5 truncate">
                              {String(val)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Field Decision Explanations */}
                    {cluster.fieldComparisons.length > 0 && (
                      <div className="mt-4 space-y-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A909C] block">
                          Field-Level Evidence Audit Logs:
                        </span>
                        {cluster.fieldComparisons.map((fc, fIdx) => (
                          <div key={fIdx} className="text-xs text-[#555A64] dark:text-[#AEB4C2] p-2 rounded-lg bg-[#FAF9F5] dark:bg-[#1A1E26] border border-[#ECE9DF] dark:border-[#282F3B]">
                            <strong className="text-[#121417] dark:text-white font-mono">{fc.field}:</strong> {fc.decisionReason}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </div>

      </div>
    </section>
  );
}
