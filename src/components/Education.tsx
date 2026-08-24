import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { educationData } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';
import { 
  GraduationCap, 
  Building2, 
  MapPin, 
  Calendar, 
  BookOpen, 
  CheckCircle2, 
  Award,
  Sparkles
} from 'lucide-react';

export const Education: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="education" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Education <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Timeline</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Progressive academic trajectory from foundational school sciences to specialized technical diploma and B.Tech Electrical Engineering.
          </p>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Vertical Central Line */}
          <div className="hidden sm:block absolute left-8 top-6 bottom-6 w-0.5 bg-gradient-to-b from-cyan-500 via-sky-500 to-slate-800" />

          <div className="space-y-10">
            {educationData.map((edu, index) => (
              <ScrollReveal
                key={edu.id}
                delay={index * 150}
                direction="up"
                distance={30}
                duration={700}
              >
                <div 
                  id={`education-card-${edu.id}`}
                  className="relative flex flex-col sm:flex-row gap-6 sm:gap-10 items-start"
                >
                {/* Timeline Marker Node */}
                <div className="hidden sm:flex shrink-0 w-16 h-16 rounded-2xl bg-slate-950 border-2 border-cyan-500 shadow-lg shadow-cyan-500/30 items-center justify-center relative z-10">
                  <GraduationCap className="w-7 h-7 text-cyan-400" />
                </div>

                {/* Timeline Content Card */}
                <div className={`flex-1 p-6 sm:p-8 rounded-2xl border transition-all duration-300 w-full ${
                  isDark 
                    ? 'bg-slate-900/70 border-slate-800 hover:border-cyan-500/40 shadow-xl shadow-black/20' 
                    : 'bg-white border-slate-200 hover:border-sky-300 shadow-md shadow-slate-200/50'
                }`}>
                  {/* Top Bar with Period & Institution */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 dark:border-slate-800 light:border-slate-200 pb-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                          {edu.field}
                        </span>
                        {edu.score && (
                          <span className="text-[11px] font-mono text-emerald-400 font-medium">
                            {edu.score}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1.5">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-semibold text-cyan-500 dark:text-cyan-400">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center sm:justify-end gap-1.5 text-xs text-slate-500 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2 mb-5">
                    {edu.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Key Courses Covered */}
                  <div className="pt-4 border-t border-slate-800/60 dark:border-slate-800 light:border-slate-200">
                    <div className="text-[11px] font-mono uppercase text-slate-400 mb-2 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                      Key Coursework &amp; Modules:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.keyCourses.map((course, cIdx) => (
                        <span
                          key={cIdx}
                          className={`px-2.5 py-1 rounded-lg text-xs font-mono ${
                            isDark 
                              ? 'bg-slate-950 border border-slate-800 text-slate-300' 
                              : 'bg-slate-50 border border-slate-200 text-slate-700'
                          }`}
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
