"use client";

import { useRef, useState, type FormEvent } from "react";
import { serviceOptions } from "@/lib/site";
import { useSelection } from "./Selection";

/** Contact form: posts to /api/contact (saved in MongoDB), then shows the thank-you state. */
export function ContactForm() {
  const { services, setService, intent, setIntent } = useSelection();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const question = intent === "question";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent: get("intent"),
          services: question ? [] : fd.getAll("services[]").map(String),
          name: get("name"),
          email: get("email"),
          company: get("company"),
          message: get("message"),
          website: get("website"),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Could not send right now. Please try again.");
      setSentTo(get("name").split(" ")[0]);
      if (btn.current) window.NightSky?.pulse?.(btn.current);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send right now. Please try again.");
    } finally {
      setSending(false);
    }
  }

  // The reveal class lives on a wrapper with a fixed className: React rewrites this
  // element's className on every state change, which would drop the added "in" class.
  const cls = ["fbox", "glass", question && "question", sentTo !== null && "sent"]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="rv" style={{ "--d": "120ms" } as React.CSSProperties}>
    <div className={cls} id="fbox">
      <form id="cform" name="contact" onSubmit={onSubmit}>
        <div className={question ? "seg q2" : "seg"} role="radiogroup" aria-label="What brings you here">
          <input
            type="radio"
            name="intent"
            id="i-p"
            value="Free preview"
            checked={!question}
            onChange={() => setIntent("project")}
          />
          <label htmlFor="i-p">Free preview</label>
          <input
            type="radio"
            name="intent"
            id="i-q"
            value="Question"
            checked={question}
            onChange={() => setIntent("question")}
          />
          <label htmlFor="i-q">Just a question</label>
          <span className="knob" aria-hidden="true" />
        </div>

        <div className="proj-only">
          <span className="fl-lab">
            What do you need? <small>Pick any, or none.</small>
          </span>
          <div className="chips">
            {serviceOptions.map((o) => (
              <label key={o.value}>
                <input
                  type="checkbox"
                  name="services[]"
                  value={o.value}
                  checked={services.has(o.value)}
                  onChange={(e) => setService(o.value, e.target.checked)}
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="frow">
          <label className="fld">
            <span>Your name</span>
            <input name="name" id="f-name" autoComplete="name" required placeholder="Jane Smith" />
          </label>
          <label className="fld">
            <span>Email</span>
            <input type="email" name="email" autoComplete="email" required placeholder="jane@company.com" />
          </label>
        </div>
        <label className="fld">
          <span>
            Company or current website <small>(optional)</small>
          </span>
          <input name="company" autoComplete="organization" placeholder="company.com" />
        </label>
        <label className="fld">
          <span>{question ? "What would you like to know?" : "Tell us about your company"}</span>
          <textarea
            name="message"
            data-lenis-prevent
            required
            placeholder={
              question
                ? "Ask anything. Pricing, timing, whether we're a good fit."
                : "What you do, who you sell to, and what you want the website to achieve."
            }
          />
        </label>
        {/* honeypot for bots, hidden from people */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
        {error && (
          <p className="ferr" role="alert">
            {error}
          </p>
        )}
        <div className="fbtm">
          <small>
            No newsletter, no spam. Just a reply. <a href="#">Privacy</a>
          </small>
          <button className="btn mag" type="submit" ref={btn} disabled={sending} aria-busy={sending}>
            {sending ? "Sending…" : "Send it over"} <span className="ar">&rarr;</span>
          </button>
        </div>
      </form>

      <div className="ok" role="status" aria-live="polite">
        {/* eslint-disable-next-line @next/next/no-img-element -- brand mark */}
        <img src="/logo-mark.png" alt="" width={225} height={225} aria-hidden="true" />
        <h3>{sentTo ? `Got it, ${sentTo}. Thank you.` : "Got it. Thank you."}</h3>
        <p>We&apos;ll read it properly and get back to you.</p>
      </div>
    </div>
    </div>
  );
}
