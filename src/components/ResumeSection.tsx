import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo, skillsData, educationData, experienceData, projectsData } from '../data/portfolioData';
import { 
  FileText, 
  Download, 
  Eye, 
  Printer, 
  ExternalLink, 
  CheckCircle2, 
  Mail, 
  Phone, 
  MapPin, 
  X,
  Sparkles,
  Zap
} from 'lucide-react';

interface ResumeSectionProps {
  isModalOpen?: boolean;
  onCloseModal?: () => void;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({ isModalOpen = false, onCloseModal }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [internalViewerOpen, setInternalViewerOpen] = useState<boolean>(false);

  const showViewer = isModalOpen || internalViewerOpen;

  const handlePrintOrDownload = () => {
    window.print();
  };

  const closeViewer = () => {
    setInternalViewerOpen(false);
    if (onCloseModal) onCloseModal();
  };

  return (
    <>
      <section id="resume" className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Card */}
          <div className={`p-8 sm:p-12 rounded-3xl border relative overflow-hidden text-center transition-all ${
            isDark 
              ? 'bg-gradient-to-b from-slate-900/90 to-slate-950 border-cyan-500/30 shadow-2xl shadow-black/40' 
              : 'bg-gradient-to-b from-sky-50 to-white border-sky-200 shadow-xl'
          }`}>
            
            {/* Ambient circuit glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-2xl mx-auto relative z-10 space-y-6">
              
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto shadow-inner">
                <FileText className="w-8 h-8 text-cyan-400" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold">
                  CURRICULUM VITAE
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Download My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Engineering Resume</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                  A concise, single-document breakdown of my B.Tech coursework, electrical maintenance training, IoT embedded prototypes, and technical skill matrices.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <button
                  id="resume-view-btn"
                  onClick={() => setInternalViewerOpen(true)}
                  className="px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25 flex items-center gap-2 cursor-pointer transition-all"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Structured Resume</span>
                </button>

                <button
                  id="resume-download-pdf-btn"
                  onClick={handlePrintOrDownload}
                  className={`px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider border flex items-center gap-2 cursor-pointer transition-all ${
                    isDark 
                      ? 'bg-slate-900 border-cyan-500/30 text-cyan-300 hover:bg-slate-800 hover:border-cyan-400' 
                      : 'bg-white border-sky-300 text-sky-700 hover:bg-sky-50'
                  }`}
                >
                  <Download className="w-4 h-4 text-cyan-400" />
                  <span>Download / Print PDF</span>
                </button>
              </div>

              <div className="pt-2 text-xs font-mono text-slate-400 flex items-center justify-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Document Format: PDF / A4 Ready &bull; Verified 2026 Profile</span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Structured Resume Full-Screen / Modal Viewer */}
      {showViewer && (
        <div 
          id="resume-modal-viewer-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-slate-950/90 backdrop-blur-xl overflow-y-auto"
          onClick={closeViewer}
        >
          <div 
            id="resume-printable-document"
            className="relative w-full max-w-4xl bg-white text-slate-900 rounded-2xl shadow-2xl p-6 sm:p-10 my-8 overflow-y-auto max-h-[90vh] text-left border border-slate-300"
            onClick={e => e.stopPropagation()}
          >
            {/* Top Toolbar (Hidden on print) */}
            <div className="no-print flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-sky-100 text-sky-800">
                  SHLOK_KUMAR_SAHU_RESUME.PDF
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintOrDownload}
                  className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  onClick={closeViewer}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Resume Header */}
            <div className="border-b-2 border-slate-900 pb-4 mb-5">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {personalInfo.name}
              </h1>
              <p className="text-sm font-semibold text-sky-800 mt-0.5">
                B.Tech in Electrical Engineering &bull; Electronics, Automation &amp; IoT Specialist
              </p>
              
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs font-mono text-slate-600">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-sky-700" />
                  {personalInfo.location}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3 h-3 text-sky-700" />
                  {personalInfo.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-sky-700" />
                  {personalInfo.phone}
                </span>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="mb-5">
              <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-sky-900 border-b border-slate-300 pb-1 mb-2">
                Professional Profile
              </h2>
              <p className="text-xs text-slate-700 leading-relaxed">
                Motivated Electrical Engineering student with hands-on technical competencies in industrial switchyard operations, transformer maintenance, and embedded hardware development. Proven track record designing autonomous robotic arms, RF water controllers, and LoRa communicators. Seeking an engineering internship or graduate role to contribute to industrial automation, electrical maintenance, and IoT solutions.
              </p>
            </div>

            {/* Education */}
            <div className="mb-5">
              <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-sky-900 border-b border-slate-300 pb-1 mb-2">
                Education
              </h2>
              <div className="space-y-3">
                {educationData.map((edu) => (
                  <div key={edu.id} className="text-xs">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>{edu.degree} — {edu.field}</span>
                      <span className="font-mono text-slate-600">{edu.period}</span>
                    </div>
                    <div className="text-slate-700 italic">
                      {edu.institution}, {edu.location}
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      Key Subjects: {edu.keyCourses.slice(0, 5).join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="mb-5">
              <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-sky-900 border-b border-slate-300 pb-1 mb-2">
                Practical Experience &amp; Industrial Training
              </h2>
              <div className="space-y-3">
                {experienceData.map((exp) => (
                  <div key={exp.id} className="text-xs">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>{exp.company} — {exp.role}</span>
                      <span className="font-mono text-slate-600">{exp.period}</span>
                    </div>
                    <div className="text-slate-700 italic mb-1">
                      {exp.department} &bull; {exp.location}
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 text-slate-700 text-[11px]">
                      {exp.responsibilities.slice(0, 3).map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Projects */}
            <div className="mb-5">
              <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-sky-900 border-b border-slate-300 pb-1 mb-2">
                Key Engineering Projects
              </h2>
              <div className="space-y-3">
                {projectsData.slice(0, 3).map((proj) => (
                  <div key={proj.id} className="text-xs">
                    <div className="font-bold text-slate-900">
                      {proj.title} <span className="font-mono font-normal text-slate-500">[{proj.technologies.slice(0, 3).join(', ')}]</span>
                    </div>
                    <p className="text-[11px] text-slate-700 mt-0.5">
                      {proj.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills Matrix */}
            <div>
              <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-sky-900 border-b border-slate-300 pb-1 mb-2">
                Technical Skills &amp; Tools
              </h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] text-slate-700">
                <div>
                  <strong className="font-semibold text-slate-900">Electrical:</strong> Machines, Power Systems, Switchyard Maintenance, Protective Relays, SLD
                </div>
                <div>
                  <strong className="font-semibold text-slate-900">Embedded:</strong> Arduino, ESP32, NodeMCU, Sensors, Servos, Motor Drivers, Relays
                </div>
                <div>
                  <strong className="font-semibold text-slate-900">Wireless &amp; IoT:</strong> Wi-Fi, LoRa (SX1278), RF 433MHz (HT12E/D), Telegram API
                </div>
                <div>
                  <strong className="font-semibold text-slate-900">Tools:</strong> MATLAB, AutoCAD Electrical, Proteus, PLC Ladder Logic, C/C++
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
