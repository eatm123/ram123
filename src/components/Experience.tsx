import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { experienceData } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';
import { 
  Briefcase, 
  Building2, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  ShieldAlert, 
  Zap, 
  Layers, 
  Award,
  Factory
} from 'lucide-react';

export const Experience: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="experience" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            <span>PRACTICAL EXPOSURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Industrial &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Field Experience</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Hands-on plant floor learning, switchyard operations, transformer maintenance, and industrial electrical safety protocols.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {experienceData.map((exp, index) => (
            <ScrollReveal
              key={exp.id}
              delay={index * 150}
              direction="up"
              distance={30}
              duration={700}
            >
              <div
                id={`experience-item-${exp.id}`}
                className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                  isDark 
                    ? 'bg-slate-900/70 border-slate-800 hover:border-cyan-500/40 shadow-xl shadow-black/20' 
                    : 'bg-white border-slate-200 hover:border-sky-300 shadow-md shadow-slate-200/50'
                }`}
              >
              {/* Background Accent Badge */}
              <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                <Factory className="w-32 h-32 text-cyan-400" />
              </div>

              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 dark:border-slate-800 light:border-slate-200 pb-5 mb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-2">
                    <Zap className="w-3 h-3" />
                    {exp.type}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {exp.company}
                  </h3>
                  <p className="text-sm font-semibold text-cyan-500 dark:text-cyan-400 mt-0.5">
                    {exp.role}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Department: <span className="text-slate-700 dark:text-slate-300">{exp.department}</span>
                  </p>
                </div>

                <div className="text-left sm:text-right space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center sm:justify-end gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="space-y-3 mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  Key Tasks &amp; Practical Exposure:
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {exp.responsibilities.map((resp, idx) => (
                    <div 
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills Learned & Exposure Tags */}
              <div className="space-y-3 pt-4 border-t border-slate-800/60 dark:border-slate-800 light:border-slate-200">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-slate-400 mr-2">Competencies Acquired:</span>
                  {exp.skillsLearned.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={`px-3 py-1 rounded-lg text-xs font-mono font-medium ${
                        isDark 
                          ? 'bg-slate-950 border border-slate-800 text-cyan-300' 
                          : 'bg-sky-50 border border-sky-200 text-sky-800'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                  isDark ? 'bg-slate-950/60 border-slate-800/80 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}>
                  <strong className="text-cyan-400 font-semibold font-mono uppercase text-[11px] block mb-0.5">
                    Industrial Takeaway:
                  </strong>
                  {exp.industrialExposure}
                </div>
              </div>

            </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
};
