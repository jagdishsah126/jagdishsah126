"use client";

import { useState } from "react";
import { Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { PORTFOLIO_DATA } from "../../data/portfolioData";

const { personal } = PORTFOLIO_DATA;
const phone = personal.phone.replace(/\s/g, "");
const channels = [
  { label: "Email", href: `mailto:${personal.email}`, value: personal.email, icon: Mail },
  { label: "Phone", href: `tel:${phone}`, value: personal.phone, icon: Phone },
  {
    label: "WhatsApp",
    href: `https://wa.me/${phone.slice(1)}`,
    value: personal.phone,
    icon: MessageCircle,
  },
  {
    label: "Viber",
    href: `viber://chat?number=${encodeURIComponent(phone)}`,
    value: personal.phone,
    icon: MessageCircle,
  },
];

export default function ContactTab() {
  const [status, setStatus] = useState("");

  async function copy(label: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(`${label} copied.`);
    } catch {
      setStatus(`Copy unavailable. Select the ${label.toLowerCase()} above to copy it manually.`);
    }
  }

  function compose(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Message from ${data.get("name")} via ${personal.domain}`;
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <header className="page-intro">
        <p className="kicker">Contact · Pokhara, Nepal</p>
        <h1 className="display">
          Send a <em>note</em>
        </h1>
        <p>
          Have a question about a project, an engineering opportunity, or an idea for working with
          NEPSE data? I’d love to hear from you.
        </p>
      </header>
      <div className="split contact">
        <div>
          {channels.map(({ label, href, value, icon: Icon }) => (
            <div key={label} className="channel">
              <div>
                <h2 className="kicker">
                  <Icon size={15} /> {label}
                </h2>
                <a href={href}>{value}</a>
              </div>
              <button onClick={() => copy(label, value)} aria-label={`Copy ${label}`}>
                <Copy size={18} />
              </button>
            </div>
          ))}
          <p className="copy-status" role="status">
            {status}
          </p>
        </div>
        <form onSubmit={compose} method="post" action={`mailto:${personal.email}`}>
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" />
          </label>
          <label>
            Your email
            <input name="email" autoComplete="email" type="email" required maxLength={254} />
          </label>
          <label>
            Message
            <textarea name="message" required rows={5} maxLength={1500} />
          </label>
          <button type="submit" className="pill">
            <Mail size={16} /> Open email draft
          </button>
          <p>
            Review and send the draft in your email app. If it doesn’t open, copy my address and
            send your note directly.
          </p>
        </form>
      </div>
    </>
  );
}
