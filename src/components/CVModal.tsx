import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO, CAREER_TIMELINE, EDUCATION_CREDENTIALS, CERTIFICATIONS_LIST } from '../data/portfolioData';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 print:p-0 print:bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="bg-[#0E0F12] print:bg-white text-gray-200 print:text-black border border-[#00E5FF]/40 print:border-none w-full max-w-4xl shadow-2xl overflow-hidden my-auto font-mono-data"
        >
          {/* Top Modal Controls (Hidden in Print) */}
          <div className="bg-[#0A0B0D] print:hidden border-b border-[#00E5FF]/20 px-5 py-3 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2 text-[#00E5FF] font-bold">
              <ShieldCheck className="w-4 h-4 text-[#00E5FF]" />
              <span>[ EXECUTIVE CV // MOHAMED UMRAN UBEDULLA ]</span>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePrint}
                className="flex items-center space-x-1.5 bg-[#0E0F12] hover:bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/40 px-3 py-1 text-xs transition-colors cursor-crosshair shadow-[0_0_6px_rgba(0,229,255,0.15)]"
              >
                <Printer className="w-3.5 h-3.5 text-[#00E5FF]" />
                <span>PRINT / SAVE PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-1 text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-crosshair"
                aria-label="Close CV modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Document Body */}
          <div className="p-6 sm:p-8 font-sans space-y-6 max-h-[85vh] print:max-h-none overflow-y-auto print:overflow-visible text-sm print:text-xs">
            {/* Header / Contact Info */}
            <div className="border-b border-white/10 print:border-gray-300 pb-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-light font-display-title text-white print:text-black uppercase tracking-tight">
                    {PERSONAL_INFO.name}
                  </h1>
                  <p className="text-[#00E5FF] print:text-cyan-800 font-medium text-sm font-mono-data">
                    {PERSONAL_INFO.role} · Aviation Fuel Depot Systems Specialist
                  </p>
                </div>
                <div className="text-xs font-mono-data text-gray-400 print:text-gray-700 space-y-0.5 text-left sm:text-right">
                  <div>{PERSONAL_INFO.location}</div>
                  <div>{PERSONAL_INFO.email}</div>
                  <div>ADNOC Airside Authorized</div>
                </div>
              </div>

              <p className="text-gray-300 print:text-gray-800 leading-relaxed font-light text-xs sm:text-sm pt-1">
                Accomplished Electrical & Instrumentation (E&I) Specialist with 11+ years of dedicated technical custodianship over high-consequence aviation fuel depot automation, SCADA, power distribution, and safety systems at ADNOC Distribution. Recognized for maintaining 99.98% infrastructure uptime, leading the commissioning of the New Aviation Fuel Depot at Zayed International Airport, enforcing JIG 1/2 compliance, and proactively pioneering AI-driven predictive maintenance workflows.
              </p>
            </div>

            {/* Core Competencies Matrix */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-bold font-mono-data uppercase tracking-wider text-[#00E5FF] print:text-cyan-900 border-b border-white/10 print:border-gray-300 pb-1">
                [ CORE TECHNICAL COMPETENCIES & DOMAINS ]
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 font-mono-data text-xs">
                <div className="bg-[#0A0B0D] print:bg-gray-100 p-2.5 border border-white/5 print:border-gray-300">
                  <strong className="block text-white print:text-black text-[11px]">[Automation & SCADA]</strong>
                  <span className="text-gray-400 print:text-gray-700 text-[10px]">Siemens Simatic PCS7 S7-400H/F, WinCC, Emerson DeltaV, Profibus DP/PA, Profinet MRP.</span>
                </div>
                <div className="bg-[#0A0B0D] print:bg-gray-100 p-2.5 border border-white/5 print:border-gray-300">
                  <strong className="block text-white print:text-black text-[11px]">[Tank Gauging & Valves]</strong>
                  <span className="text-gray-400 print:text-gray-700 text-[10px]">Rosemount 5900S Radar ATG, TankMaster, ROTORK IQ3 Actuators, Pakscan P3 Loop.</span>
                </div>
                <div className="bg-[#0A0B0D] print:bg-gray-100 p-2.5 border border-white/5 print:border-gray-300">
                  <strong className="block text-white print:text-black text-[11px]">[Power & Electrical]</strong>
                  <span className="text-gray-400 print:text-gray-700 text-[10px]">11kV/3.3kV/415V Switchgears, Transformers, ABB VFDs, MCCs, Online Dual UPS, Earth Pits.</span>
                </div>
                <div className="bg-[#0A0B0D] print:bg-gray-100 p-2.5 border border-white/5 print:border-gray-300">
                  <strong className="block text-white print:text-black text-[11px]">[Safety & Protection]</strong>
                  <span className="text-gray-400 print:text-gray-700 text-[10px]">F&G Optical UV/IR, Deluge Automation, ICCP Cathodic Protection, PAGA, Ex-Proof CCTV.</span>
                </div>
                <div className="bg-[#0A0B0D] print:bg-gray-100 p-2.5 border border-white/5 print:border-gray-300">
                  <strong className="block text-white print:text-black text-[11px]">[Aviation Refueling]</strong>
                  <span className="text-gray-400 print:text-gray-700 text-[10px]">Hydrant Dispensers, Jet Fuellers, Deadman Timers, Pressure Control Valves, EI 1540/1581.</span>
                </div>
                <div className="bg-[#0A0B0D] print:bg-gray-100 p-2.5 border border-white/5 print:border-gray-300">
                  <strong className="block text-white print:text-black text-[11px]">[Governance & AI]</strong>
                  <span className="text-gray-400 print:text-gray-700 text-[10px]">JIG Standards, ADNOC DEP, SAP Fiori PM, PTW Custodian, ATEX/IECEx, Applied Maintenance AI.</span>
                </div>
              </div>
            </div>

            {/* Professional Experience */}
            <div className="space-y-4">
              <h2 className="text-xs font-bold font-mono-data uppercase tracking-wider text-[#00E5FF] print:text-cyan-900 border-b border-white/10 print:border-gray-300 pb-1">
                [ PROFESSIONAL EXPERIENCE & TRACK RECORD ]
              </h2>

              {CAREER_TIMELINE.map((exp, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 font-mono-data">
                    <div>
                      <span className="font-bold text-xs sm:text-sm text-white print:text-black font-sans">
                        {exp.role}
                      </span>
                      <span className="text-gray-400 print:text-gray-700 font-medium"> — {exp.company}</span>
                    </div>
                    <span className="text-[11px] text-[#00E5FF] print:text-cyan-800 font-medium">
                      {exp.period} ({exp.yearsCount}) · {exp.location}
                    </span>
                  </div>

                  <p className="text-gray-300 print:text-gray-800 text-xs font-light italic">
                    {exp.distillation}
                  </p>

                  <ul className="space-y-0.5 text-xs text-gray-400 print:text-gray-700 list-disc list-inside">
                    {exp.achievements.map((ach, aIdx) => (
                      <li key={aIdx}>{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Academic Education & Key Certifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-white/10 print:border-gray-300">
              <div className="space-y-2">
                <h2 className="text-xs font-bold font-mono-data uppercase tracking-wider text-[#00E5FF] print:text-cyan-900">
                  [ EDUCATION ]
                </h2>
                {EDUCATION_CREDENTIALS.map((edu, idx) => (
                  <div key={idx} className="text-xs space-y-0.5 font-mono-data">
                    <div className="font-medium text-white print:text-black">{edu.degree}</div>
                    <div className="text-gray-400 print:text-gray-700 text-[11px]">{edu.institution} ({edu.period})</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <h2 className="text-xs font-bold font-mono-data uppercase tracking-wider text-[#00E5FF] print:text-cyan-900">
                  [ LICENSES & CERTIFICATIONS ]
                </h2>
                <ul className="space-y-1 text-xs text-gray-300 print:text-gray-700 font-mono-data">
                  {CERTIFICATIONS_LIST.map((cert, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 text-[11px]">
                      <span className="text-[#00E5FF] font-bold">›</span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

