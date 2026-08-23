import React from 'react';
import { Cpu, Sparkles, CheckCircle2 } from 'lucide-react';
import { AI_INITIATIVES } from '../data/portfolioData';

export const AIAngle: React.FC = () => {
  return (
    <section
      id="ai-angle"
      className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#00E5FF]/20 bg-[#0A0B0D] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-2">
          <h2 className="font-mono-data text-xs text-[#00E5FF] uppercase tracking-[0.2em] flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-[#00E5FF]" />
            [ 06 // THE MODERNIZATION VECTOR · APPLIED AI & TELEMETRY ]
          </h2>
          <div className="h-px bg-[#00E5FF]/20 flex-1 max-w-xs" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-8">
          <div className="lg:col-span-8 space-y-3">
            <h3 className="font-display-title text-2xl sm:text-3xl font-light text-white tracking-tight">
              Bridging Industrial Ground-Truth with AI Automation
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-light">
              This is not an academic pivot or buzzword theory. This is applying machine learning and generative architectures to solve concrete operational friction points — turning decades of physical instrumentation experience into automated diagnostic tools.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#0E0F12] border border-[#00E5FF]/30 p-4 font-mono-data text-xs text-gray-400 space-y-1.5">
            <div className="text-[#00E5FF] font-bold flex items-center gap-1.5 text-[10px]">
              <Sparkles className="w-3.5 h-3.5 text-[#00E5FF]" />
              [OPERATIONAL PHILOSOPHY]
            </div>
            <p className="text-gray-300 text-xs font-sans leading-relaxed">
              "AI does not replace the engineer with a meter in the field; it amplifies his ability to catch anomalous trends 30 days before an alarm trips."
            </p>
          </div>
        </div>

        {/* AI Workflow Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono-data">
          {AI_INITIATIVES.map((tool, idx) => (
            <div
              key={tool.id}
              className="bg-[#0E0F12] border border-white/5 hover:border-[#00E5FF]/40 p-5 flex flex-col justify-between space-y-4 transition-colors cursor-crosshair group"
            >
              <div className="space-y-3">
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-gray-500">[AI-SYS-0{idx + 1}]</span>
                  <span className="text-[9px] bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-[#00E5FF] px-2 py-0.5 font-bold">
                    {tool.status}
                  </span>
                </div>

                {/* Title */}
                <h4 className="font-sans font-medium text-sm sm:text-base text-white group-hover:text-[#00E5FF] transition-colors leading-snug">
                  {tool.title}
                </h4>

                {/* Purpose */}
                <p className="font-sans text-xs text-gray-300 leading-relaxed font-light">
                  {tool.purpose}
                </p>

                {/* Architecture Technical Note */}
                <div className="bg-[#0A0B0D] border border-white/5 p-2.5 text-[10px] text-gray-400 space-y-0.5">
                  <span className="text-[9px] text-[#00E5FF] block uppercase tracking-wider">
                    TECHNICAL ARCHITECTURE:
                  </span>
                  <span className="font-sans text-gray-300 text-xs">{tool.architecture}</span>
                </div>
              </div>

              {/* Impact & Tags */}
              <div className="space-y-2.5 pt-2.5 border-t border-white/5">
                <div className="text-[11px] text-gray-300 flex items-start gap-1.5 font-sans">
                  <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#00E5FF]" />
                  <span>{tool.impact}</span>
                </div>

                <div className="flex flex-wrap gap-1 pt-1">
                  {tool.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 bg-white/5 border border-white/10 text-[9px] font-mono-data tracking-tighter uppercase text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

