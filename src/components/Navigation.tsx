import React, { useState, useEffect } from 'react';
import { FileText, Menu, X, Radio } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavigationProps {
  onOpenCV: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenCV }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [timeGST, setTimeGST] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const updateClock = () => {
      // UAE Gulf Standard Time (UTC+4)
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Dubai',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      };
      setTimeGST(now.toLocaleTimeString('en-US', options) + ' GST');
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { num: '01', label: 'OVERVIEW', href: '#about' },
    { num: '02', label: 'ZAYED DEPOT', href: '#signature-project' },
    { num: '03', label: 'DOMAIN', href: '#systems' },
    { num: '04', label: 'TIMELINE', href: '#timeline' },
    { num: '05', label: 'COMPLIANCE', href: '#compliance' },
    { num: '06', label: 'AI APPLIED', href: '#ai-angle' },
    { num: '07', label: 'CONTACT', href: '#contact' },
  ];

  return (
    <header
      id="main-navigation"
      className={`sticky top-0 left-0 right-0 z-40 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#0E0F12]/95 backdrop-blur-md border-[#00E5FF]/30 py-2.5 shadow-lg shadow-[#00E5FF]/5'
          : 'bg-[#0A0B0D]/90 backdrop-blur-sm py-3.5 border-[#00E5FF]/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand & Callsign */}
        <a href="#" className="flex items-center space-x-3 group cursor-crosshair">
          <div className="w-8 h-8 rounded-none border border-[#00E5FF]/50 bg-[#00E5FF]/10 flex items-center justify-center text-[#00E5FF] font-mono-data text-xs font-bold group-hover:border-[#00E5FF] group-hover:shadow-[0_0_8px_#00E5FF] transition-all">
            MU
          </div>
          <div className="flex flex-col">
            <span className="font-display-title font-bold text-sm tracking-wider text-white uppercase group-hover:text-[#00E5FF] transition-colors">
              MOHAMED UMRAN UBEDULLA
            </span>
            <div className="flex items-center gap-2 text-[10px] font-mono-data text-gray-400">
              <span className="text-[#00E5FF] font-medium">E&I INFRASTRUCTURE LEAD</span>
              <span>·</span>
              <span className="text-gray-500">ADNOC DISTRIBUTION</span>
            </div>
          </div>
        </a>

        {/* Live Telemetry Station Status Readout (Desktop) */}
        <div className="hidden xl:flex items-center space-x-5 border-x border-[#00E5FF]/20 px-5 font-mono-data text-[11px] text-gray-400">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
            <span className="text-white font-medium">STATUS: OPERATIONAL</span>
          </div>
          <div className="flex items-center space-x-1.5 text-gray-400">
            <Radio className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span>AUH // {timeGST || 'LIVE'}</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-4 font-mono-data text-[11px]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-gray-400 hover:text-[#00E5FF] tracking-wider transition-colors py-1 px-1.5 border-b border-transparent hover:border-[#00E5FF] cursor-crosshair"
            >
              <span className="text-[#00E5FF]/60 text-[9px] mr-1">[{link.num}]</span>
              {link.label}
            </a>
          ))}

          {/* CV Button */}
          <button
            id="nav-cv-button"
            onClick={onOpenCV}
            className="flex items-center space-x-1.5 bg-[#0E0F12] hover:bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/40 hover:border-[#00E5FF] px-3 py-1 rounded-none transition-all duration-200 cursor-crosshair font-semibold text-[11px]"
          >
            <FileText className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span>[ CV.DOSSIER ]</span>
          </button>
        </nav>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center space-x-3">
          <button
            onClick={onOpenCV}
            className="text-xs font-mono-data bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/40 px-2.5 py-1"
          >
            CV
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-gray-400 hover:text-white border border-[#00E5FF]/20 bg-[#0E0F12]"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#00E5FF]" /> : <Menu className="w-5 h-5 text-[#00E5FF]" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0E0F12] border-b border-[#00E5FF]/30 px-4 pt-3 pb-6 space-y-2.5 font-mono-data text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-[#00E5FF]/20 text-[10px] text-gray-400">
            <span className="flex items-center gap-1.5 text-[#00E5FF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_6px_#00E5FF]" />
              SYS.STATUS: OPERATIONAL (AUH)
            </span>
            <span>{timeGST}</span>
          </div>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-2 text-gray-300 hover:text-[#00E5FF] border-b border-white/5"
            >
              <span>{link.label}</span>
              <span className="text-[#00E5FF] text-[10px]">[{link.num} // ACTIVE]</span>
            </a>
          ))}
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCV();
              }}
              className="w-full flex items-center justify-center space-x-2 bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/40 py-2 font-semibold text-xs cursor-crosshair"
            >
              <FileText className="w-4 h-4" />
              <span>[ 00 // VIEW EXECUTIVE CV ]</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

