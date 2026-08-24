import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';
import { 
  Zap, 
  ArrowUp, 
  Mail, 
  MapPin, 
  Github, 
  Linkedin, 
  Instagram, 
  Heart,
  Cpu
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Resume', href: '#resume' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer 
      id="main-footer"
      className={`relative z-10 border-t transition-colors ${
        isDark ? 'bg-slate-950 border-slate-800/80 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand & Summary */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 p-[1.5px] shadow-sm relative">
                <div className={`w-full h-full rounded-[10px] overflow-hidden flex items-center justify-center ${
                  isDark ? 'bg-slate-950' : 'bg-white'
                }`}>
                  {personalInfo.profileImage ? (
                    <img
                      src={personalInfo.profileImage}
                      alt={personalInfo.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <Zap className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
                  )}
                </div>
                {/* Active status pip */}
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-slate-950 rounded-full" />
              </div>
              <div>
                <span className="font-bold text-base text-slate-900 dark:text-white tracking-tight block">
                  {personalInfo.name}
                </span>
                <span className="text-[11px] font-mono uppercase text-cyan-500 font-semibold">
                  Electrical &bull; Electronics &bull; IoT Engineer
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-md">
              B.Tech Electrical Engineering student from EATM Khordha, Odisha. Building dependable industrial electrical systems, microcontrollers, and IoT prototypes.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-lg border transition-colors ${
                  isDark ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-cyan-400' : 'bg-white border-slate-200 text-slate-700 hover:text-cyan-600'
                }`}
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-lg border transition-colors ${
                  isDark ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-cyan-400' : 'bg-white border-slate-200 text-slate-700 hover:text-cyan-600'
                }`}
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-lg border transition-colors ${
                  isDark ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-cyan-400' : 'bg-white border-slate-200 text-slate-700 hover:text-cyan-600'
                }`}
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 text-left">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-white font-bold mb-3">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-cyan-400 transition-colors py-0.5"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Direct Contact / Back To Top */}
          <div className="md:col-span-3 text-left md:text-right flex flex-col justify-between h-full space-y-4">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-white font-bold mb-3">
                Current Station
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center md:justify-end gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{personalInfo.location}</span>
              </p>
              <a 
                href={`mailto:${personalInfo.email}`} 
                className="text-xs text-cyan-400 font-mono hover:underline flex items-center md:justify-end gap-1.5"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{personalInfo.email}</span>
              </a>
            </div>

            <div>
              <button
                id="footer-back-to-top-btn"
                onClick={scrollToTop}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  isDark 
                    ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/40 hover:bg-slate-800' 
                    : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Status */}
        <div className="mt-12 pt-6 border-t border-slate-800/60 dark:border-slate-800 light:border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500 dark:text-slate-400">
            &copy; 2026 {personalInfo.name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Designed for Recruiters, HR &amp; Technical Demonstrations</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
