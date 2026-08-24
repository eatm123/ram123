import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';
import powerGridBg from '../assets/images/power_grid_bg_1787034764815.jpg';
import elecPcbBg from '../assets/images/elec_pcb_bg_1787034752463.jpg';
import { 
  Zap, 
  ArrowRight, 
  Download, 
  Send, 
  Cpu, 
  Radio, 
  Layers, 
  MapPin, 
  Sparkles,
  CheckCircle2,
  Share2,
  Linkedin,
  Instagram,
  Github
} from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [imageError, setImageError] = useState<boolean>(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Hero Section Specific Electrical Background Ambient Glow */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
          style={{
            backgroundImage: `url(${powerGridBg})`,
            opacity: isDark ? 0.22 : 0.08,
            maskImage: 'radial-gradient(ellipse 70% 60% at 75% 45%, black 20%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 75% 45%, black 20%, transparent 80%)',
            mixBlendMode: isDark ? 'screen' : 'multiply',
          }}
        />
        <div 
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
          style={{
            backgroundImage: `url(${elecPcbBg})`,
            opacity: isDark ? 0.15 : 0.05,
            maskImage: 'radial-gradient(ellipse 60% 50% at 25% 40%, black 15%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 25% 40%, black 15%, transparent 75%)',
            mixBlendMode: isDark ? 'screen' : 'multiply',
          }}
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Value Proposition & Headings */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Status & Location Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-mono tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="font-semibold text-slate-200 dark:text-slate-200 light:text-slate-700">
                {personalInfo.status}
              </span>
              <span className="text-cyan-500/60">&bull;</span>
              <span className="flex items-center gap-1 text-slate-400">
                <MapPin className="w-3 h-3 text-cyan-400" />
                Odisha, India
              </span>
            </div>

            {/* Main Greeting & Headline */}
            <div className="space-y-3">
              <p className="text-sm sm:text-base font-mono uppercase tracking-widest text-cyan-400 font-semibold">
                Hi, I'm
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500">
                  {personalInfo.name}
                </span>
              </h1>
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-700 dark:text-slate-300 tracking-tight">
                {personalInfo.title}
              </h2>
            </div>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              {personalInfo.shortBio}
            </p>

            {/* Interactive Engineering Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-900/60 dark:bg-slate-900/80 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200 text-cyan-300 dark:text-cyan-300 light:text-cyan-800 flex items-center gap-1.5 shadow-sm">
                <Zap className="w-3.5 h-3.5 text-cyan-400" />
                Electrical Machines & Power Systems
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-900/60 dark:bg-slate-900/80 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200 text-sky-300 dark:text-sky-300 light:text-sky-800 flex items-center gap-1.5 shadow-sm">
                <Cpu className="w-3.5 h-3.5 text-sky-400" />
                ESP32 / Arduino Embedded
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-900/60 dark:bg-slate-900/80 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200 text-blue-300 dark:text-blue-300 light:text-blue-800 flex items-center gap-1.5 shadow-sm">
                <Radio className="w-3.5 h-3.5 text-blue-400" />
                IoT & Wireless (LoRa / RF / Wi-Fi)
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <button
                id="hero-view-projects-btn"
                onClick={() => scrollTo('projects')}
                className="px-6 py-3 rounded-xl text-sm font-semibold tracking-wide bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 flex items-center gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-download-resume-btn"
                onClick={onOpenResume}
                className={`px-5 py-3 rounded-xl text-sm font-semibold tracking-wide border transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isDark 
                    ? 'bg-slate-900/80 border-cyan-500/30 text-cyan-300 hover:bg-slate-800 hover:border-cyan-400' 
                    : 'bg-white border-sky-300 text-sky-700 hover:bg-sky-50'
                }`}
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </button>

              <button
                id="hero-contact-me-btn"
                onClick={() => scrollTo('contact')}
                className={`px-5 py-3 rounded-xl text-sm font-semibold tracking-wide border transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isDark 
                    ? 'bg-slate-900/50 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800' 
                    : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Send className="w-4 h-4 text-slate-400" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Quick Email Copy Chip & Social Profiles */}
            <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-2">
                <span>Direct Inquiries:</span>
                <button
                  id="hero-copy-email-btn"
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer underline underline-offset-4"
                >
                  <span>{personalInfo.email}</span>
                  {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                </button>
                {copied && <span className="text-emerald-400 font-sans text-xs">Copied!</span>}
              </div>

              <div className="flex items-center gap-2 border-l border-slate-700/60 dark:border-slate-800 pl-3">
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 transition-colors"
                  title="Connect on LinkedIn"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 transition-colors"
                  title="Follow on Instagram"
                  aria-label="Instagram Profile"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 transition-colors"
                  title="View GitHub"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: High-Tech Engineering Profile Visual Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md">
              
              {/* Animated Glowing Ambient Rings */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 rounded-3xl blur-lg opacity-40 animate-pulse"></div>
              
              {/* Outer Glass Card */}
              <div className={`relative rounded-2xl p-4 sm:p-5 border transition-all duration-300 shadow-2xl ${
                isDark 
                  ? 'bg-slate-900/90 border-cyan-500/30 shadow-black/60' 
                  : 'bg-white/95 border-sky-200 shadow-sky-950/10'
              }`}>
                
                {/* Technical Header with simulated oscilloscope / status indicators */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80 dark:border-slate-800 light:border-slate-200">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
                    <span className="text-[11px] font-mono text-slate-400 pl-1">SYS_CORE // EE-PORTFOLIO</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    <Sparkles className="w-3 h-3" />
                    <span>VERIFIED</span>
                  </div>
                </div>

                {/* Profile Image Frame */}
                <div className="relative group rounded-2xl overflow-hidden aspect-[4/4.4] bg-slate-950 border border-cyan-500/30 shadow-2xl shadow-cyan-950/40">
                  {!imageError ? (
                    <img
                      id="hero-profile-image"
                      src={personalInfo.profileImage}
                      alt="Shlok Kumar Sahu - Electrical Engineering Student"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    /* High-Tech Circuit Avatar Fallback */
                    <div className="w-full h-full bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 flex flex-col items-center justify-center p-6 text-center relative">
                      <div className="w-24 h-24 rounded-2xl bg-cyan-500/10 border-2 border-cyan-500/40 flex items-center justify-center mb-3 shadow-lg shadow-cyan-500/20">
                        <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-tr from-cyan-400 to-blue-400 tracking-wider">
                          SKS
                        </span>
                      </div>
                      <div className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider">
                        Shlok Kumar Sahu
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                        Electrical &amp; Embedded Systems
                      </div>
                    </div>
                  )}

                  {/* Tech Grid Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent pointer-events-none" />

                  {/* Corner Target Marks */}
                  <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan-400 pointer-events-none" />
                  <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan-400 pointer-events-none" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-cyan-400 pointer-events-none" />
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-cyan-400 pointer-events-none" />

                  {/* Caption on image base */}
                  <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-cyan-500/25 text-left">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-white tracking-wide">
                          Shlok Kumar Sahu
                        </p>
                        <p className="text-[11px] font-mono text-cyan-300">
                          B.Tech Electrical &bull; EATM Khordha
                        </p>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    </div>
                  </div>
                </div>

                {/* Floating Technical Highlights */}
                <div className="grid grid-cols-2 gap-2 mt-3 pt-1">
                  <div className={`p-2 rounded-lg border text-left ${
                    isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="text-[10px] font-mono uppercase text-slate-400">Core Expertise</div>
                    <div className="text-xs font-semibold text-cyan-400 flex items-center gap-1 mt-0.5">
                      <Zap className="w-3 h-3 text-cyan-400" />
                      Switchyard & Machines
                    </div>
                  </div>

                  <div className={`p-2 rounded-lg border text-left ${
                    isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="text-[10px] font-mono uppercase text-slate-400">Microcontrollers</div>
                    <div className="text-xs font-semibold text-sky-400 flex items-center gap-1 mt-0.5">
                      <Cpu className="w-3 h-3 text-sky-400" />
                      ESP32 & Arduino C++
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
