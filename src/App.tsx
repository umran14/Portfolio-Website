import React, { useState } from 'react';
import { DiagnosticBootSequence } from './components/DiagnosticBootSequence';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressGauge } from './components/ScrollProgressGauge';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ThesisAbout } from './components/ThesisAbout';
import { SignatureProject } from './components/SignatureProject';
import { SystemsDomain } from './components/SystemsDomain';
import { CareerTimeline } from './components/CareerTimeline';
import { ComplianceStandards } from './components/ComplianceStandards';
import { AIAngle } from './components/AIAngle';
import { Education } from './components/Education';
import { ContactTerminal } from './components/ContactTerminal';
import { CVModal } from './components/CVModal';
import { PERSONAL_INFO } from './data/portfolioData';
import { ArrowUp } from 'lucide-react';

export default function App() {
  const [bootSequenceActive, setBootSequenceActive] = useState(true);
  const [isCVOpen, setIsCVOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#0A0B0D] text-[#E4E3E0] font-sans selection:bg-[#00E5FF] selection:text-black overflow-x-hidden">
      {/* Top Telemetry Header Bar */}
      <div className="h-9 sm:h-10 border-b border-[#00E5FF]/20 flex items-center justify-between px-4 sm:px-6 bg-[#0E0F12] text-[#E4E3E0] z-50 relative font-mono-data text-[10px] tracking-widest uppercase">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
            <span className="text-[#E4E3E0] opacity-80">SYS.STATUS: OPERATIONAL</span>
          </div>
          <div className="h-3 w-[1px] bg-[#00E5FF]/20" />
          <span className="hidden sm:inline text-gray-400 opacity-60">UPTIME: 11 YRS 4 MO</span>
        </div>
        <div className="flex items-center gap-4 text-gray-400 opacity-70">
          <span className="hidden md:inline text-[#00E5FF]/80">REF: AD-09-EI-22</span>
          <span>LOC: ABU DHABI // 24.4539° N, 54.3773° E</span>
        </div>
      </div>

      {/* 2-3 Second Cinematic Diagnostic Boot Sequence */}
      {bootSequenceActive && (
        <DiagnosticBootSequence onComplete={() => setBootSequenceActive(false)} />
      )}

      {/* Industrial Precision Custom Cursor */}
      <CustomCursor />

      {/* Dial-style Scroll Depth Indicator */}
      <ScrollProgressGauge />

      {/* Main Top Navigation Instrument */}
      <Navigation onOpenCV={() => setIsCVOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative">
        <Hero onOpenCV={() => setIsCVOpen(true)} />
        <ThesisAbout />
        <SignatureProject />
        <SystemsDomain />
        <CareerTimeline />
        <ComplianceStandards />
        <AIAngle />
        <Education />
        <ContactTerminal onOpenCV={() => setIsCVOpen(true)} />
      </main>

      {/* Technical Dashboard Data Grid Footer */}
      <footer className="border-t border-[#00E5FF]/20 bg-[#0A0B0D] py-6 px-4 sm:px-6 lg:px-8 font-mono-data text-xs text-gray-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
            <span className="text-white font-medium">
              {PERSONAL_INFO.name} — <span className="text-[#00E5FF]">{PERSONAL_INFO.callsign}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[10px] tracking-wider uppercase opacity-75 text-center">
            <span>ENGINEERED FOR EXCELLENCE</span>
            <div className="w-28 sm:w-36 h-1.5 bg-[#00E5FF]/10 relative rounded-none overflow-hidden border border-[#00E5FF]/20">
              <div className="absolute left-0 top-0 h-full w-[85%] bg-[#00E5FF]" />
            </div>
            <span className="text-[#00E5FF]">85% LOAD REF</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[10px] opacity-50 uppercase tracking-widest">
              © 2024 UBEDULLA // AD-09-EI-22
            </span>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1.5 text-gray-300 hover:text-[#00E5FF] px-2.5 py-1 rounded-none border border-[#00E5FF]/30 hover:border-[#00E5FF] bg-[#0E0F12] transition-colors cursor-crosshair text-[10px]"
            >
              <ArrowUp className="w-3 h-3 text-[#00E5FF]" />
              <span>TOP</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Executive CV Modal */}
      <CVModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />
    </div>
  );
}
