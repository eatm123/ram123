import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { CircuitBackground } from './components/CircuitBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Gallery } from './components/Gallery';
import { ResumeSection } from './components/ResumeSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollReveal } from './components/ScrollReveal';

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const handleOpenResume = () => {
    setIsResumeModalOpen(true);
  };

  const handleCloseResume = () => {
    setIsResumeModalOpen(false);
  };

  return (
    <ThemeProvider>
      <div className="relative min-h-screen selection:bg-cyan-500/30 selection:text-cyan-200 transition-colors duration-300">
        {/* Subtle Engineering PCB Schematic / Trace Background */}
        <CircuitBackground />

        {/* Sticky Header Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="relative z-10">
          <Hero onOpenResume={handleOpenResume} />
          
          <ScrollReveal direction="up" distance={40} duration={800} threshold={0.08}>
            <About onOpenResume={handleOpenResume} />
          </ScrollReveal>

          <ScrollReveal direction="up" distance={40} duration={800} threshold={0.08}>
            <Skills />
          </ScrollReveal>

          <ScrollReveal direction="up" distance={40} duration={800} threshold={0.08}>
            <Projects />
          </ScrollReveal>

          <ScrollReveal direction="up" distance={40} duration={800} threshold={0.08}>
            <Experience />
          </ScrollReveal>

          <ScrollReveal direction="up" distance={40} duration={800} threshold={0.08}>
            <Education />
          </ScrollReveal>

          <ScrollReveal direction="up" distance={40} duration={800} threshold={0.08}>
            <Achievements />
          </ScrollReveal>

          <ScrollReveal direction="up" distance={40} duration={800} threshold={0.08}>
            <Gallery />
          </ScrollReveal>

          <ResumeSection 
            isModalOpen={isResumeModalOpen} 
            onCloseModal={handleCloseResume} 
          />

          <ScrollReveal direction="up" distance={40} duration={800} threshold={0.08}>
            <Contact />
          </ScrollReveal>
        </main>

        {/* Engineering Footer */}
        <ScrollReveal direction="up" distance={20} duration={700} threshold={0.05}>
          <Footer />
        </ScrollReveal>
      </div>
    </ThemeProvider>
  );
}

