import React from 'react';
import { GraduationCap, Award, BookOpen, CheckCircle } from 'lucide-react';
import { EDUCATION_CREDENTIALS, CERTIFICATIONS_LIST } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#00E5FF]/20 bg-[#0A0B0D] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-2">
          <h2 className="font-mono-data text-xs text-[#00E5FF] uppercase tracking-[0.2em] flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5 text-[#00E5FF]" />
            [ 07 // ACADEMIC FOUNDATION & SPECIALIZED CREDENTIALS ]
          </h2>
          <div className="h-px bg-[#00E5FF]/20 flex-1 max-w-xs" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
          <h3 className="font-display-title text-2xl sm:text-3xl font-light text-white tracking-tight">
            Formal Engineering Degrees & OEM Accreditations
          </h3>
          <span className="font-mono-data text-[10px] text-gray-400 opacity-70 uppercase tracking-widest">
            ANNA UNIVERSITY · CAMBRIDGE ESOL · ADNOC
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Formal Degrees & Languages */}
          <div className="lg:col-span-6 space-y-3">
            <h4 className="font-mono-data text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-2">
              <BookOpen className="w-3.5 h-3.5 text-[#00E5FF]" />
              [UNIVERSITY & LANGUAGE CREDENTIALS]
            </h4>

            {EDUCATION_CREDENTIALS.map((edu, idx) => (
              <div
                key={idx}
                className="bg-[#0E0F12] border border-white/5 hover:border-[#00E5FF]/40 p-4 font-mono-data space-y-1.5 transition-colors cursor-crosshair"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[#00E5FF] font-medium text-xs sm:text-sm font-sans">
                    {edu.degree}
                  </span>
                  <span className="text-[10px] text-gray-400 bg-[#0A0B0D] border border-white/10 px-2 py-0.5">
                    {edu.period}
                  </span>
                </div>

                <div className="text-xs text-white font-medium">
                  {edu.institution}
                </div>

                <p className="text-xs text-gray-400 leading-relaxed font-sans font-light pt-1">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>

          {/* Right Column: OEM & Industrial Accreditations */}
          <div className="lg:col-span-6 space-y-3">
            <h4 className="font-mono-data text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-2">
              <Award className="w-3.5 h-3.5 text-[#00E5FF]" />
              [SPECIALIZED INDUSTRIAL LICENSES & COMPETENCIES]
            </h4>

            <div className="bg-[#0E0F12] border border-white/5 p-4 font-mono-data space-y-2.5">
              {CERTIFICATIONS_LIST.map((cert, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-2.5 pb-2 border-b border-white/5 last:border-0 last:pb-0 text-xs text-gray-300 font-sans"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-[#00E5FF] mt-0.5 shrink-0" />
                  <span className="font-light leading-relaxed">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

