"use client";

import React, { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "../../data/portfolioData";
import { playClickSound } from "../../utils/audio";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  MessageSquare,
} from "lucide-react";

export default function ContactTab() {
  const { personal } = PORTFOLIO_DATA;
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (text: string, field: string) => {
    playClickSound();
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      // Fall through to the legacy copy path below.
    }

    if (!copied) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (!copied) return;

    setCopiedField(field);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedField(null);
      copyTimerRef.current = null;
    }, 2000);
  };

  const copyLabel = (field: string, label: string) =>
    copiedField === field ? `${label} copied` : `Copy ${label}`;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();
    const subject = encodeURIComponent(`Message from ${senderName || "Visitor"} via jagdishsah.com.np`);
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Contact Us</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">
          Get in Touch &amp; <span className="cosmic-gradient-text">Connect</span>
        </h1>
        <p className="text-sm md:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
          Open for engineering opportunities, quantitative market data collaborations, or human-agent AI projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Direct Channels & Socials */}
        <div className="space-y-3.5">
          <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
            Direct Communication Channels
          </h2>

          {/* Email */}
          <div className="cosmic-glass p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-slate-400 block uppercase">
                  Email Address
                </span>
                <a
                  href={`mailto:${personal.email}`}
                  className="text-xs md:text-sm font-mono text-slate-200 hover:text-cyan-300 hover:underline break-all"
                >
                  {personal.email}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(personal.email, "email")}
              aria-label={copyLabel("email", "email address")}
              className="shrink-0 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
              title="Copy Email"
            >
              {copiedField === "email" ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Phone & WhatsApp */}
          <div className="cosmic-glass p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-xl bg-violet-500/10 text-violet-300 border border-violet-500/20 shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-slate-400 block uppercase">
                  Phone / WhatsApp
                </span>
                <a
                  href={`tel:${personal.phone}`}
                  className="text-xs md:text-sm font-mono text-slate-200 hover:text-violet-300 hover:underline"
                >
                  {personal.phone}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(personal.phone, "phone")}
              aria-label={copyLabel("phone", "phone number")}
              className="shrink-0 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
              title="Copy Phone"
            >
              {copiedField === "phone" ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Viber */}
          <div className="cosmic-glass p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-xl bg-purple-500/10 text-purple-300 border border-purple-500/20 shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-slate-400 block uppercase">
                  Viber
                </span>
                <a
                  href="viber://chat?number=%2B9779702406668"
                  className="text-xs md:text-sm font-mono text-slate-200 hover:text-purple-300 hover:underline"
                >
                  +977 9702406668
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy("+977 9702406668", "viber")}
              aria-label={copyLabel("viber", "Viber number")}
              className="shrink-0 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
              title="Copy Viber Number"
            >
              {copiedField === "viber" ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Current Coordinates */}
          <div className="cosmic-glass p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-slate-400 block uppercase">
                  Current Coordinates
                </span>
                <span className="text-xs md:text-sm font-mono text-slate-200">
                  IOE WRC / Bishnupur, Siraha, Nepal
                </span>
              </div>
            </div>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {copiedField ? `${copiedField} copied to clipboard.` : ""}
          </p>

          {/* Social Profiles Grid */}
          <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400 pt-2 mb-1">
            Social & Developer Networks
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/jagdish.sah.king/"
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-glass p-3 text-center hover:border-blue-400/50 hover:bg-blue-500/10 transition-all group flex flex-col items-center justify-center gap-1"
            >
              <span className="text-sm font-bold text-blue-400">Facebook</span>
              <span className="text-[10px] font-mono text-slate-400 group-hover:text-slate-200 flex items-center justify-center gap-1 break-all">
                <span>@jagdish.sah.king</span>
                <ExternalLink className="w-2.5 h-2.5 shrink-0" />
              </span>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/jagdish___sah/"
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-glass p-3 text-center hover:border-pink-400/50 hover:bg-pink-500/10 transition-all group flex flex-col items-center justify-center gap-1"
            >
              <span className="text-sm font-bold text-pink-400">Instagram</span>
              <span className="text-[10px] font-mono text-slate-400 group-hover:text-slate-200 flex items-center justify-center gap-1 break-all">
                <span>@jagdish___sah</span>
                <ExternalLink className="w-2.5 h-2.5 shrink-0" />
              </span>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/jagdishsah126"
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-glass p-3 text-center hover:border-amber-400/50 hover:bg-amber-500/10 transition-all group flex flex-col items-center justify-center gap-1"
            >
              <span className="text-sm font-bold text-amber-300">GitHub</span>
              <span className="text-[10px] font-mono text-slate-400 group-hover:text-slate-200 flex items-center justify-center gap-1 break-all">
                <span>@jagdishsah126</span>
                <ExternalLink className="w-2.5 h-2.5 shrink-0" />
              </span>
            </a>
          </div>
        </div>

        {/* Message Composer Form */}
        <div className="cosmic-glass p-6 md:p-7 flex flex-col justify-between">
          <form onSubmit={handleSend} className="space-y-3.5">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-white">
                Send a Direct Message
              </h2>
            </div>

            <div>
              <label
                htmlFor="contact-name"
                className="text-[10px] font-mono uppercase text-slate-400 block mb-1"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="e.g. Alex Mercer"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="text-[10px] font-mono uppercase text-slate-400 block mb-1"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="name@domain.com"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="text-[10px] font-mono uppercase text-slate-400 block mb-1"
              >
                Message Content
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your project inquiry, trading question, or note here..."
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 resize-y min-h-[7rem]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-mono font-bold text-xs uppercase tracking-wider shadow-[0_4px_16px_rgba(56,189,248,0.35)] transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Message</span>
            </button>
          </form>

          <div className="pt-3 mt-3 border-t border-white/10 text-[10px] font-mono text-slate-400 text-center">
            Zero Tracking • Direct Client Mail Relay
          </div>
        </div>
      </div>
    </div>
  );
}
