"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Contact() {
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const showToast = (copied: boolean) => {
    setToast(
      copied ? "Email copied" : "Copy failed. Select the email address to copy it manually.",
    );
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 4400);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(true);
    } catch {
      const input = document.createElement("textarea");
      input.value = PROFILE.email;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      try {
        showToast(document.execCommand("copy"));
      } catch {
        showToast(false);
      } finally {
        document.body.removeChild(input);
      }
    }
  };

  return (
    <section id="contact" className="section shell">
      <div className="rule" aria-hidden="true">
        <span>06 / CONTACT</span>
        <i />
        <span>INDEX 06 — 06</span>
      </div>

      <Reveal delay={40}>
        <div className="card contact">
          <div className="contact-grid">
            <div className="contact-inner">
              <span className="eyebrow">
                <span className="dot" aria-hidden="true" />
                {PROFILE.availability}
              </span>

              <h2 className="contact-title">
                Let&apos;s build something <span className="metal">that outlives the demo.</span>
              </h2>
              <p className="contact-sub">
                Internships, freelance data work, or a system that needs an owner — the inbox is
                open.
              </p>

              <div className="email-row">
                <span className="email-text" data-banna-skip="">
                  {PROFILE.email}
                </span>
                <button type="button" className="copy-btn" onClick={copy}>
                  Copy address
                </button>
                <a className="copy-btn copy-btn-solid" href={`mailto:${PROFILE.email}`}>
                  Email me ↗
                </a>
              </div>

              <div className="socials">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    className="social"
                    href={link.href}
                    target="_blank"
                    rel={
                      link.href === PROFILE.github || link.href === PROFILE.linkedin
                        ? "me noopener noreferrer"
                        : "noopener noreferrer"
                    }
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            </div>

            <aside className="contact-aside" aria-label="Contact coordinates">
              <div className="contact-meta">
                <span className="contact-meta-label">Base</span>
                <span className="contact-meta-value">{PROFILE.location}</span>
              </div>
              <div className="contact-meta">
                <span className="contact-meta-label">Roots</span>
                <span className="contact-meta-value">{PROFILE.hometown}</span>
              </div>
              <div className="contact-meta">
                <span className="contact-meta-label">Phone</span>
                <a className="contact-meta-value" href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}>
                  {PROFILE.phone}
                </a>
              </div>
              <div className="contact-meta">
                <a
                  className="contact-meta-value"
                  href={
                    "viber://chat?number=" + encodeURIComponent(PROFILE.phone.replace(/\s/g, ""))
                  }
                >
                  Open Viber ↗
                </a>
              </div>
              <div className="contact-meta">
                <span className="contact-meta-label">Canonical portfolio</span>
                <a
                  className="contact-meta-value"
                  href={PROFILE.canonicalWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  jagdishsah.com.np ↗
                </a>
              </div>
              <div className="contact-meta">
                <span className="contact-meta-label">Everything else</span>
                <a
                  className="contact-meta-value"
                  href={PROFILE.linksHub}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  url.jagdishsah.com.np ↗
                </a>
              </div>
              <div className="contact-status">
                <span className="status-dot" aria-hidden="true" />
                <span>Currently: 3rd Sem BCT · 0 backlogs · building V2 market engine</span>
              </div>
            </aside>
          </div>
        </div>
      </Reveal>

      <div
        className="toast"
        data-banna-skip=""
        data-show={Boolean(toast)}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
    </section>
  );
}
