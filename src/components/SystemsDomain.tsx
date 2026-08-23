import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Zap, Terminal, CheckCircle2, ChevronRight, Filter } from 'lucide-react';
import { TECHNICAL_DOMAINS } from '../data/portfolioData';
import { SystemNode } from '../types';

export const SystemsDomain: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<SystemNode>(TECHNICAL_DOMAINS[0]);
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Automation & SCADA', 'Power & Electrical', 'Valves & Actuation', 'Safety & Instrumentation', 'Aviation Fueling'];

  const filteredNodes = filterCategory === 'ALL'
    ? TECHNICAL_DOMAINS
    : TECHNICAL_DOMAINS.filter((n) => n.category === filterCategory);

  return (
    <section
      id="systems"
      className="py-16 px-4 sm:px-6 lg:px-8 border-b border-[#00E5FF]/20 bg-[#0A0B0D] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h2 className="font-mono-data text-xs text-[#00E5FF] uppercase tracking-[0.2em] flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-[#00E5FF]" />
                [ 03 // SCADA & INDUSTRIAL INSTRUMENTATION MATRIX ]
              </h2>
              <div className="h-px bg-[#00E5FF]/20 flex-1 max-w-xs" />
            </div>
            <h3 className="font-display-title text-2xl sm:text-3xl font-light text-white tracking-tight">
              SCADA & Field Automation Infrastructure
            </h3>
          </div>

          <div className="font-mono-data text-xs text-gray-300 bg-[#0E0F12] border border-[#00E5FF]/30 px-3 py-1.5 self-start sm:self-auto flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse shadow-[0_0_4px_#00E5FF]" />
            <span className="text-[10px] tracking-wider">[HMI NODE INSPECTOR: ACTIVE]</span>
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="flex flex-wrap items-center gap-1.5 mb-6 font-mono-data text-xs">
          <span className="text-gray-400 opacity-70 flex items-center gap-1 mr-2 text-[10px]">
            <Filter className="w-3 h-3 text-[#00E5FF]" />
            FILTER:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-2.5 py-1 text-[10px] uppercase font-mono-data transition-all cursor-crosshair border ${
                filterCategory === cat
                  ? 'bg-[#00E5FF] text-black border-[#00E5FF] font-bold shadow-[0_0_8px_rgba(0,229,255,0.25)]'
                  : 'bg-[#0E0F12] text-gray-400 border-white/10 hover:border-[#00E5FF]/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Matrix Grid: Left Node Selector / Right Detailed HMI Tag Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Node Matrix (Left 6 Columns) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filteredNodes.map((node) => {
              const isSelected = selectedNode.id === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`p-3.5 border transition-all cursor-crosshair relative font-mono-data ${
                    isSelected
                      ? 'bg-[#0E0F12] border-[#00E5FF] shadow-[0_0_10px_rgba(0,229,255,0.25)]'
                      : 'bg-[#0A0B0D] border-white/5 hover:border-[#00E5FF]/40 hover:bg-[#0E0F12]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-[#00E5FF] font-bold">
                      [{node.tag}]
                    </span>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 border ${
                        node.status === 'CRITICAL'
                          ? 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                          : 'bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30'
                      }`}
                    >
                      {node.status}
                    </span>
                  </div>

                  <h4 className="font-bold text-xs text-white mb-1 leading-snug">
                    {node.name}
                  </h4>

                  <div className="text-[9px] text-gray-400 uppercase tracking-wider mb-2">
                    {node.category}
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-gray-400 pt-2 border-t border-white/5">
                    <span className="truncate max-w-[170px] text-gray-500 text-[9px]">
                      {node.keyProtocols[0]}
                    </span>
                    <ChevronRight
                      className={`w-3 h-3 transition-transform ${
                        isSelected ? 'text-[#00E5FF] translate-x-1' : 'text-gray-600'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed HMI Inspector Console (Right 6 Columns) */}
          <div className="lg:col-span-6 sticky top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="bg-[#0E0F12] border border-[#00E5FF]/30 p-6 font-mono-data space-y-4 shadow-xl relative"
              >
                {/* HMI Screen Header */}
                <div className="flex items-center justify-between border-b border-[#00E5FF]/20 pb-3 text-xs">
                  <div className="flex items-center space-x-2">
                    <Terminal className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span className="text-white font-bold text-[11px]">
                      HMI TAG READOUT: {selectedNode.tag}
                    </span>
                  </div>
                  <span className="text-gray-400 text-[10px] uppercase">
                    CAT: {selectedNode.category}
                  </span>
                </div>

                {/* Node Title & Description */}
                <div>
                  <h4 className="font-display-title text-xl font-normal text-white mb-2 font-sans">
                    {selectedNode.name}
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans font-light">
                    {selectedNode.description}
                  </p>
                </div>

                {/* Highlight Quote Box */}
                <div className="bg-[#0A0B0D] border-l-2 border-[#00E5FF] p-3 text-xs text-gray-300 italic font-sans">
                  "{selectedNode.highlight}"
                </div>

                {/* Technical Specifications */}
                <div>
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Zap className="w-3 h-3 text-[#00E5FF]" />
                    ENGINEERING ARCHITECTURE & SPECS:
                  </div>
                  <ul className="space-y-1 text-xs text-gray-300">
                    {selectedNode.specifications.map((spec, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <span className="text-[#00E5FF] font-bold">›</span>
                        <span className="font-sans text-[11px]">{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Protocols & Field Diagnostic Tools */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#00E5FF]/20">
                  <div>
                    <span className="text-[9px] text-gray-400 uppercase tracking-wider block mb-1.5">
                      COMMUNICATION PROTOCOLS:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {selectedNode.keyProtocols.map((proto, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-white/5 border border-white/10 text-[9px] font-mono-data tracking-tighter uppercase text-gray-300"
                        >
                          {proto}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] text-gray-400 uppercase tracking-wider block mb-1.5">
                      TESTING / FIELD EQUIPMENT:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {selectedNode.toolsEquipment.map((tool, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-[9px] font-mono-data tracking-tighter uppercase text-[#00E5FF]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Tag & Operational Authority */}
                <div className="pt-3 flex items-center justify-between text-[10px] text-gray-500 border-t border-white/5">
                  <span className="flex items-center gap-1 text-[#00E5FF]">
                    <CheckCircle2 className="w-3 h-3 text-[#00E5FF]" />
                    AUTONOMOUS INSPECTION READY
                  </span>
                  <span>DEPOT CUSTODIAN</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

