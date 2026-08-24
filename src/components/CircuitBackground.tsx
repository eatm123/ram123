import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Cpu, Zap, Activity, Eye, Layers } from 'lucide-react';
import elecPcbBg from '../assets/images/elec_pcb_bg_1787034752463.jpg';
import powerGridBg from '../assets/images/power_grid_bg_1787034764815.jpg';
import circuitSchematicBg from '../assets/images/circuit_schematic_bg_1787034780418.jpg';

export type ElectricalBgMode = 'blend' | 'pcb' | 'power-grid' | 'schematic';

export const CircuitBackground: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const [bgMode, setBgMode] = useState<ElectricalBgMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('shlok_ee_bg_mode') as ElectricalBgMode;
      if (saved && ['blend', 'pcb', 'power-grid', 'schematic'].includes(saved)) {
        return saved;
      }
    }
    return 'blend';
  });

  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('shlok_ee_bg_mode', bgMode);
    }
  }, [bgMode]);

  return (
    <>
      <div 
        id="circuit-background-layer"
        className={`fixed inset-0 pointer-events-none z-0 transition-colors duration-500 overflow-hidden ${
          isDark ? 'circuit-grid-dark' : 'circuit-grid-light'
        }`}
        aria-hidden="true"
      >
        {/* Electrical PCB Wallpaper Layer */}
        {(bgMode === 'blend' || bgMode === 'pcb') && (
          <div 
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
            style={{
              backgroundImage: `url(${elecPcbBg})`,
              opacity: isDark ? (bgMode === 'pcb' ? 0.32 : 0.18) : (bgMode === 'pcb' ? 0.12 : 0.07),
              mixBlendMode: isDark ? 'screen' : 'multiply',
              filter: isDark ? 'contrast(1.2) brightness(0.9)' : 'contrast(1.1) brightness(1.1)',
            }}
          />
        )}

        {/* High-Voltage Substation / Power Grid Wallpaper Layer */}
        {(bgMode === 'blend' || bgMode === 'power-grid') && (
          <div 
            className="absolute inset-0 bg-cover bg-top transition-opacity duration-1000"
            style={{
              backgroundImage: `url(${powerGridBg})`,
              opacity: isDark ? (bgMode === 'power-grid' ? 0.28 : 0.14) : (bgMode === 'power-grid' ? 0.10 : 0.05),
              mixBlendMode: isDark ? 'screen' : 'multiply',
              filter: isDark ? 'saturate(1.2)' : 'none',
            }}
          />
        )}

        {/* Circuit Schematic Blueprint Layer */}
        {(bgMode === 'schematic') && (
          <div 
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
            style={{
              backgroundImage: `url(${circuitSchematicBg})`,
              opacity: isDark ? 0.30 : 0.10,
              mixBlendMode: isDark ? 'screen' : 'multiply',
            }}
          />
        )}

        {/* Subtle Ambient Radial Glows */}
        <div className={`absolute top-0 left-1/4 w-[36rem] h-[36rem] rounded-full blur-3xl opacity-25 pointer-events-none transition-all duration-700 ${
          isDark ? 'bg-cyan-500/20' : 'bg-sky-400/20'
        }`} />
        <div className={`absolute top-1/2 right-10 w-[32rem] h-[32rem] rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-700 ${
          isDark ? 'bg-blue-600/20' : 'bg-cyan-300/25'
        }`} />
        <div className={`absolute bottom-10 left-10 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-700 ${
          isDark ? 'bg-indigo-500/15' : 'bg-blue-300/15'
        }`} />

        {/* Gradient Mask to keep text crisp and readable */}
        <div 
          className={`absolute inset-0 pointer-events-none ${
            isDark 
              ? 'bg-gradient-to-b from-[#030712]/70 via-[#030712]/40 to-[#030712]/80' 
              : 'bg-gradient-to-b from-slate-50/75 via-slate-50/50 to-slate-50/80'
          }`} 
        />

        {/* Decorative SVG Circuit Traces & Electrical Signals */}
        <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="trace-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isDark ? "#06b6d4" : "#0284c7"} stopOpacity="0.8" />
              <stop offset="100%" stopColor={isDark ? "#3b82f6" : "#0ea5e9"} stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="trace-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={isDark ? "#38bdf8" : "#0284c7"} stopOpacity="0.7" />
              <stop offset="100%" stopColor={isDark ? "#818cf8" : "#38bdf8"} stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Top Left Corner Schematic Line */}
          <path
            d="M0,80 L180,80 L230,130 L450,130 L490,170 L600,170"
            fill="none"
            stroke="url(#trace-grad-1)"
            strokeWidth="1.5"
            className="animate-signal"
          />
          <circle cx="180" cy="80" r="3" fill={isDark ? "#38bdf8" : "#0284c7"} />
          <circle cx="450" cy="130" r="3" fill={isDark ? "#38bdf8" : "#0284c7"} />
          <circle cx="600" cy="170" r="4" fill={isDark ? "#22d3ee" : "#0ea5e9"} />

          {/* Right Side Bus Line */}
          <path
            d="M1200,40 L1100,140 L1100,320 L1020,400 L1020,600"
            fill="none"
            stroke="url(#trace-grad-2)"
            strokeWidth="1.5"
          />
          <circle cx="1100" cy="140" r="3.5" fill={isDark ? "#38bdf8" : "#0284c7"} />
          <circle cx="1020" cy="400" r="3.5" fill={isDark ? "#38bdf8" : "#0284c7"} />

          {/* Bottom Trace */}
          <path
            d="M100,900 L300,900 L360,960 L700,960"
            fill="none"
            stroke="url(#trace-grad-1)"
            strokeWidth="1.5"
            className="animate-signal"
          />
        </svg>
      </div>

      {/* Floating Electrical Wallpaper Theme Selector Pill */}
      <div className="fixed bottom-5 right-5 z-40">
        <div className="relative">
          {showControls && (
            <div 
              className={`absolute bottom-12 right-0 mb-2 p-2 rounded-2xl border backdrop-blur-xl shadow-2xl transition-all duration-300 w-56 flex flex-col gap-1 ${
                isDark 
                  ? 'bg-slate-900/95 border-cyan-500/30 text-white shadow-cyan-950/50' 
                  : 'bg-white/95 border-sky-200 text-slate-800 shadow-slate-400/30'
              }`}
            >
              <div className="px-2 py-1 text-[11px] font-mono text-cyan-400 uppercase tracking-wider flex items-center justify-between border-b border-slate-700/40 pb-1.5 mb-1">
                <span>Electrical Background</span>
                <span className="text-[10px] text-slate-400">4 Modes</span>
              </div>

              <button
                type="button"
                onClick={() => setBgMode('blend')}
                className={`w-full px-2.5 py-1.5 rounded-lg text-xs font-mono flex items-center justify-between transition-colors cursor-pointer ${
                  bgMode === 'blend'
                    ? 'bg-cyan-500/20 text-cyan-400 font-semibold border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Dual Blend</span>
                </span>
                {bgMode === 'blend' && <span className="text-[10px] text-cyan-400">&bull; Active</span>}
              </button>

              <button
                type="button"
                onClick={() => setBgMode('pcb')}
                className={`w-full px-2.5 py-1.5 rounded-lg text-xs font-mono flex items-center justify-between transition-colors cursor-pointer ${
                  bgMode === 'pcb'
                    ? 'bg-cyan-500/20 text-cyan-400 font-semibold border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                  <span>PCB Circuits</span>
                </span>
                {bgMode === 'pcb' && <span className="text-[10px] text-cyan-400">&bull; Active</span>}
              </button>

              <button
                type="button"
                onClick={() => setBgMode('power-grid')}
                className={`w-full px-2.5 py-1.5 rounded-lg text-xs font-mono flex items-center justify-between transition-colors cursor-pointer ${
                  bgMode === 'power-grid'
                    ? 'bg-cyan-500/20 text-cyan-400 font-semibold border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Substation Grid</span>
                </span>
                {bgMode === 'power-grid' && <span className="text-[10px] text-cyan-400">&bull; Active</span>}
              </button>

              <button
                type="button"
                onClick={() => setBgMode('schematic')}
                className={`w-full px-2.5 py-1.5 rounded-lg text-xs font-mono flex items-center justify-between transition-colors cursor-pointer ${
                  bgMode === 'schematic'
                    ? 'bg-cyan-500/20 text-cyan-400 font-semibold border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-blue-400" />
                  <span>Blueprint Schema</span>
                </span>
                {bgMode === 'schematic' && <span className="text-[10px] text-cyan-400">&bull; Active</span>}
              </button>
            </div>
          )}

          <button
            id="ee-bg-toggle-btn"
            type="button"
            onClick={() => setShowControls(!showControls)}
            title="Customize Electrical Background"
            aria-label="Customize Electrical Background"
            className={`p-2.5 rounded-full border backdrop-blur-md shadow-lg transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              isDark 
                ? 'bg-slate-900/80 border-cyan-500/40 text-cyan-400 hover:bg-slate-800 hover:border-cyan-300 shadow-cyan-950/40' 
                : 'bg-white/90 border-sky-300 text-sky-700 hover:bg-sky-50 shadow-slate-400/20'
            }`}
          >
            <Zap className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="text-xs font-mono font-medium hidden sm:inline-block pr-1">
              EE Visuals
            </span>
          </button>
        </div>
      </div>
    </>
  );
};
