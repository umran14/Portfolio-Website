import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, MapPin } from 'lucide-react';
import { CAREER_TIMELINE } from '../data/portfolioData';

export const CareerTimeline: React.FC = () => {
  return (
    <section
      id="timeline"
      className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#00E5FF]/20 bg-[#0A0B0D] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-2">
          <h2 className="font-mono-data text-xs text-[#00E5FF] uppercase tracking-[0.2em] flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-[#00E5FF]" />
            [ 04 // PROFESSIONAL CHRONOLOGY & RECORD ]
          </h2>
          <div className="h-px bg-[#00E5FF]/20 flex-1 max-w-xs" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-10">
          <h3 className="font-display-title text-2xl sm:text-3xl font-light text-white tracking-tight">
            15+ Years Critical Infrastructure Track Record
          </h3>
          <span className="font-mono-data text-[10px] text-gray-400 opacity-70 uppercase tracking-widest">
            LOGS: 15 YRS TOTAL (11+ YRS AIRSIDE AVIATION)
          </span>
        </div>

        {/* Timeline Stream */}
        <div className="relative border-l border-[#00E5FF]/30 ml-3 sm:ml-6 space-y-8 pl-6 sm:pl-8">
          {CAREER_TIMELINE.map((entry, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative group"
            >
              {/* Timeline Marker Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-2 w-3.5 h-3.5 bg-[#0A0B0D] border border-[#00E5FF] flex items-center justify-center group-hover:scale-125 transition-transform">
                <div className="w-1.5 h-1.5 bg-[#00E5FF] shadow-[0_0_4px_#00E5FF]" />
              </div>

              {/* Card Container */}
              <div className="bg-[#0E0F12] border border-white/5 hover:border-[#00E5FF]/40 p-5 space-y-3.5 transition-colors cursor-crosshair font-mono-data">
                {/* Header: Period, Company, Location */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[#00E5FF] font-bold text-sm">
                      {entry.company}
                    </span>
                    <span className="text-gray-600">/</span>
                    <span className="text-xs text-white font-medium">
                      {entry.role}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3 text-[10px] text-gray-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#00E5FF]" />
                      {entry.location}
                    </span>
                    <span>·</span>
                    <span className="bg-[#0A0B0D] border border-white/10 text-gray-300 px-2 py-0.5 text-[10px]">
                      {entry.period} ({entry.yearsCount})
                    </span>
                  </div>
                </div>

                {/* Scope & Distillation */}
                <div className="space-y-1.5 font-sans">
                  <div className="text-[10px] font-mono-data text-gray-400 uppercase tracking-wider">
                    SCOPE: {entry.scope}
                  </div>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-light">
                    {entry.distillation}
                  </p>
                </div>

                {/* Key Verifiable Achievements (Distilled) */}
                <div className="space-y-1 pt-1">
                  {entry.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start space-x-2 text-xs text-gray-300 font-sans">
                      <span className="text-[#00E5FF] font-mono-data font-bold text-[11px]">›</span>
                      <span className="text-[11px] leading-relaxed">{ach}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies / Systems Used */}
                <div className="pt-2.5 border-t border-white/5 flex flex-wrap items-center gap-1.5 text-[9px]">
                  <span className="text-gray-500 uppercase tracking-wider">SYSTEMS:</span>
                  {entry.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 bg-white/5 border border-white/10 text-[9px] font-mono-data tracking-tighter uppercase text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

