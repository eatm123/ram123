import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';
import elecPcbBg from '../assets/images/elec_pcb_bg_1787034752463.jpg';
import { 
  GraduationCap, 
  MapPin, 
  Cpu, 
  Zap, 
  Layers, 
  ShieldCheck, 
  Compass, 
  CheckCircle, 
  ArrowUpRight,
  BookOpen
} from 'lucide-react';

interface AboutProps {
  onOpenResume: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenResume }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="about" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ENGINEERING BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Me</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            A dedicated Electrical Engineering scholar with practical foundations in both high-voltage systems and embedded IoT innovation.
          </p>
        </div>

        {/* Top 4 Statistical Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {personalInfo.stats.map((stat, index) => (
            <div
              key={index}
              className={`p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                isDark 
                  ? 'bg-slate-900/60 border-cyan-500/20 hover:border-cyan-400/50 hover:bg-slate-900/90 shadow-lg shadow-black/20' 
                  : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/50 shadow-md shadow-slate-200/50'
              }`}
            >
              <div className="text-xs font-mono uppercase text-cyan-500 font-semibold tracking-wider mb-1">
                {stat.label}
              </div>
              <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {stat.value}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Main 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Detailed Narrative & Credentials */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className={`p-6 sm:p-8 rounded-2xl border ${
              isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-cyan-400" />
                <span>My Journey &amp; Passion</span>
              </h3>
              
              <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I am <strong className="text-cyan-400 font-semibold">Shlok Kumar Sahu</strong>, currently based in <strong className="text-slate-900 dark:text-white font-medium">Loisingha, Balangir, Odisha, India</strong>. 
                  My fascination with electrical energy and electronics began during my Diploma in Electrical Engineering, which provided me with robust hands-on fundamentals in circuit theory, electrical wiring, and machine testing.
                </p>
                <p>
                  Currently advancing my technical expertise through a <strong className="text-slate-900 dark:text-white font-medium">B.Tech in Electrical Engineering at Einstein Academy of Technology and Management (EATM), Khordha</strong>, I focus on integrating classical electrical power systems with modern embedded microcontrollers and IoT edge connectivity.
                </p>
                <p>
                  Whether working on industrial switchyard preventive maintenance, programming dual-core ESP32 microcontrollers, or designing robotic arms with multi-servo kinematics, my aim is to develop dependable, safe, and efficient engineering solutions.
                </p>
              </div>

              {/* Action Buttons inside About */}
              <div className="pt-6 border-t border-slate-800/60 dark:border-slate-800 light:border-slate-200 flex flex-wrap gap-4 items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span>Loisingha, Balangir, Odisha</span>
                </div>

                <button
                  id="about-view-resume-btn"
                  onClick={onOpenResume}
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>View Full Qualifications &amp; Resume</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Core Pillars / Areas of Interest */}
            <div className={`p-6 sm:p-8 rounded-2xl border ${
              isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Compass className="w-5 h-5 text-sky-400" />
                <span>Primary Engineering Interests</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {personalInfo.interests.map((interest, idx) => (
                  <div 
                    key={idx}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs font-medium ${
                      isDark 
                        ? 'bg-slate-950/60 border-slate-800/80 text-slate-300' 
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Key Educational Milestones & Direct Specs */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Education Profile Card */}
            <div className={`p-6 rounded-2xl border relative overflow-hidden ${
              isDark ? 'bg-slate-900/85 border-cyan-500/30' : 'bg-white border-sky-200 shadow-md'
            }`}>
              <div 
                className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-10 dark:opacity-15"
                style={{
                  backgroundImage: `url(${elecPcbBg})`,
                  mixBlendMode: isDark ? 'screen' : 'multiply'
                }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-cyan-400" />
                    <span>Academic Overview</span>
                  </h3>
                  <Zap className="w-4 h-4 text-cyan-400 opacity-60" />
                </div>

              {/* B.Tech Block */}
              <div className="mb-5 pb-5 border-b border-slate-800/60 dark:border-slate-800 light:border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                    CURRENT DEGREE
                  </span>
                  <span className="text-xs font-mono text-slate-400">2023 – Present</span>
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-2">
                  B.Tech in Electrical Engineering
                </h4>
                <p className="text-xs text-cyan-400 font-medium mt-0.5">
                  Einstein Academy of Technology and Management (EATM)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Khordha, Bhubaneswar, Odisha
                </p>
              </div>

              {/* Diploma Block */}
              <div className="mb-5 pb-5 border-b border-slate-800/60 dark:border-slate-800 light:border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-sky-500/15 text-sky-400 border border-sky-500/30">
                    FOUNDATION DIPLOMA
                  </span>
                  <span className="text-xs font-mono text-slate-400">Completed</span>
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-2">
                  Diploma in Electrical Engineering
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  State Council for Technical Education &amp; Vocational Training (SCTE&amp;VT)
                </p>
              </div>

              {/* High School Block */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-blue-500/15 text-blue-400 border border-blue-500/30">
                    SECONDARY (10TH)
                  </span>
                  <span className="text-xs font-mono text-slate-400">Completed</span>
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-2">
                  Government High School, Loisingha
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Balangir, Odisha (BSE Odisha)
                </p>
              </div>
              </div>
            </div>

            {/* Industrial Safety & Professional Standards Badge */}
            <div className={`p-5 rounded-2xl border flex items-start gap-4 ${
              isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="space-y-1 text-left">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Industrial Safety &amp; Work Ethics
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Trained in high-voltage switchyard safety rules, Lockout/Tagout (LOTO), electrical insulation testing, and circuit protection compliance.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
