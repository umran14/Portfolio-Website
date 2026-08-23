import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plane, ShieldAlert, Activity, CheckCircle, Layers } from 'lucide-react';
import { SIGNATURE_PROJECT } from '../data/portfolioData';

export const SignatureProject: React.FC = () => {
  const [selectedSystemIndex, setSelectedSystemIndex] = useState(0);
  const activeSystem = SIGNATURE_PROJECT.systemsIntegrated[selectedSystemIndex];

  return (
    <section
      id="signature-project"
      className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#00E5FF]/20 bg-[#0A0B0D] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Marker */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <h2 className="font-mono-data text-xs text-[#00E5FF] uppercase tracking-[0.2em] flex items-center gap-1.5">
              <Plane className="w-3.5 h-3.5 text-[#00E5FF]" />
              [ 02 // SIGNATURE CASE STUDY · COMMISSIONING ]
            </h2>
            <div className="h-px bg-[#00E5FF]/20 flex-1 max-w-xs" />
          </div>
          <span className="font-mono-data text-[10px] text-gray-400 opacity-60 hidden sm:inline uppercase tracking-widest">
            REF: ZAYED_INTL_AIRPORT // PRJ-AUH-AFDS-01
          </span>
        </div>

        {/* Project Header Banner - Data Grid Style */}
        <div className="bg-[#0A0B0D] border border-[#00E5FF]/30 mb-8 relative">
          <div className="h-1 bg-[#00E5FF]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-[#00E5FF]/10">
            <div className="lg:col-span-8 bg-[#0A0B0D] p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 font-mono-data text-xs text-gray-400">
                <span className="bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30 px-2 py-0.5 font-bold text-[10px]">
                  [{SIGNATURE_PROJECT.status}]
                </span>
                <span>·</span>
                <span className="text-white">{SIGNATURE_PROJECT.client}</span>
                <span>·</span>
                <span className="text-gray-400">{SIGNATURE_PROJECT.yearSpan}</span>
              </div>

              <h3 className="font-display-title text-2xl sm:text-4xl font-light text-white tracking-tight uppercase leading-tight">
                New Aviation Fuel Depot <br />
                <span className="text-[#00E5FF] font-normal text-xl sm:text-2xl">Zayed International Airport (AUH)</span>
              </h3>

              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-light">
                {SIGNATURE_PROJECT.overview}
              </p>
            </div>

            {/* Metrics Breakdown Grid */}
            <div className="lg:col-span-4 bg-[#0E0F12] p-6 grid grid-cols-2 gap-3 font-mono-data">
              {SIGNATURE_PROJECT.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="bg-[#0A0B0D] border border-[#00E5FF]/20 p-3 flex flex-col justify-between"
                >
                  <span className="text-[9px] text-gray-400 uppercase tracking-wider">
                    {metric.label}
                  </span>
                  <div className="mt-2">
                    <span className="font-display-title text-xl font-bold text-[#00E5FF]">
                      {metric.value}
                    </span>
                    <span className="block text-[9px] text-gray-400 mt-0.5">
                      {metric.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Deep Dive Engineering Grid: Interactive Systems Involved & Outcomes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-[#00E5FF]/15 border border-[#00E5FF]/30">
          {/* Left Column: Systems Selector & Interactive Telemetry Readout */}
          <div className="lg:col-span-7 bg-[#0A0B0D] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#00E5FF]/20 pb-3">
              <h4 className="font-mono-data text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#00E5FF]" />
                [SYSTEMS INTEGRATED & COMMISSIONED]
              </h4>
              <span className="text-[10px] font-mono-data text-[#00E5FF] opacity-80">
                [TAG: SELECT ARCHITECTURE]
              </span>
            </div>

            {/* System Node Selector Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SIGNATURE_PROJECT.systemsIntegrated.map((sys, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedSystemIndex(idx)}
                  className={`text-left p-2.5 border font-mono-data text-xs transition-all cursor-crosshair ${
                    selectedSystemIndex === idx
                      ? 'bg-[#00E5FF]/10 border-[#00E5FF] text-[#00E5FF] font-bold shadow-[0_0_8px_rgba(0,229,255,0.3)]'
                      : 'bg-[#0E0F12] border-white/5 text-gray-400 hover:text-white hover:border-[#00E5FF]/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] text-gray-500">SYS-0{idx + 1}</span>
                    {selectedSystemIndex === idx && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_4px_#00E5FF]" />
                    )}
                  </div>
                  <div className="truncate text-[11px]">{sys.system}</div>
                </button>
              ))}
            </div>

            {/* Active System Detailed Inspection Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSystemIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="bg-[#0E0F12] border border-[#00E5FF]/30 p-5 space-y-3 font-mono-data"
              >
                <div className="flex items-center justify-between border-b border-[#00E5FF]/20 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <Activity className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span className="text-xs font-bold text-white uppercase">
                      {activeSystem.system}
                    </span>
                  </div>
                  <span className="text-[10px] bg-[#0A0B0D] border border-[#00E5FF]/30 text-[#00E5FF] px-2 py-0.5">
                    {activeSystem.standard}
                  </span>
                </div>

                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-sans font-light">
                  {activeSystem.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3 text-[10px] text-gray-400 border-t border-white/5">
                  <span className="flex items-center gap-1 text-[#00E5FF]">
                    <CheckCircle className="w-3 h-3 text-[#00E5FF]" />
                    100% Commissioning Pass
                  </span>
                  <span>·</span>
                  <span>Site Authority: Mohamed Umran Ubedulla</span>
                  <span>·</span>
                  <span className="text-[#00E5FF]/80">JIG 1/2 Audited</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Challenge & Scope Box */}
            <div className="bg-[#0E0F12] border border-[#00E5FF]/20 p-4 space-y-1.5">
              <div className="text-[10px] font-mono-data text-[#00E5FF] font-semibold uppercase flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                [MISSION-CRITICAL CHALLENGE & DEFENSE]
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                {SIGNATURE_PROJECT.challenge}
              </p>
            </div>
          </div>

          {/* Right Column: Outcomes & Impact Case Study Box */}
          <div className="lg:col-span-5 bg-[#0A0B0D] p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#00E5FF]/20 pb-3">
                <h4 className="font-mono-data text-xs font-bold text-[#00E5FF] uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#00E5FF]" />
                  [VERIFIED OPERATIONAL OUTCOMES]
                </h4>
                <span className="text-[9px] font-mono-data text-gray-400 opacity-60">AUDIT PROVEN</span>
              </div>

              <div className="space-y-2.5">
                {SIGNATURE_PROJECT.keyOutcomes.map((outcome, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-3 bg-[#0E0F12] border border-white/5 hover:border-[#00E5FF]/30 p-3 transition-colors cursor-crosshair"
                  >
                    <span className="font-mono-data text-xs text-[#00E5FF] font-bold mt-0.5">
                      0{idx + 1}
                    </span>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans">
                      {outcome}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Verification Footer Badge */}
            <div className="p-3.5 bg-[#0E0F12] border border-[#00E5FF]/20 font-mono-data text-xs text-gray-400 space-y-1">
              <div className="flex items-center justify-between text-gray-300 text-[11px]">
                <span className="opacity-60">GOVERNING STANDARD:</span>
                <span className="text-[#00E5FF] font-bold">JIG 1 & ADNOC DEP</span>
              </div>
              <div className="flex items-center justify-between text-gray-500 text-[10px]">
                <span>FACILITY RUNTIME:</span>
                <span>24/7/365 UNINTERRUPTED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

