import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { certificatesData } from '../data/portfolioData';
import { CertificateItem } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { 
  Award, 
  ShieldCheck, 
  Calendar, 
  Plus, 
  ExternalLink, 
  FileCheck, 
  X, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export const Achievements: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [certificates, setCertificates] = useState<CertificateItem[]>(certificatesData);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  // New certificate form state
  const [newCert, setNewCert] = useState<{
    title: string;
    issuer: string;
    date: string;
    category: CertificateItem['category'];
    description: string;
  }>({
    title: '',
    issuer: '',
    date: '2025',
    category: 'Technical',
    description: ''
  });

  const handleAddCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCert.title || !newCert.issuer) return;

    const item: CertificateItem = {
      id: `cert-${Date.now()}`,
      title: newCert.title,
      issuer: newCert.issuer,
      date: newCert.date,
      category: newCert.category,
      description: newCert.description || 'Verified engineering certification / credential.',
      credentialId: `VERIFIED-${Math.floor(1000 + Math.random() * 9000)}`
    };

    setCertificates(prev => [item, ...prev]);
    setShowAddModal(false);
    setNewCert({
      title: '',
      issuer: '',
      date: '2025',
      category: 'Technical',
      description: ''
    });
  };

  return (
    <section id="achievements" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <Award className="w-3.5 h-3.5" />
            <span>HONORS &amp; RECOGNITION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Achievements &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Certifications</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Formal recognitions, industrial training certifications, academic merits, and mechatronics workshop participation.
          </p>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <ScrollReveal
              key={cert.id}
              delay={index * 120}
              direction="up"
              distance={25}
              duration={650}
              className="h-full"
            >
              <div
                id={`cert-card-${cert.id}`}
                className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 relative group flex flex-col justify-between h-full ${
                  isDark 
                    ? 'bg-slate-900/70 border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900/90 shadow-lg shadow-black/20' 
                    : 'bg-white border-slate-200 hover:border-sky-300 shadow-md shadow-slate-200/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {cert.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-cyan-400" />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-cyan-400 transition-colors">
                    {cert.title}
                  </h3>
                  
                  <p className="text-xs font-semibold text-cyan-500 dark:text-cyan-400 mt-1">
                    Issued by: {cert.issuer}
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                {/* Bottom Card Bar */}
                <div className="pt-4 mt-5 border-t border-slate-800/60 dark:border-slate-800 light:border-slate-200 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    ID: {cert.credentialId || 'VERIFIED-EE'}
                  </span>

                  <button
                    onClick={() => setActiveCert(cert)}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileCheck className="w-4 h-4" />
                    <span>Preview Badge</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Add Certificate Modal */}
      {showAddModal && (
        <div 
          id="add-cert-modal-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          onClick={() => setShowAddModal(false)}
        >
          <div 
            id="add-cert-modal-content"
            className={`w-full max-w-lg rounded-2xl border p-6 sm:p-8 shadow-2xl transition-all ${
              isDark ? 'bg-slate-900 border-cyan-500/30 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Award className="w-5 h-5 text-cyan-400" />
                <span>Add Certificate or Achievement</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCertificate} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Certificate / Award Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Industrial Automation PLC Workshop"
                  value={newCert.title}
                  onChange={e => setNewCert({ ...newCert, title: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                    isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                    Issuing Authority / Org *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. IEEE / SCTE&VT / College"
                    value={newCert.issuer}
                    onChange={e => setNewCert({ ...newCert, issuer: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                    Category
                  </label>
                  <select
                    value={newCert.category}
                    onChange={e => setNewCert({ ...newCert, category: e.target.value as CertificateItem['category'] })}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="Technical">Technical</option>
                    <option value="Industrial Training">Industrial Training</option>
                    <option value="Academic">Academic</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Competition">Competition</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Description / Key Topics
                </label>
                <textarea
                  rows={3}
                  placeholder="Summary of skills validated or project displayed..."
                  value={newCert.description}
                  onChange={e => setNewCert({ ...newCert, description: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                    isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-cyan-500 hover:bg-cyan-400 text-white shadow-md cursor-pointer"
                >
                  Save Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Certificate Preview Badge Modal */}
      {activeCert && (
        <div 
          id="preview-cert-modal-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          onClick={() => setActiveCert(null)}
        >
          <div 
            className={`w-full max-w-md rounded-2xl border p-6 sm:p-8 text-center shadow-2xl relative ${
              isDark ? 'bg-slate-900 border-cyan-500/40 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveCert(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
              <Award className="w-8 h-8 text-cyan-400" />
            </div>

            <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              {activeCert.category} Credential
            </span>

            <h3 className="text-xl font-bold mt-4 mb-1">
              {activeCert.title}
            </h3>

            <p className="text-xs font-semibold text-cyan-400 mb-3">
              {activeCert.issuer} &bull; {activeCert.date}
            </p>

            <p className="text-xs text-slate-400 leading-relaxed mb-5">
              {activeCert.description}
            </p>

            <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-[11px] font-mono text-slate-300">
              Credential ID: {activeCert.credentialId || 'VERIFIED-EE-2026'}
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
