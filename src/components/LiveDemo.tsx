import React, { useState } from 'react';
import { DEMO_PROFILES, type CandidateProfile } from '../types/demo';
import { useMagnetic } from '../hooks/useMagnetic';
import { Upload, Play, RefreshCw, CheckCircle2, AlertTriangle, XCircle, ShieldCheck, ShieldAlert } from 'lucide-react';

interface LiveDemoProps {
  onAnalysisComplete?: (profileId: 'clean' | 'flagged') => void;
  onReset?: () => void;
}

export const LiveDemo: React.FC<LiveDemoProps> = ({ onAnalysisComplete, onReset }) => {
  const [selectedProfileId, setSelectedProfileId] = useState<'clean' | 'flagged'>('clean');
  const [isScanning, setIsScanning] = useState(false);
  const [isAnalyzed, setIsAnalyzed] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [droppedFileName, setDroppedFileName] = useState<string | null>(null);

  const profile: CandidateProfile = DEMO_PROFILES[selectedProfileId];

  const switchButtonRef = useMagnetic<HTMLButtonElement>(0.3);
  const analyzeButtonRef = useMagnetic<HTMLButtonElement>(0.4);

  // UNTOUCHED CLICK LOGIC PER PART 4 MANDATE
  const handleToggle = (id: 'clean' | 'flagged') => {
    setSelectedProfileId(id);
    setIsAnalyzed(false);
    setIsScanning(false);
    setDroppedFileName(null);
    onReset?.();
  };

  const handleAnalyze = () => {
    if (isScanning) return;
    setIsScanning(true);
    setIsAnalyzed(false);

    // Simulate 2.2s deep scan sequence
    setTimeout(() => {
      setIsScanning(false);
      setIsAnalyzed(true);
      onAnalysisComplete?.(selectedProfileId);
    }, 2200);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setDroppedFileName(e.dataTransfer.files[0].name);
    }
  };

  return (
    <section
      id="live-demo"
      className="relative bg-[#F7F5EF] dark:bg-[#0A0D12] py-20 md:py-28 border-t border-[#E5E1D8] dark:border-[#242B38] transition-colors duration-500 select-none"
    >
      <div className="max-w-[1250px] mx-auto px-6 sm:px-8">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full bg-[#FFFFFF] dark:bg-[#141820] border border-[#E5E1D8] dark:border-[#242B38] shadow-xs">
            <Play className="w-4 h-4 text-[#12925F] dark:text-[#10B981]" />
            <span className="font-mono text-xs font-semibold text-[#5B6270] dark:text-[#8E97A8] uppercase tracking-wider">
              INTERACTIVE DEMO SANDBOX
            </span>
          </div>
          <h2 className="font-display text-fluid-section font-bold text-[#14171C] dark:text-[#F0F4F8] tracking-tight mb-4">
            Test VeriCV's AI Audit in Real-Time
          </h2>
          <p className="font-body text-base sm:text-lg text-[#5B6270] dark:text-[#8E97A8]">
            Select a candidate profile or drop any resume PDF below to run the 5-stage automated verification engine.
          </p>
        </div>

        {/* Candidate Toggle Bar */}
        <div className="flex items-center justify-center mb-12">
          <div className="inline-flex items-center p-2 bg-[#FFFFFF] dark:bg-[#141820] border border-[#E5E1D8] dark:border-[#242B38] rounded-2xl shadow-sm">
            <button
              ref={selectedProfileId === 'clean' ? switchButtonRef : null}
              onClick={() => handleToggle('clean')}
              data-cursor="SWITCH"
              className={`flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-mono text-xs font-bold transition-all duration-300 cursor-pointer ${
                selectedProfileId === 'clean'
                  ? 'bg-[#F7F5EF] dark:bg-[#1C222E] text-[#12925F] dark:text-[#10B981] shadow-sm border border-[#E5E1D8] dark:border-[#242B38]'
                  : 'text-[#5B6270] dark:text-[#8E97A8] hover:text-[#14171C] dark:hover:text-[#F0F4F8]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 text-[#12925F] dark:text-[#10B981]" />
              <span>CLEAN CANDIDATE</span>
            </button>

            <button
              ref={selectedProfileId === 'flagged' ? switchButtonRef : null}
              onClick={() => handleToggle('flagged')}
              data-cursor="SWITCH"
              className={`flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-mono text-xs font-bold transition-all duration-300 cursor-pointer ${
                selectedProfileId === 'flagged'
                  ? 'bg-[#F7F5EF] dark:bg-[#1C222E] text-[#C4453B] dark:text-[#EF4444] shadow-sm border border-[#E5E1D8] dark:border-[#242B38]'
                  : 'text-[#5B6270] dark:text-[#8E97A8] hover:text-[#14171C] dark:hover:text-[#F0F4F8]'
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-[#C4453B] dark:text-[#EF4444]" />
              <span>FLAGGED CANDIDATE</span>
            </button>
          </div>
        </div>

        {/* Interactive Dropzone & Scan Control */}
        <div id="fraud-risk-score" className="card-elevated bg-[#FFFFFF] dark:bg-[#141820] text-[#14171C] dark:text-[#F0F4F8] p-8 sm:p-10 rounded-3xl mb-12 border border-[#E5E1D8] dark:border-[#242B38]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Drag & Drop Zone */}
            <div className="lg:col-span-7">
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative flex flex-col items-center justify-center p-9 rounded-2xl border-2 border-dashed transition-all duration-300 bg-[#FFFFFF] dark:bg-[#141820] ${
                  dragActive
                    ? 'border-[#2E86DE] dark:border-[#3B82F6] bg-[#2E86DE]/5 scale-[0.99]'
                    : 'border-[#E5E1D8] dark:border-[#242B38] hover:border-[#5B6270]'
                }`}
              >
                <div className="p-4 rounded-full bg-[#F7F5EF] dark:bg-[#1C222E] border border-[#E5E1D8] dark:border-[#242B38] mb-3.5">
                  <Upload className="w-6 h-6 text-[#2E86DE] dark:text-[#3B82F6]" />
                </div>
                <p className="font-display text-base font-bold text-[#14171C] dark:text-[#F0F4F8] mb-1">
                  {droppedFileName ? `Loaded: ${droppedFileName}` : `Drop Candidate Resume PDF Here`}
                </p>
                <p className="font-mono text-xs text-[#5B6270] dark:text-[#8E97A8]">
                  Target Profile: <strong className="text-[#14171C] dark:text-[#F0F4F8]">{profile.name} ({profile.role})</strong>
                </p>
              </div>
            </div>

            {/* Right: Trigger Analyze Button & Status */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start justify-center gap-5 text-center lg:text-left">
              <div className="flex flex-col">
                <span className="font-mono text-xs text-[#5B6270] dark:text-[#8E97A8] font-semibold uppercase">
                  SIMULATION PROFILE
                </span>
                <span className="font-display text-2xl font-bold text-[#14171C] dark:text-[#F0F4F8]">
                  {profile.name}
                </span>
                <span className="font-body text-xs text-[#5B6270] dark:text-[#8E97A8]">
                  {profile.role}
                </span>
              </div>

              <button
                ref={analyzeButtonRef}
                onClick={handleAnalyze}
                disabled={isScanning}
                data-cursor="ANALYZE"
                className={`group relative flex items-center justify-center gap-3 px-8 py-4.5 rounded-xl font-mono text-xs font-bold tracking-wider text-white shadow-lg transition-all duration-300 w-full sm:w-auto cursor-pointer ${
                  isScanning
                    ? 'bg-[#2E86DE] opacity-90 cursor-wait'
                    : 'bg-[#2E86DE] dark:bg-[#3B82F6] hover:bg-[#1D6FA5] dark:hover:bg-[#2563EB]'
                }`}
              >
                {isScanning ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span>RUNNING 5-STAGE PIPELINE...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>ANALYZE CANDIDATE</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Scan Animation Container (Active during 2.2s scan) */}
        {isScanning && (
          <div className="relative bg-[#14171C] text-white p-9 rounded-3xl mb-12 shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2E86DE] via-[#12925F] to-[#C4453B] animate-pulse" />
            <div className="flex flex-col items-center justify-center py-8">
              <div className="h-2 w-72 bg-[#5B6270]/30 rounded-full overflow-hidden mb-4">
                <div className="h-full bg-[#2E86DE] w-full animate-progress" />
              </div>
              <p className="font-mono text-xs text-[#2E86DE] tracking-widest uppercase font-semibold">
                CROSS-REFERENCING COMMIT GRAPH & PDF STREAM...
              </p>
            </div>
          </div>
        )}

        {/* Results Container (Rendered when isAnalyzed is true) */}
        {isAnalyzed && (
          <div className="card-elevated p-8 sm:p-10 rounded-3xl animate-fade-in">
            {/* Verdict Header & Score */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#E5E1D8] dark:border-[#242B38]">
              <div className="flex items-center gap-4">
                <div
                  className={`p-4 rounded-2xl border ${
                    profile.score > 50
                      ? 'bg-[#C4453B]/15 border-[#C4453B]/30 text-[#C4453B] dark:text-[#EF4444]'
                      : 'bg-[#12925F]/15 border-[#12925F]/30 text-[#12925F] dark:text-[#10B981]'
                  }`}
                >
                  {profile.score > 50 ? (
                    <ShieldAlert className="w-9 h-9" />
                  ) : (
                    <ShieldCheck className="w-9 h-9" />
                  )}
                </div>

                <div>
                  <span
                    className={`inline-block font-mono text-xs font-bold px-3 py-1 rounded-full mb-1.5 ${
                      profile.score > 50
                        ? 'bg-[#C4453B]/20 text-[#C4453B] dark:text-[#EF4444]'
                        : 'bg-[#12925F]/20 text-[#12925F] dark:text-[#10B981]'
                    }`}
                  >
                    {profile.verdictBadge}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#14171C] dark:text-[#F0F4F8]">
                    {profile.name} — Audit Summary
                  </h3>
                </div>
              </div>

              {/* Score Gauge */}
              <div id="fraud-risk-score" className="flex items-center gap-4 bg-[#F7F5EF] dark:bg-[#1C222E] border border-[#E5E1D8] dark:border-[#242B38] px-6 py-4 rounded-2xl">
                <div className="flex flex-col text-right">
                  <span className="font-mono text-[10px] text-[#5B6270] dark:text-[#8E97A8] uppercase font-bold">
                    FRAUD RISK SCORE
                  </span>
                  <span
                    className={`font-mono text-3xl sm:text-4xl font-bold ${
                      profile.score > 50 ? 'text-[#C4453B] dark:text-[#EF4444]' : 'text-[#12925F] dark:text-[#10B981]'
                    }`}
                  >
                    {profile.score} / 100
                  </span>
                </div>
              </div>
            </div>

            {/* AI Summary Banner */}
            <div className="my-7 p-5 rounded-xl bg-[#F7F5EF] dark:bg-[#1C222E] border border-[#E5E1D8] dark:border-[#242B38]">
              <p className="font-body text-sm text-[#14171C] dark:text-[#F0F4F8] leading-relaxed">
                <strong className="font-mono text-xs text-[#5B6270] dark:text-[#8E97A8] uppercase mr-2.5">VERDICT SYNTHESIS:</strong>
                {profile.summary}
              </p>
            </div>

            {/* 5-Stage Compact Verdict Rail */}
            <div className="space-y-4">
              <h4 className="font-mono text-xs font-bold text-[#5B6270] dark:text-[#8E97A8] uppercase tracking-wider">
                STAGE-BY-STAGE DISCOVERY TRAIL
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
                {profile.stages.map((stg) => (
                  <div
                    key={stg.id}
                    className={`p-5 rounded-2xl border flex flex-col justify-between transition-all duration-300 ${
                      stg.status === 'verified'
                        ? 'bg-[#12925F]/10 border-[#12925F]/30 text-[#12925F] dark:text-[#10B981]'
                        : stg.status === 'partial'
                        ? 'bg-[#C97A1D]/10 border-[#C97A1D]/30 text-[#C97A1D] dark:text-[#F59E0B]'
                        : 'bg-[#C4453B]/10 border-[#C4453B]/30 text-[#C4453B] dark:text-[#EF4444]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[10px] font-bold opacity-80 tracking-wide">
                        STAGE 0{stg.id}
                      </span>
                      {stg.iconType === 'check' && <CheckCircle2 className="w-5 h-5 text-[#12925F] dark:text-[#10B981]" />}
                      {stg.iconType === 'triangle' && <AlertTriangle className="w-5 h-5 text-[#C97A1D] dark:text-[#F59E0B]" />}
                      {stg.iconType === 'x' && <XCircle className="w-5 h-5 text-[#C4453B] dark:text-[#EF4444]" />}
                    </div>

                    <p className="font-display text-sm font-bold text-[#14171C] dark:text-[#F0F4F8] mb-1.5 line-clamp-2">
                      {stg.name}
                    </p>

                    <p className="font-body text-xs text-[#5B6270] dark:text-[#8E97A8] leading-relaxed">
                      {stg.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
