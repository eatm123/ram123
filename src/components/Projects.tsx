import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { ScrollReveal } from './ScrollReveal';
import { 
  Layers, 
  Cpu, 
  Bot, 
  Zap, 
  ExternalLink, 
  Github, 
  ArrowRight, 
  Eye, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export const Projects: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'IoT & Embedded', 'Robotics', 'Electrical & Automation'];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'IoT & Embedded': return <Cpu className="w-3.5 h-3.5" />;
      case 'Robotics': return <Bot className="w-3.5 h-3.5" />;
      case 'Electrical & Automation': return <Zap className="w-3.5 h-3.5" />;
      default: return <Layers className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <Layers className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Engineering Projects</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Real hardware prototypes and automated systems designed with microcontrollers, communication ICs, power switching relays, and sensor interfaces.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                id={`project-filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/25'
                    : isDark
                      ? 'bg-slate-900/70 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {getCategoryIcon(cat)}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ScrollReveal
              key={project.id}
              delay={index * 100}
              direction="up"
              distance={28}
              duration={650}
              className="h-full"
            >
              <div
                id={`project-card-${project.id}`}
                className={`rounded-2xl border overflow-hidden flex flex-col h-full transition-all duration-300 group hover:-translate-y-1.5 ${
                  isDark 
                    ? 'bg-slate-900/70 border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900/90 shadow-xl shadow-black/30' 
                    : 'bg-white border-slate-200 hover:border-sky-400 shadow-md shadow-slate-200/60'
                }`}
              >
              {/* Project Image & Category Pill */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-950/80 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
                    {getCategoryIcon(project.category)}
                    {project.category}
                  </span>
                </div>

                {/* Quick View Button on Image hover */}
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-slate-900/90 hover:bg-cyan-500 text-white border border-slate-700 hover:border-cyan-400 backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer shadow-lg"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Circuit</span>
                </button>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
                
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-cyan-400 transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-cyan-500 font-mono mt-1">
                    {project.subtitle}
                  </p>
                  
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-3 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech Pills */}
                <div>
                  <div className="text-[11px] font-mono uppercase text-slate-400 mb-2">
                    Key Technologies:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                          isDark 
                            ? 'bg-slate-950 border border-slate-800 text-cyan-300' 
                            : 'bg-sky-50 border border-sky-200 text-sky-800'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800/40 text-slate-400">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Action Links */}
                <div className="pt-3 border-t border-slate-800/60 dark:border-slate-800 light:border-slate-200 flex items-center justify-between gap-2">
                  <button
                    id={`project-details-btn-${project.id}`}
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`p-2 rounded-lg border transition-colors ${
                          isDark 
                            ? 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700' 
                            : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                        }`}
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                        isDark 
                          ? 'bg-slate-950 border-slate-800 text-cyan-400 hover:bg-slate-900 hover:border-cyan-500/40' 
                          : 'bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100'
                      }`}
                      title="View Schematics"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Deep-Dive Project Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
