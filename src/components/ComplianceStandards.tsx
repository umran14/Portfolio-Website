import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Award, FileCheck } from 'lucide-react';
import { COMPLIANCE_STANDARDS } from '../data/portfolioData';
import { ComplianceStandard } from '../types';

export const ComplianceStandards: React.FC = () => {
  const [activeStandard, setActiveStandard] = useState<ComplianceStandard | null>(COMPLIANCE_STANDARDS[0]);

  return (
    <section
      id="compliance"
      className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#00E5FF]/20 bg-[#0A0B0D] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-2">
          <h2 className="font-mono-data text-xs text-[#00E5FF] uppercase tracking-[0.2em] flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-[#00E5FF]" />
            [ 05 // GOVERNING COMPLIANCE & SAFETY STANDARDS ]
          </h2>
          <div className="h-px bg-[#00E5FF]/20 flex-1 max-w-xs" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
          <h3 className="font-display-title text-2xl sm:text-3xl font-light text-white tracking-tight">
            Aviation Quality Assurance & Hazardous Area Rigor
          </h3>
          <span className="font-mono-data text-[10px] text-[#00E5FF] flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#00E5FF]" />
            [AUDIT: ZERO CRITICAL LTI RECORD]
          </span>
        </div>

        {/* Compact Certification Badge Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-4">
          {COMPLIANCE_STANDARDS.map((std, idx) => {
            const isSelected = activeStandard?.code === std.code;
            return (
              <button
                key={idx}
                onClick={() => setActiveStandard(std)}
                className={`text-left p-3.5 border transition-all cursor-crosshair font-mono-data ${
                  isSelected
                    ? 'bg-[#0E0F12] border-[#00E5FF] shadow-[0_0_8px_rgba(0,229,255,0.25)]'
                    : 'bg-[#0A0B0D] border-white/5 hover:border-[#00E5FF]/40 hover:bg-[#0E0F12]'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-[#00E5FF]">
                    [{std.code}]
                  </span>
                  <span className="text-[9px] bg-[#0A0B0D] border border-white/10 text-gray-400 px-1.5 py-0.5">
                    {std.category}
                  </span>
                </div>

                <div className="font-sans text-xs font-medium text-white line-clamp-1 mb-1">
                  {std.title}
                </div>

                <div className="text-[10px] text-gray-500 font-mono-data">
                  ISSUER: {std.issuer}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Standard Expanded Telemetry Box */}
        {activeStandard && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStandard.code}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="bg-[#0E0F12] border border-[#00E5FF]/30 p-5 font-mono-data space-y-3 shadow-xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#00E5FF]/20 pb-2.5">
                <div className="flex items-center space-x-2">
                  <FileCheck className="w-3.5 h-3.5 text-[#00E5FF]" />
                  <span className="text-xs font-bold text-white uppercase">
                    {activeStandard.code} — {activeStandard.title}
                  </span>
                </div>
                <span className="text-[10px] text-[#00E5FF]">
                  ISSUER: {activeStandard.issuer}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
                <div>
                  <span className="font-mono-data text-[9px] text-gray-400 uppercase tracking-wider block mb-1">
                    STANDARDS FRAMEWORK:
                  </span>
                  <p className="text-gray-300 leading-relaxed font-light text-xs">
                    {activeStandard.description}
                  </p>
                </div>

                <div>
                  <span className="font-mono-data text-[9px] text-[#00E5FF] uppercase tracking-wider block mb-1">
                    APPLIED AIRSIDE AUTHORITY:
                  </span>
                  <p className="text-gray-300 leading-relaxed font-light bg-[#0A0B0D] p-2.5 border border-[#00E5FF]/20 text-xs">
                    {activeStandard.relevance}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
};

