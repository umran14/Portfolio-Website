import React from 'react';
import { Cpu, Zap, Radio, ShieldCheck } from 'lucide-react';

export const ThesisAbout: React.FC = () => {
  return (
    <section
      id="about"
      className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#00E5FF]/20 bg-[#0A0B0D] relative overflow-hidden"
    >
      {/* Background technical watermark */}
      <div className="absolute top-0 right-0 p-6 font-mono-data text-[80px] font-bold text-white/[0.02] select-none pointer-events-none">
        E&I.SPEC
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header with Data Grid Tag */}
        <div className="flex items-center space-x-3 mb-8">
          <h2 className="font-mono-data text-xs text-[#00E5FF] uppercase tracking-[0.2em]">
            [ 01 // PROFESSIONAL THESIS & LEADERSHIP ]
          </h2>
          <div className="h-px bg-[#00E5FF]/20 flex-1 max-w-xs" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-[#00E5FF]/15 border border-[#00E5FF]/30">
          {/* Left Main Statement (7 Cols) */}
          <div className="lg:col-span-7 bg-[#0A0B0D] p-6 sm:p-8 space-y-6">
            <h3 className="font-display-title text-2xl sm:text-3xl font-light text-white tracking-tight leading-snug">
              Engineering critical infrastructure where <span className="text-[#00E5FF] font-normal">zero failure</span> is the only acceptable tolerance.
            </h3>

            <div className="space-y-4 text-gray-400 text-xs sm:text-sm leading-relaxed font-light">
              <p>
                Over <strong className="text-white font-medium">11+ years at ADNOC Distribution</strong>, I have served as the frontline and supervisory authority for the Electrical, Instrumentation, and Automation systems that power the United Arab Emirates’ most vital aviation fuel storage and airside delivery networks.
              </p>
              <p>
                My operational domain spans the entire industrial lifecycle: from the multi-megawatt high and medium voltage switchgear and transformer substations to distributed Siemens Simatic PCS7 PLC clusters, Emerson DeltaV automatic tank gauging, and over 120+ intelligent ROTORK IQ3 motorized valve actuators operating under severe desert thermal envelopes.
              </p>
              <p>
                Beyond fixed plant facilities, I hold direct responsibility for specialized mobile aviation fueling assets — hydrant dispensers, refuellers, deadman interlocks, and pressure control systems — conducting rigorous independent quality and electrical safety inspections across commercial and military aviation fuel depots.
              </p>
            </div>

            {/* Strategic Trajectory & AI Bridge */}
            <div className="p-5 bg-[#0E0F12] border border-[#00E5FF]/30 space-y-2.5">
              <div className="flex items-center gap-2 font-mono-data text-xs text-[#00E5FF] font-semibold uppercase">
                <Cpu className="w-4 h-4 text-[#00E5FF]" />
                <span>The Senior Engineering & Modernization Mandate</span>
              </div>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                As I step into senior and supervisory leadership roles, my core differentiator is bridging decades of ground-truth physical engineering with modern artificial intelligence. By integrating predictive actuator analytics, automated telemetry parsing, and internal technical RAG agents directly into daily maintenance workflows, I transform legacy maintenance from reactive firefighting into calculated, predictive reliability.
              </p>
            </div>
          </div>

          {/* Right Column: Engineering Pillars & Operational Footprint (5 Cols) */}
          <div className="lg:col-span-5 bg-[#0A0B0D] p-6 sm:p-8 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              {/* Operational Card 1 */}
              <div className="bg-[#0E0F12] border border-white/5 hover:border-[#00E5FF]/40 p-4 transition-colors cursor-crosshair space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-data text-[10px] text-[#00E5FF] font-bold uppercase tracking-wider">
                    [DOMAIN 01] BULK DEPOT INFRASTRUCTURE
                  </span>
                  <span className="text-[9px] font-mono-data text-[#00E5FF]">[TAG: ACTIVE]</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-mono-data">
                  Bulk storage tank farms (45,000+ m³), pump stations, ESD matrix, F&G optical flame arrays, ICCP cathodic protection, and Emerson Rosemount ATG.
                </p>
              </div>

              {/* Operational Card 2 */}
              <div className="bg-[#0E0F12] border border-white/5 hover:border-[#00E5FF]/40 p-4 transition-colors cursor-crosshair space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-data text-[10px] text-[#00E5FF] font-bold uppercase tracking-wider">
                    [DOMAIN 02] AIRSIDE HYDRANT & MOBILE FLEET
                  </span>
                  <span className="text-[9px] font-mono-data text-[#00E5FF]">[TAG: ACTIVE]</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-mono-data">
                  140+ airside hydrant valve pits, jet fuellers, dispenser carts, electronic deadman timers, secondary breakaway couplers, and fuel filtration skids.
                </p>
              </div>

              {/* Operational Card 3 */}
              <div className="bg-[#0E0F12] border border-white/5 hover:border-[#00E5FF]/40 p-4 transition-colors cursor-crosshair space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-data text-[10px] text-[#00E5FF] font-bold uppercase tracking-wider">
                    [DOMAIN 03] AUDIT & SAFETY AUTHORITY
                  </span>
                  <span className="text-[9px] font-mono-data text-[#00E5FF]">[TAG: ACTIVE]</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-mono-data">
                  Authorized PTW custodian, JIG 1/2 compliance defense, hazardous area ATEX/IECEx inspections, and military depot quality assurances.
                </p>
              </div>
            </div>

            {/* Quick Summary Pill Bar */}
            <div className="pt-4 border-t border-[#00E5FF]/10 font-mono-data text-xs flex flex-wrap gap-1.5">
              <span className="px-2 py-1 bg-white/5 border border-white/10 text-[9px] font-mono-data tracking-tighter uppercase text-gray-300">
                Siemens PCS7 S7-400H
              </span>
              <span className="px-2 py-1 bg-white/5 border border-white/10 text-[9px] font-mono-data tracking-tighter uppercase text-gray-300">
                Emerson DeltaV / ATG
              </span>
              <span className="px-2 py-1 bg-white/5 border border-white/10 text-[9px] font-mono-data tracking-tighter uppercase text-gray-300">
                ROTORK IQ3 Pakscan
              </span>
              <span className="px-2 py-1 bg-white/5 border border-white/10 text-[9px] font-mono-data tracking-tighter uppercase text-gray-300">
                11kV Substation
              </span>
              <span className="px-2 py-1 bg-white/5 border border-white/10 text-[9px] font-mono-data tracking-tighter uppercase text-gray-300">
                JIG 1 & JIG 2
              </span>
              <span className="px-2 py-1 bg-white/5 border border-white/10 text-[9px] font-mono-data tracking-tighter uppercase text-gray-300">
                SAP Fiori PM
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

