import React, { useState } from 'react';
import { Mail, MapPin, Linkedin, Copy, Check, Send, FileText, Radio } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactTerminalProps {
  onOpenCV: () => void;
}

export const ContactTerminal: React.FC<ContactTerminalProps> = ({ onOpenCV }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [messageDraft, setMessageDraft] = useState('');
  const [senderName, setSenderName] = useState('');
  const [transmissionSent, setTransmissionSent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSendTransmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageDraft.trim()) return;
    
    // Construct mailto link with encoded subject & body
    const subject = encodeURIComponent(`Senior E&I Opportunity // Inquiry from ${senderName || 'Engineering Leadership'}`);
    const body = encodeURIComponent(messageDraft);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    
    setTransmissionSent(true);
    setTimeout(() => setTransmissionSent(false), 4000);
  };

  return (
    <section
      id="contact"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-[#0A0B0D] relative overflow-hidden font-mono-data border-b border-[#00E5FF]/20"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-2">
          <h2 className="text-xs text-[#00E5FF] uppercase tracking-[0.2em] flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-[#00E5FF]" />
            [ 08 // DIRECT SIGNAL TRANSMISSION & COMMS ]
          </h2>
          <div className="h-px bg-[#00E5FF]/20 flex-1 max-w-xs" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
          <h3 className="font-display-title text-2xl sm:text-3xl font-light text-white tracking-tight font-sans">
            Initiate Contact & Engineering Review
          </h3>
          <span className="text-[10px] text-gray-400 opacity-70 uppercase tracking-widest">
            PROTOCOL: DIRECT TO MOHAMED UMRAN
          </span>
        </div>

        {/* Terminal Shell Container */}
        <div className="bg-[#0E0F12] border border-[#00E5FF]/30 shadow-2xl overflow-hidden">
          {/* Terminal Title Bar */}
          <div className="bg-[#0A0B0D] border-b border-[#00E5FF]/20 px-4 py-2.5 flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-[#00E5FF]" />
              <span className="text-white font-bold ml-1 text-[11px]">[COMMS.PORT // AUH-AIRSIDE-RELAY]</span>
            </div>
            <span className="text-[#00E5FF] text-[10px] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-ping" />
              READY FOR TRANSMISSION
            </span>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left Column: Direct Coordinates Readout */}
            <div className="md:col-span-6 space-y-4">
              <div className="space-y-0.5">
                <span className="text-[9px] text-[#00E5FF] uppercase tracking-widest block">
                  [CUSTODIAN IDENTIFIER]
                </span>
                <div className="text-lg font-light text-white font-sans">
                  {PERSONAL_INFO.name}
                </div>
                <div className="text-xs text-gray-400">
                  {PERSONAL_INFO.role}
                </div>
              </div>

              {/* Direct channels */}
              <div className="space-y-2 pt-1 text-xs">
                {/* Email item */}
                <div className="bg-[#0A0B0D] border border-white/5 hover:border-[#00E5FF]/40 p-3 flex items-center justify-between group transition-colors">
                  <div className="flex items-center space-x-3 truncate">
                    <Mail className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
                    <div className="truncate">
                      <span className="text-[9px] text-gray-500 block uppercase">PRIMARY DIRECT EMAIL</span>
                      <span className="text-gray-200 text-xs font-medium select-all">{PERSONAL_INFO.email}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1 text-gray-400 hover:text-[#00E5FF] transition-colors cursor-crosshair shrink-0 ml-2"
                    title="Copy Email Address"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#00E5FF]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Location item */}
                <div className="bg-[#0A0B0D] border border-white/5 p-3 flex items-center space-x-3">
                  <MapPin className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
                  <div>
                    <span className="text-[9px] text-gray-500 block uppercase">OPERATIONAL BASE</span>
                    <span className="text-gray-200 text-xs font-medium">{PERSONAL_INFO.location}</span>
                  </div>
                </div>

                {/* LinkedIn item */}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0A0B0D] border border-white/5 hover:border-[#00E5FF]/40 p-3 flex items-center justify-between text-gray-300 hover:text-[#00E5FF] transition-all group"
                >
                  <div className="flex items-center space-x-3">
                    <Linkedin className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
                    <div>
                      <span className="text-[9px] text-gray-500 block uppercase">PROFESSIONAL NETWORK</span>
                      <span className="text-gray-200 group-hover:text-[#00E5FF] text-xs font-medium">linkedin.com/in/mohamed-umran-ubedulla</span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500 group-hover:text-[#00E5FF]">››</span>
                </a>
              </div>

              {/* View CV action button */}
              <div className="pt-2">
                <button
                  id="contact-cv-button"
                  onClick={onOpenCV}
                  className="w-full flex items-center justify-center space-x-2 bg-[#0A0B0D] hover:bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/40 hover:border-[#00E5FF] py-2.5 text-xs font-bold transition-all cursor-crosshair shadow-[0_0_8px_rgba(0,229,255,0.15)]"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>[ VIEW FULL EXECUTIVE CV (PDF/PRINT) ]</span>
                </button>
              </div>
            </div>

            {/* Right Column: Direct Signal Message Dispatcher */}
            <div className="md:col-span-6 bg-[#0A0B0D] border border-white/5 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Send className="w-3 h-3 text-[#00E5FF]" />
                  [DISPATCH DIRECT MESSAGE]
                </span>
                <span className="text-[9px] text-gray-500">MAILTO PROTOCOL</span>
              </div>

              <form onSubmit={handleSendTransmission} className="space-y-2.5 text-xs">
                <div>
                  <label className="text-[9px] text-gray-400 uppercase tracking-wider block mb-1">
                    YOUR NAME / ORGANIZATION:
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. ADNOC / Engineering Recruiter / Technical Director"
                    className="w-full bg-[#0E0F12] border border-white/10 focus:border-[#00E5FF] focus:outline-none px-2.5 py-1.5 text-xs text-white placeholder-gray-600 font-sans"
                  />
                </div>

                <div>
                  <label className="text-[9px] text-gray-400 uppercase tracking-wider block mb-1">
                    TRANSMISSION MESSAGE:
                  </label>
                  <textarea
                    rows={4}
                    value={messageDraft}
                    onChange={(e) => setMessageDraft(e.target.value)}
                    placeholder="Describe role opportunity, technical inquiry, or leadership consultation..."
                    required
                    className="w-full bg-[#0E0F12] border border-white/10 focus:border-[#00E5FF] focus:outline-none px-2.5 py-1.5 text-xs text-white placeholder-gray-600 font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 bg-[#00E5FF] hover:bg-[#38BDF8] text-black py-2 font-bold text-xs transition-colors cursor-crosshair shadow-[0_0_12px_rgba(0,229,255,0.25)]"
                >
                  <Send className="w-3 h-3 text-black" />
                  <span>TRANSMIT DISPATCH VIA MAIL CLIENT</span>
                </button>

                {transmissionSent && (
                  <div className="text-[#00E5FF] text-[10px] text-center pt-1 animate-pulse">
                    ✓ Mail client initiated with encoded transmission payload.
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Terminal Footer Strip */}
          <div className="bg-[#0A0B0D] border-t border-white/5 px-6 py-2.5 flex flex-wrap items-center justify-between text-[10px] text-gray-500">
            <span>SYS.ID: MOHAMED-UMRAN-UBEDULLA-2026</span>
            <span>AIRSIDE CLEARANCE: VALID & ACTIVE</span>
            <span>ABU DHABI · UAE</span>
          </div>
        </div>
      </div>
    </section>
  );
};
