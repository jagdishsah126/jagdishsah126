'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Globe, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon, FacebookIcon, InstagramIcon, WhatsAppIcon } from '@/components/icons/BrandIcons';
import { useState } from 'react';
import { PERSONAL, SOCIAL_LINKS } from '@/data/site';
import { prepareContactDraft } from '@/lib/contact-draft';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const draft = prepareContactDraft(PERSONAL.email, formData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) {
      setStatus('Please enter your name, email and message.');
      return;
    }
    setStatus('Email draft requested. Nothing is sent by this website; if your mail app did not open, copy the draft below.');
    window.location.href = draft.url;
  };

  const copyDraft = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.text);
      setStatus('Draft copied. Paste it into your email app to send.');
    } catch {
      setStatus('Copy was unavailable. Select and copy the draft text below.');
    }
  };

  return (
    <main className="min-h-screen py-12 md:py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12 md:mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Get In Touch</h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Have an idea, project, or want to discuss NEPSE data and web engineering? Let&apos;s connect!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-1 space-y-8"
        >
          <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Contact Details</h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Email</h3>
                  <a href={`mailto:${PERSONAL.email}`} className="text-gray-900 dark:text-white font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all">
                    {PERSONAL.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Phone / WhatsApp / Viber</h3>
                  <a href={`tel:${PERSONAL.phone.replace(/\s/g, '')}`} className="text-gray-900 dark:text-white font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors block">
                    {PERSONAL.phone}
                  </a>
                  <div className="flex flex-wrap items-center gap-3 mt-1">
                    <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="text-xs text-green-600 dark:text-green-400 hover:underline flex items-center gap-1">
                      <WhatsAppIcon className="w-3.5 h-3.5" /> WhatsApp
                    </a>
                    <a href="viber://chat?number=%2B9779702406668" className="text-xs text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5" /> Viber
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Location</h3>
                  <p className="text-gray-900 dark:text-white font-medium">
                    Pokhara, Nepal
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Home: {PERSONAL.hometown}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full flex items-center justify-center shrink-0">
                  <Globe size={24} />
                </div>
                <div>
                  <h3 className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Website &amp; Links</h3>
                  <a href={PERSONAL.website} target="_blank" rel="noopener noreferrer" className="text-gray-900 dark:text-white font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors block">
                    {PERSONAL.domain}
                  </a>
                  <a href={SOCIAL_LINKS.linksHub} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    All live projects
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-700">
              <h3 className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-4">Connect on Socials</h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 text-blue-600 hover:bg-blue-600 hover:text-white rounded-full flex items-center justify-center transition-all shadow-sm"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-5 h-5" />
                </a>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="w-10 h-10 bg-pink-50 dark:bg-pink-900/20 text-pink-600 hover:bg-gradient-to-tr hover:from-yellow-500 hover:to-pink-600 hover:text-white rounded-full flex items-center justify-center transition-all shadow-sm"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 text-blue-700 hover:bg-blue-700 hover:text-white rounded-full flex items-center justify-center transition-all shadow-sm"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-green-50 dark:bg-green-900/20 text-green-600 hover:bg-green-600 hover:text-white rounded-full flex items-center justify-center transition-all shadow-sm"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
                <a
                  href={SOCIAL_LINKS.githubMain}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="w-10 h-10 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-black hover:text-white rounded-full flex items-center justify-center transition-all shadow-sm"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2"
        >
          <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-full">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Prepare an Email</h2>

            <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">This form prepares a draft locally. It does not send or store your message on a server.</p>
            <form onSubmit={handleSubmit} onChange={() => setStatus('')} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name" name="name" autoComplete="name" maxLength={120}
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all dark:text-white"
                    placeholder="e.g. John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Email</label>
                  <input
                    type="email"
                    id="email" name="email" autoComplete="email" maxLength={254}
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all dark:text-white"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subject (optional)</label>
                <input
                  type="text"
                  id="subject" name="subject" maxLength={160}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all dark:text-white"
                  placeholder="Project Collaboration / NEPSE Inquiry / General"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea
                  id="message" name="message" maxLength={2500}
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none dark:text-white"
                  placeholder="Tell me about your project or message..."
                ></textarea>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
                >
                  Open email draft
                  <Send size={18} />
                </button>
                <button type="button" onClick={copyDraft} disabled={!draft} className="min-h-12 px-5 rounded-xl border border-gray-300 dark:border-gray-600 font-medium disabled:opacity-50">Copy draft</button>
              </div>
              <p role="status" aria-live="polite" className="text-sm text-gray-700 dark:text-gray-300">{status}</p>
              {draft && (
                <details className="rounded-lg border border-gray-200 dark:border-gray-700 p-3">
                  <summary className="cursor-pointer text-sm font-semibold">Preview or manually copy draft</summary>
                  <label htmlFor="draft-preview" className="sr-only">Prepared email draft</label>
                  <textarea id="draft-preview" readOnly value={draft.text} rows={7} className="mt-3 w-full rounded-lg bg-gray-50 dark:bg-gray-900 p-3 text-sm" />
                </details>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
