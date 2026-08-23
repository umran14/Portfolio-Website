import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, FileText, Activity, Terminal, Shield, Zap } from 'lucide-react';
import { PERSONAL_INFO, CORE_METRICS } from '../data/portfolioData';

interface HeroProps {
  onOpenCV: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCV }) => {
  const [activeTelemetryTab, setActiveTelemetryTab] = useState<'OVERVIEW' | 'PLC' | 'ATG' | 'SAFETY'>('OVERVIEW');

  // Animated ticking counter simulation
  const [uptimeSeconds, setUptimeSeconds] = useState(358249000); // 11+ years in seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setUptimeSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-center pt-8 pb-14 px-4 sm:px-6 lg:px-8 border-b border-[#00E5FF]/20 bg-industrial-grid overflow-hidden"
    >
      {/* Background ambient lighting accents */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-[#00E5FF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[30rem] h-[30rem] bg-[#00E5FF]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Technical Data Grid Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-[#00E5FF]/15 border border-[#00E5FF]/30">
          
          {/* Left Column (3 Cols): System Overview Specs */}
          <div className="lg:col-span-3 bg-[#0A0B0D] p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h2 className="font-mono-data text-[11px] text-[#00E5FF] uppercase tracking-[0.2em]">
                [ 01 // OVERVIEW ]
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-gray-400">
                Electrical & Instrumentation specialist bridging heavy critical industrial engineering with modern AI-driven predictive maintenance. 11+ years sustaining Abu Dhabi aviation fuel infrastructure.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#00E5FF]/10">
              <div className="space-y-1">
                <div className="text-[10px] font-mono-data opacity-40 uppercase tracking-widest text-gray-300">
                  Core Specialization
                </div>
                <div className="text-xs sm:text-sm font-medium text-white">
                  Aviation Fuel Depot Systems
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-mono-data opacity-40 uppercase tracking-widest text-gray-300">
                  Primary Facility
                </div>
                <div className="text-xs sm:text-sm font-medium text-white">
                  Zayed Intl Airport (AUH)
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-mono-data opacity-40 uppercase tracking-widest text-gray-300">
                  Strategic Focus
                </div>
                <div className="text-xs sm:text-sm text-[#00E5FF] font-medium font-mono-data">
                  AI-Integrated Industrial Workflows
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#00E5FF]/10">
              <div className="grid grid-cols-2 gap-3 font-mono-data">
                <div className="p-2.5 bg-[#0E0F12] border border-[#00E5FF]/20">
                  <div className="text-2xl font-light text-white leading-none">11+</div>
                  <div className="text-[9px] opacity-50 uppercase mt-1 text-gray-400">Years Exp.</div>
                </div>
                <div className="p-2.5 bg-[#0E0F12] border border-[#00E5FF]/20">
                  <div className="text-2xl font-light text-[#00E5FF] leading-none">04</div>
                  <div className="text-[9px] opacity-50 uppercase mt-1 text-gray-400">Major Depots</div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Column (5 Cols): Main Identity & Core Lead */}
          <div className="lg:col-span-5 bg-[#0A0B0D] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#0E0F12] border border-[#00E5FF]/30 text-[10px] font-mono-data text-[#00E5FF]">
                <span className="w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_6px_#00E5FF]" />
                <span>ADNOC DISTRIBUTION · CRITICAL INFRASTRUCTURE</span>
              </div>

              <div>
                <h1 className="font-display-title text-3xl sm:text-5xl font-light tracking-tight text-white uppercase leading-[1.08]">
                  Mohamed <br />
                  <span className="font-bold text-white">Umran Ubedulla</span>
                </h1>
                <p className="mt-2 text-sm sm:text-base font-mono-data text-[#00E5FF] font-medium tracking-wide">
                  Senior E&I Infrastructure Lead · Electrical Maintenance Specialist
                </p>
              </div>

              <div className="border-l-2 border-[#00E5FF] pl-3.5 py-1">
                <p className="text-sm sm:text-base font-display-title text-gray-200 italic leading-snug">
                  "{PERSONAL_INFO.headline}"
                </p>
              </div>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                Direct technical custodianship across electrical power, automation, SCADA, and safety instrumentation for Abu Dhabi’s premier commercial and military aviation fuel depot infrastructure.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#00E5FF]/10">
              <a
                href="#signature-project"
                id="hero-view-work-cta"
                className="flex items-center space-x-2 bg-[#00E5FF] hover:bg-[#38BDF8] text-black px-4 py-2.5 font-mono-data text-xs font-bold tracking-wider transition-all cursor-crosshair shadow-[0_0_12px_rgba(0,229,255,0.25)]"
              >
                <span>[ VIEW THE WORK ]</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <button
                id="hero-cv-cta"
                onClick={onOpenCV}
                className="flex items-center space-x-2 bg-[#0E0F12] hover:bg-[#00E5FF]/20 text-white border border-[#00E5FF]/40 hover:border-[#00E5FF] px-4 py-2.5 font-mono-data text-xs font-semibold tracking-wider transition-all cursor-crosshair"
              >
                <FileText className="w-3.5 h-3.5 text-[#00E5FF]" />
                <span>[ EXECUTIVE CV ]</span>
              </button>

              <a
                href="#contact"
                className="flex items-center space-x-1 text-gray-400 hover:text-[#00E5FF] px-2 py-2 font-mono-data text-xs tracking-wider transition-colors cursor-crosshair"
              >
                <span>SIGNAL TRANSMISSION ›</span>
              </a>
            </div>
          </div>

          {/* Right Column (4 Cols): HMI Telemetry & Live Monitor */}
          <div className="lg:col-span-4 bg-[#0A0B0D] p-6 sm:p-7 flex flex-col justify-between space-y-4">
            <div>
              {/* Telemetry Header */}
              <div className="flex items-center justify-between border-b border-[#00E5FF]/20 pb-3 mb-3 font-mono-data text-xs">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-3.5 h-3.5 text-[#00E5FF]" />
                  <span className="text-white font-bold text-[11px]">HMI TELEMETRY MONITOR</span>
                </div>
                <span className="text-[#00E5FF] text-[10px] flex items-center gap-1.5 font-mono-data">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_6px_#00E5FF]" />
                  LIVE STREAM
                </span>
              </div>

              {/* Quick Telemetry Tabs */}
              <div className="grid grid-cols-4 gap-1 bg-[#0E0F12] p-1 border border-[#00E5FF]/20 mb-3 font-mono-data text-[10px]">
                {(['OVERVIEW', 'PLC', 'ATG', 'SAFETY'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTelemetryTab(tab)}
                    className={`py-1 text-center transition-all cursor-crosshair ${
                      activeTelemetryTab === tab
                        ? 'bg-[#00E5FF] text-black font-bold'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Active Tab Readout Content */}
              <div className="font-mono-data text-xs space-y-2 min-h-[175px]">
                {activeTelemetryTab === 'OVERVIEW' && (
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5 hover:border-[#00E5FF]/40 transition-colors">
                      <span className="text-gray-400 text-[11px]">LIFETIME UPTIME</span>
                      <span className="text-[#00E5FF] font-bold">11 YRS 4 MO+</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5 hover:border-[#00E5FF]/40 transition-colors">
                      <span className="text-gray-400 text-[11px]">PRIMARY HUB</span>
                      <span className="text-gray-200 text-[11px]">ZAYED INTL AIRPORT</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5 hover:border-[#00E5FF]/40 transition-colors">
                      <span className="text-gray-400 text-[11px]">AUDIT COMPLIANCE</span>
                      <span className="text-[#00E5FF] font-bold">100% JIG 1 / JIG 2</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5 hover:border-[#00E5FF]/40 transition-colors">
                      <span className="text-gray-400 text-[11px]">RUNTIME SECONDS</span>
                      <span className="text-gray-200 text-[11px]">{uptimeSeconds.toLocaleString()} s</span>
                    </div>
                  </div>
                )}

                {activeTelemetryTab === 'PLC' && (
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5">
                      <span className="text-gray-400 text-[11px]">CONTROLLER PAIR</span>
                      <span className="text-white text-[11px] font-bold">SIEMENS S7-400H</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5">
                      <span className="text-gray-400 text-[11px]">BUS ARCHITECTURE</span>
                      <span className="text-gray-300 text-[10px]">PROFINET MRP RING</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5">
                      <span className="text-gray-400 text-[11px]">SCADA SYSTEM</span>
                      <span className="text-[#00E5FF] text-[11px]">SIMATIC PCS7 / WinCC</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5">
                      <span className="text-gray-400 text-[11px]">ACTIVE I/O POINTS</span>
                      <span className="text-white text-[11px] font-bold">3,800+ MONITORED</span>
                    </div>
                  </div>
                )}

                {activeTelemetryTab === 'ATG' && (
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5">
                      <span className="text-gray-400 text-[11px]">TANK GAUGING</span>
                      <span className="text-white text-[11px] font-bold">EMERSON ROSEMOUNT</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5">
                      <span className="text-gray-400 text-[11px]">RADAR PRECISION</span>
                      <span className="text-[#00E5FF] text-[11px] font-bold">± 0.5 MM (5900S)</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5">
                      <span className="text-gray-400 text-[11px]">STORAGE VOLUME</span>
                      <span className="text-gray-300 text-[11px]">45,000+ M³ JET A-1</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5">
                      <span className="text-gray-400 text-[11px]">OVERFILL SAFETY</span>
                      <span className="text-white text-[11px]">API 2350 HARDWIRED</span>
                    </div>
                  </div>
                )}

                {activeTelemetryTab === 'SAFETY' && (
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5">
                      <span className="text-gray-400 text-[11px]">ROTORK PAKSCAN</span>
                      <span className="text-[#00E5FF] text-[11px] font-bold">120+ IQ3 LOOPS</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5">
                      <span className="text-gray-400 text-[11px]">FIRE & GAS DELUGE</span>
                      <span className="text-white text-[11px]">UV/IR & CATALYTIC GAS</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5">
                      <span className="text-gray-400 text-[11px]">CATHODIC PROT.</span>
                      <span className="text-gray-300 text-[11px]">-850 mV (ICCP)</span>
                    </div>
                    <div className="flex justify-between items-center bg-[#0E0F12] p-2 border border-white/5">
                      <span className="text-gray-400 text-[11px]">AREA CLASSIFICATION</span>
                      <span className="text-[#00E5FF] text-[11px]">ZONE 0/1 ATEX/IECEx</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Diagnostic Footer Bar */}
            <div className="pt-3 border-t border-[#00E5FF]/20 flex items-center justify-between text-[10px] font-mono-data text-gray-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]" />
                TELEMETRY ENCRYPTED
              </span>
              <span className="text-[#00E5FF]">LAT 24.4330° N / LON 54.6511° E</span>
            </div>
          </div>
        </div>

        {/* Data Grid Metrics Strip */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#00E5FF]/20 border border-[#00E5FF]/30">
          {CORE_METRICS.map((metric, idx) => (
            <div
              key={idx}
              className="bg-[#0A0B0D] p-4 transition-colors hover:bg-[#0E0F12] cursor-crosshair group"
            >
              <div className="text-[10px] font-mono-data text-gray-400 tracking-wider mb-1 flex items-center justify-between">
                <span>{metric.label}</span>
                <span className="text-[#00E5FF] font-mono-data">[0{idx + 1}]</span>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="font-display-title text-2xl sm:text-3xl font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                  {metric.value}
                </span>
                <span className="text-xs font-mono-data text-[#00E5FF]/80 font-medium">
                  {metric.unit}
                </span>
              </div>
              <div className="mt-2 text-[11px] text-gray-400 font-mono-data border-t border-white/5 pt-2">
                {metric.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

