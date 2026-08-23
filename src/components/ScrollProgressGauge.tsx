import React, { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';

export const ScrollProgressGauge: React.FC = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const currentScroll = window.scrollY;
      const percent = Math.min(100, Math.max(0, Math.round((currentScroll / totalHeight) * 100)));
      setScrollPercentage(percent);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const strokeDashoffset = 100 - scrollPercentage;

  return (
    <div
      id="scroll-progress-gauge"
      className="fixed bottom-4 right-4 z-40 hidden md:flex items-center space-x-2.5 bg-[#0E0F12]/95 border border-[#00E5FF]/30 px-3 py-1.5 shadow-[0_0_15px_rgba(0,229,255,0.15)] backdrop-blur-md font-mono-data text-xs"
    >
      {/* Dial Graphic */}
      <div className="relative w-6 h-6 flex items-center justify-center">
        <svg className="w-6 h-6 -rotate-90" viewBox="0 0 36 36">
          {/* Background circle */}
          <path
            className="text-white/10"
            strokeWidth="3"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          {/* Active progress dial */}
          <path
            className="text-[#00E5FF] transition-all duration-150"
            strokeDasharray="100, 100"
            strokeDashoffset={strokeDashoffset}
            strokeWidth="3"
            strokeLinecap="round"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>
        <span className="absolute text-[8px] font-bold text-white">
          {scrollPercentage}%
        </span>
      </div>

      {/* Telemetry label */}
      <div className="flex flex-col text-[9px] leading-tight pr-0.5">
        <span className="text-gray-500 uppercase flex items-center gap-1">
          <Activity className="w-2.5 h-2.5 text-[#00E5FF]" />
          HMI DEPTH
        </span>
        <span className="text-white font-medium">
          {scrollPercentage < 20
            ? 'OVERVIEW'
            : scrollPercentage < 45
            ? 'ZAYED AIRPORT'
            : scrollPercentage < 70
            ? 'SYSTEMS'
            : scrollPercentage < 88
            ? 'TIMELINE'
            : 'CONTACT'}
        </span>
      </div>
    </div>
  );
};

