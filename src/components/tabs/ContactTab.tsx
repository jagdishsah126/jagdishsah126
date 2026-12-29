"use client";
import { ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Copy, Send } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Social } from "../nocturne/Frame";

const { personal } = PORTFOLIO_DATA;
const phone = personal.phone.replace(/\s/g, "");
const channels = [
  ["Email", personal.email, "mailto:" + personal.email],
  ["Phone", personal.phone, "tel:" + phone],
  ["Viber", personal.phone, "viber://chat?number=" + encodeURIComponent(phone)],
];
export default function ContactTab() {
  const [status, report] = useState("");
  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      report(label + " copied.");
    } catch {
      report("Select and copy this text manually — " + value);
    }
  }
  function checkText(field: HTMLInputElement | HTMLTextAreaElement) {
    field.setCustomValidity(
      field.value.trim() ? "" : "Enter more than spaces.",
    );
  }
  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent("A message from " + form.get("name"));
    const body = encodeURIComponent(
      form.get("message") +
        "\n\n" +
        form.get("name") +
        "\n" +
        form.get("email"),
    );
    window.location.href =
      "mailto:" + personal.email + "?subject=" + subject + "&body=" + body;
  }
  return (
    <>
      <header className="intro">
        <div>
          <small>07 / Correspondence</small>
          <h1>
            Get in <em>touch.</em>
          </h1>
        </div>
        <p>
          What are you working on? Tell me about a project, a tricky problem or
          a place I should visit in Nepal.
        </p>
      </header>
      <div className="mailCard">
        <form onSubmit={compose}>
          <small>From</small>
          <label>
            Your name
            <input
              onChange={(e) => checkText(e.currentTarget)}
              autoComplete="name"
              name="name"
              required
              maxLength={80}
            />
          </label>
          <label>
            Your email
            <input
              type="email"
              autoComplete="email"
              name="email"
              required
              maxLength={180}
            />
          </label>
          <label>
            Dear Jagdish,
            <textarea
              onChange={(e) => checkText(e.currentTarget)}
              name="message"
              required
              maxLength={1200}
              rows={5}
              placeholder="I wanted to tell you about…"
            />
          </label>
          <button className="letter">
            <Send size={16} /> Open email draft
          </button>
          <p>
            Review and send in your email app. Nothing is sent from this page.
          </p>
        </form>
        <aside>
          <small>To</small>
          <h2>{personal.name}</h2>
          <p>{personal.location}</p>
          {channels.map(([label, value, url]) => (
            <div className="channel" key={label}>
              <div>
                <small>{label}</small>
                <a href={url}>{value}</a>
              </div>
              <button
                aria-label={"Copy " + label}
                title={"Copy " + label}
                onClick={() => copy(label, value)}
              >
                <Copy size={18} />
              </button>
            </div>
          ))}
          <p role="status">{status}</p>
        </aside>
      </div>
      <div className="actions">
        <a href={personal.githubMain}>
          GitHub <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <Social />
      </div>
    </>
  );
}
