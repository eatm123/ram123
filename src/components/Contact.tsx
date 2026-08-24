import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';
import { ContactMessage } from '../types';
import circuitSchematicBg from '../assets/images/circuit_schematic_bg_1787034780418.jpg';
import powerGridBg from '../assets/images/power_grid_bg_1787034764815.jpg';
import { 
  Send, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Instagram, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Copy, 
  Inbox,
  Sparkles,
  ArrowRight,
  Zap
} from 'lucide-react';

export const Contact: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [messagesList, setMessagesList] = useState<ContactMessage[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('shlok_portfolio_messages');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  const [showInbox, setShowInbox] = useState(false);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Frontend validation
    if (!formData.name.trim()) {
      setStatus('error');
      setErrorMessage('Please provide your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setStatus('error');
      setErrorMessage('Please write a message with at least 10 characters.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    // Simulate sending process (can be hooked to EmailJS / Formspree / backend)
    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: `msg-${Date.now()}`,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject || 'Engineering Portfolio Inquiry',
        message: formData.message,
        timestamp: new Date().toLocaleString()
      };

      const updated = [newMessage, ...messagesList];
      setMessagesList(updated);
      localStorage.setItem('shlok_portfolio_messages', JSON.stringify(updated));

      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 800);
  };

  return (
    <section id="contact" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <Send className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Touch</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Interested in discussing an engineering internship, B.Tech hardware collaboration, or project consultation? Send a message directly.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className={`relative overflow-hidden p-6 sm:p-8 rounded-2xl border ${
              isDark ? 'bg-slate-900/80 border-cyan-500/20' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              {/* Subtle Electrical Blueprint Card Watermark */}
              <div 
                className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-10 dark:opacity-15"
                style={{
                  backgroundImage: `url(${circuitSchematicBg})`,
                  mixBlendMode: isDark ? 'screen' : 'multiply'
                }}
              />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Contact Information
                  </h3>
                  <Zap className="w-4 h-4 text-cyan-400" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                  Feel free to connect via email, phone, or professional networks.
                </p>

                <div className="space-y-4">
                
                {/* Location */}
                <div className={`p-4 rounded-xl border flex items-start gap-3.5 ${
                  isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-slate-400 block">Location</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-200">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>

                {/* Email */}
                <div className={`p-4 rounded-xl border flex items-center justify-between gap-3.5 ${
                  isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center gap-3.5 overflow-hidden">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div className="truncate">
                      <span className="text-[11px] font-mono uppercase text-slate-400 block">Email Address</span>
                      <a 
                        href={`mailto:${personalInfo.email}`} 
                        className="text-xs sm:text-sm font-semibold text-cyan-400 hover:underline truncate block"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy(personalInfo.email, 'email')}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 cursor-pointer shrink-0"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone */}
                <div className={`p-4 rounded-xl border flex items-center justify-between gap-3.5 ${
                  isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase text-slate-400 block">Phone</span>
                      <a 
                        href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                        className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-200 hover:text-cyan-400 dark:hover:text-cyan-400 transition-colors block"
                      >
                        {personalInfo.phone}
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy(personalInfo.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 cursor-pointer shrink-0"
                    title="Copy Phone"
                  >
                    {copiedField === 'phone' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

              </div>

              {/* Social Channels */}
              <div className="pt-6 mt-6 border-t border-slate-800/80 dark:border-slate-800 light:border-slate-200">
                <span className="text-xs font-mono uppercase text-slate-400 block mb-3">
                  Professional Profiles &amp; Code:
                </span>

                <div className="flex items-center gap-3">
                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3 rounded-xl border transition-all duration-200 ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-cyan-600'
                    }`}
                    title="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>

                  <a
                    href={personalInfo.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3 rounded-xl border transition-all duration-200 ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-cyan-600'
                    }`}
                    title="GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>

                  <a
                    href={personalInfo.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3 rounded-xl border transition-all duration-200 ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-cyan-600'
                    }`}
                    title="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
              </div>

            </div>

            {/* Test Inbox Button for Sent Inquiries */}
            {messagesList.length > 0 && (
              <div className="text-left">
                <button
                  onClick={() => setShowInbox(!showInbox)}
                  className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1.5 cursor-pointer"
                >
                  <Inbox className="w-4 h-4" />
                  <span>View Local Message History ({messagesList.length})</span>
                </button>

                {showInbox && (
                  <div className={`mt-3 p-4 rounded-xl border space-y-3 ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}>
                    {messagesList.map(msg => (
                      <div key={msg.id} className="text-xs border-b border-slate-800/40 pb-2 last:border-0 last:pb-0">
                        <div className="font-bold text-slate-900 dark:text-white flex justify-between">
                          <span>{msg.name}</span>
                          <span className="font-mono text-[10px] text-slate-400">{msg.timestamp}</span>
                        </div>
                        <div className="text-cyan-500 font-mono text-[11px]">{msg.email} &bull; {msg.subject}</div>
                        <p className="text-slate-600 dark:text-slate-400 mt-1">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-2xl border ${
              isDark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Fill out the form below to reach Shlok Kumar Sahu directly.
              </p>

              {/* Success Banner */}
              {status === 'success' && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold block">Message Sent Successfully!</strong>
                    <span>Thank you for reaching out. Your inquiry has been recorded and will receive a response promptly.</span>
                  </div>
                </div>
              )}

              {/* Error Banner */}
              {status === 'error' && (
                <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs sm:text-sm flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold block">Validation Alert</strong>
                    <span>{errorMessage || 'Please check the required fields and retry.'}</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Full Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono uppercase text-slate-400 mb-1">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all ${
                        isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono uppercase text-slate-400 mb-1">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="e.g. rahul@company.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all ${
                        isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Phone */}
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-mono uppercase text-slate-400 mb-1">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all ${
                        isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-mono uppercase text-slate-400 mb-1">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="e.g. Internship Opportunity / IoT Project"
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all ${
                        isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>

                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono uppercase text-slate-400 mb-1">
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Describe your query, organization, or project details..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all ${
                      isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                {/* Submit Button */}
                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-3.5 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
