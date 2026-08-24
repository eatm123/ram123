import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Project } from '../types';
import { 
  X, 
  Cpu, 
  Layers, 
  Zap, 
  CheckCircle2, 
  Github, 
  ExternalLink, 
  Radio, 
  Activity, 
  ShieldCheck,
  ListOrdered
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  if (!project) return null;

  return (
    <div 
      id="project-detail-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        id="project-detail-modal-content"
        className={`relative w-full max-w-4xl rounded-2xl border my-8 overflow-hidden shadow-2xl transition-all ${
          isDark 
            ? 'bg-slate-900 border-cyan-500/30 text-slate-100 shadow-black/80' 
            : 'bg-white border-slate-200 text-slate-900 shadow-xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header Image & Banner */}
        <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-slate-950">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
          
          {/* Close Button */}
          <button
            id="close-project-modal-btn"
            onClick={onClose}
            aria-label="Close project modal"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-white border border-slate-700 backdrop-blur-md cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title on banner */}
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 mb-2">
              <Zap className="w-3.5 h-3.5" />
              {project.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-sm text-cyan-200/90 font-medium mt-1">
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          
          {/* Technology Badges */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span 
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-cyan-500/10 border border-cyan-500/20 text-cyan-400"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Overview */}
          <div className="space-y-2">
            <h3 className="text-base font-bold flex items-center gap-2 text-slate-900 dark:text-white">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>Project Overview &amp; Objective</span>
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Features */}
          <div className="space-y-3">
            <h3 className="text-base font-bold flex items-center gap-2 text-slate-900 dark:text-white">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Core Functional Highlights</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, idx) => (
                <div 
                  key={idx}
                  className={`p-2.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    isDark ? 'bg-slate-950/60 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Circuit Architecture & Hardware Schematics */}
          {project.circuitDetails && (
            <div className={`p-5 rounded-2xl border space-y-4 ${
              isDark ? 'bg-slate-950/70 border-cyan-500/30' : 'bg-sky-50/70 border-sky-200'
            }`}>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold flex items-center gap-2 text-slate-900 dark:text-white uppercase font-mono tracking-wider">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  <span>Hardware &amp; Circuit Architecture</span>
                </h3>
                <span className="text-[11px] font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                  SCHEMATIC SPEC
                </span>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <span className="font-mono text-slate-400 text-[11px]">MICROCONTROLLER / MCU:</span>
                  <p className="font-semibold text-slate-900 dark:text-cyan-200">
                    {project.circuitDetails.microcontroller}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-slate-400 text-[11px]">COMMUNICATION PROTOCOL:</span>
                  <p className="font-semibold text-slate-900 dark:text-cyan-200">
                    {project.circuitDetails.communication}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-slate-400 text-[11px]">POWER SUPPLY &amp; REGULATION:</span>
                  <p className="font-semibold text-slate-900 dark:text-cyan-200">
                    {project.circuitDetails.powerSupply}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-slate-400 text-[11px]">SENSORS &amp; MODULES:</span>
                  <p className="font-semibold text-slate-900 dark:text-cyan-200">
                    {project.circuitDetails.sensorsAndModules.join(', ')}
                  </p>
                </div>
              </div>

              {/* Working Principle */}
              <div className="pt-2 border-t border-slate-800/60">
                <span className="font-mono text-slate-400 text-[11px] block mb-1">WORKING PRINCIPLE &amp; LOGIC:</span>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  {project.circuitDetails.workingPrinciple}
                </p>
              </div>

              {/* Pin Connections */}
              {project.circuitDetails.pinConnections && (
                <div className="pt-2 border-t border-slate-800/60">
                  <span className="font-mono text-slate-400 text-[11px] block mb-2 flex items-center gap-1.5">
                    <ListOrdered className="w-3.5 h-3.5 text-cyan-400" />
                    KEY PINOUTS &amp; BUS TOPOLOGY:
                  </span>
                  <div className="grid grid-cols-1 gap-1.5">
                    {project.circuitDetails.pinConnections.map((pin, i) => (
                      <div 
                        key={i}
                        className="px-3 py-1.5 rounded-lg bg-slate-900/90 dark:bg-slate-900/90 light:bg-white border border-slate-800 font-mono text-[11px] text-cyan-300 dark:text-cyan-300 light:text-sky-800"
                      >
                        {pin}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className={`p-4 sm:p-6 border-t flex flex-wrap items-center justify-between gap-3 ${
          isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Demonstrated in Laboratory &amp; Field Trials</span>
          </div>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-colors ${
                  isDark ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
            )}

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 shadow-md shadow-cyan-500/20 cursor-pointer"
            >
              Done / Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
