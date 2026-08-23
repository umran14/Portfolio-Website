import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, ShieldCheck, Cpu } from 'lucide-react';

interface DiagnosticBootSequenceProps {
  onComplete: () => void;
}

export const DiagnosticBootSequence: React.FC<DiagnosticBootSequenceProps> = ({ onComplete }) => {
  const [bootStep, setBootStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    'INITIALIZING LOW-LEVEL HARDWARE BUS...',
    'CHECKING SIEMENS S7-400H REDUNDANCY CHANNELS [OK]',
    'POLLING EMERSON DELTAV TANK GAUGING TELEMETRY (45,000 M³)...',
    'VERIFYING 120+ ROTORK IQ3 PAKSCAN ACTUATOR LOOPS...',
    'SYNCING JIG 1/2 AVIATION FUEL QUALITY PROTOCOLS...',
    'DIAGNOSTIC COMPLETE: ALL SAFETY & E&I SYSTEMS NOMINAL.',
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 4;
      });
    }, 40);

    const stepInterval = setInterval(() => {
      setBootStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 380);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 2400);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
      clearTimeout(completeTimer);
    };
  }, [onComplete, steps.length]);

  return (
    <AnimatePresence>
      <motion.div
        id="diagnostic-boot-screen"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        className="fixed inset-0 z-50 bg-[#0A0B0D] flex flex-col items-center justify-center p-6 text-gray-300 font-mono-data select-none"
      >
        <div className="w-full max-w-xl border border-[#00E5FF]/40 bg-[#0E0F12] p-6 shadow-2xl relative overflow-hidden">
          {/* Header bar */}
          <div className="flex items-center justify-between border-b border-[#00E5FF]/20 pb-3 mb-4 text-xs">
            <div className="flex items-center space-x-2 text-[#00E5FF] font-semibold">
              <Terminal className="w-4 h-4 text-[#00E5FF]" />
              <span>[ SYS.DIAGNOSTICS // AUH-DEPOT-BOOT ]</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-500">
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 bg-[#00E5FF] animate-pulse inline-block shadow-[0_0_6px_#00E5FF]" />
                <span className="text-[#00E5FF] text-[10px]">ONLINE</span>
              </span>
              <span className="text-[10px]">REV 4.19</span>
            </div>
          </div>

          {/* Diagnostic stream */}
          <div className="space-y-2 text-xs text-gray-400 min-h-[140px]">
            {steps.slice(0, bootStep + 1).map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-start space-x-2"
              >
                <span className="text-[#00E5FF] font-bold">›</span>
                <span className={idx === bootStep ? 'text-white font-medium' : 'text-gray-400'}>
                  {step}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Progress Bar & Telemetry */}
          <div className="mt-6 pt-4 border-t border-white/5">
            <div className="flex justify-between items-center text-xs mb-2">
              <span className="text-gray-400 flex items-center gap-1.5 text-[11px]">
                <Cpu className="w-3.5 h-3.5 text-[#00E5FF]" />
                CALIBRATING SYSTEM METRICS
              </span>
              <span className="text-[#00E5FF] font-bold">{Math.min(progress, 100)}%</span>
            </div>
            <div className="h-1.5 w-full bg-[#0A0B0D] overflow-hidden border border-white/10">
              <div
                className="h-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF] transition-all duration-75"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
          </div>

          {/* Footer & Skip CTA */}
          <div className="mt-5 flex items-center justify-between text-[11px] text-gray-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00E5FF]" />
              <span className="text-[10px]">FACILITY: ZAYED INTL AIRPORT FUEL DEPOT</span>
            </div>
            <button
              id="skip-boot-btn"
              onClick={onComplete}
              className="text-gray-400 hover:text-[#00E5FF] underline underline-offset-4 cursor-crosshair transition-colors text-[10px]"
            >
              [ SKIP DIAGNOSTIC (ESC) ]
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

