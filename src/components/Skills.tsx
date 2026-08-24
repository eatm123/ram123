import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { skillsData } from '../data/portfolioData';
import { SkillItem } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { 
  Zap, 
  Cpu, 
  Radio, 
  Code, 
  Wrench, 
  Activity, 
  Gauge, 
  Sliders, 
  Factory, 
  ShieldCheck, 
  Disc, 
  RotateCw, 
  ToggleRight, 
  Compass, 
  Layers, 
  Wifi, 
  Bluetooth, 
  RadioTower, 
  Cloud, 
  Monitor, 
  Terminal, 
  FileCode, 
  Layout, 
  Sparkles, 
  Binary, 
  PenTool, 
  CircuitBoard, 
  Server,
  Antenna
} from 'lucide-react';

export const Skills: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Disciplines', count: skillsData.length, icon: <Layers className="w-4 h-4" /> },
    { id: 'electrical', label: 'Electrical Engineering', count: skillsData.filter(s => s.category === 'electrical').length, icon: <Zap className="w-4 h-4" /> },
    { id: 'electronics', label: 'Electronics & Embedded', count: skillsData.filter(s => s.category === 'electronics').length, icon: <Cpu className="w-4 h-4" /> },
    { id: 'iot', label: 'IoT & Telemetry', count: skillsData.filter(s => s.category === 'iot').length, icon: <Radio className="w-4 h-4" /> },
    { id: 'tools', label: 'Tools & Simulation', count: skillsData.filter(s => s.category === 'tools' || s.category === 'programming').length, icon: <Wrench className="w-4 h-4" /> },
  ];

  const filteredSkills = selectedCategory === 'all' 
    ? skillsData 
    : selectedCategory === 'tools'
      ? skillsData.filter(s => s.category === 'tools' || s.category === 'programming')
      : skillsData.filter(s => s.category === selectedCategory);

  const getSkillIcon = (iconName: string) => {
    const props = { className: "w-5 h-5 text-cyan-400" };
    switch (iconName) {
      case 'Zap': return <Zap {...props} />;
      case 'Activity': return <Activity {...props} />;
      case 'Gauge': return <Gauge {...props} />;
      case 'Sliders': return <Sliders {...props} />;
      case 'Factory': return <Factory {...props} />;
      case 'ShieldCheck': return <ShieldCheck {...props} />;
      case 'Wrench': return <Wrench {...props} />;
      case 'Cpu': return <Cpu {...props} />;
      case 'Radio': return <Radio {...props} />;
      case 'Disc': return <Disc {...props} />;
      case 'RotateCw': return <RotateCw {...props} />;
      case 'ToggleRight': return <ToggleRight {...props} />;
      case 'Compass': return <Compass {...props} />;
      case 'Layers': return <Layers {...props} />;
      case 'Wifi': return <Wifi {...props} />;
      case 'Bluetooth': return <Bluetooth {...props} />;
      case 'Antenna': return <Antenna {...props} />;
      case 'RadioTower': return <RadioTower {...props} />;
      case 'Cloud': return <Cloud {...props} />;
      case 'Monitor': return <Monitor {...props} />;
      case 'Code': return <Code {...props} />;
      case 'Terminal': return <Terminal {...props} />;
      case 'FileCode': return <FileCode {...props} />;
      case 'Layout': return <Layout {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      case 'Binary': return <Binary {...props} />;
      case 'PenTool': return <PenTool {...props} />;
      case 'CircuitBoard': return <CircuitBoard {...props} />;
      case 'Server': return <Server {...props} />;
      default: return <Zap {...props} />;
    }
  };

  return (
    <section id="skills" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Skills</span> &amp; Tools
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Hands-on technical proficiencies spanning electrical machines, microcontrollers, IoT communication stacks, and engineering simulation suites.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`skill-filter-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-cyan-500 text-white font-semibold shadow-md shadow-cyan-500/30'
                    : isDark
                      ? 'bg-slate-900/70 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-cyan-400'}>{cat.icon}</span>
                <span>{cat.label}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill, index) => (
            <ScrollReveal
              key={index}
              delay={(index % 6) * 60}
              direction="up"
              distance={20}
              duration={550}
              className="h-full"
            >
              <div
                className={`p-5 rounded-2xl border h-full transition-all duration-300 hover:-translate-y-1 ${
                  isDark 
                    ? 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900/90 shadow-md shadow-black/20' 
                    : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/40 shadow-sm'
                }`}
              >
                {/* Top Row: Icon, Title & Percentage Tag */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl border ${
                      isDark ? 'bg-slate-950 border-slate-800' : 'bg-sky-50 border-sky-200'
                    }`}>
                      {getSkillIcon(skill.iconName)}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                        {skill.name}
                      </h3>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-500">
                        {skill.category}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-200">
                      {skill.level}%
                    </span>
                  </div>
                </div>

                {/* Progress Bar with mathematical styling */}
                <div className="w-full h-2 rounded-full bg-slate-800/50 dark:bg-slate-800/80 light:bg-slate-200 overflow-hidden mb-3">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

                {/* Practical Scope Description */}
                {skill.description && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {skill.description}
                  </p>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Engineering Proficiency Summary Banner */}
        <div className={`mt-12 p-6 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left ${
          isDark ? 'bg-slate-900/40 border-cyan-500/20' : 'bg-sky-50/60 border-sky-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
              <CircuitBoard className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Looking for a specific engineering tool or microcontroller framework?
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Experienced in rapid hardware bring-up, schematic reading, PCB layout, and firmware flashing.
              </p>
            </div>
          </div>

          <a
            href="#projects"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-white shadow-sm transition-all whitespace-nowrap"
          >
            Explore Projects in Action
          </a>
        </div>

      </div>
    </section>
  );
};
