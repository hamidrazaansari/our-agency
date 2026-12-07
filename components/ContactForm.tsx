"use client";

import { useRef, useState, type FormEvent } from "react";
import { serviceOptions } from "@/lib/site";
import { Icon } from "./icons";
import { useSelection } from "./Selection";

/**
 * Contact form, UI only. Submitting shows the thank-you state without sending anything.
 * To wire it up later, post `new FormData(form)` to your endpoint inside onSubmit.
 */
export function ContactForm() {
  const { services, setService, intent, setIntent } = useSelection();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const question = intent === "question";

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("name") ?? "").trim().split(" ")[0];
    setSentTo(name);
    if (btn.current) window.NightSky?.pulse?.(btn.current);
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
        <div className="fbtm">
          <small>
            No newsletter, no spam. Just a reply. <a href="#">Privacy</a>
          </small>
          <button className="btn mag" type="submit" ref={btn}>
            Send it over <span className="ar">&rarr;</span>
          </button>
        </div>
      </form>

      <div className="ok" role="status" aria-live="polite">
        <Icon id="spk" />
        <h3>{sentTo ? `Got it, ${sentTo}. Thank you.` : "Got it. Thank you."}</h3>
        <p>We&apos;ll read it properly and get back to you.</p>
      </div>
    </div>
    </div>
  );
}
