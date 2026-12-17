"use client";

import { useState } from "react";
import { faqs } from "@/lib/site";

type QA = { q: string; a: string };

/** Accordion; the first question starts open. Defaults to the home page `faqs`. */
export function Faq({ items = faqs }: { items?: readonly QA[] }) {
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set([0]));

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="qa rv" style={{ "--d": "120ms" } as React.CSSProperties}>
      {items.map((f, i) => {
        const isOpen = open.has(i);
        return (
          <div key={f.q} className={isOpen ? "qa-i open" : "qa-i"}>
            <button
              type="button"
              className="qa-b"
              aria-expanded={isOpen}
              id={`qa${i + 1}`}
              onClick={() => toggle(i)}
            >
              {f.q}
              <i aria-hidden="true" />
            </button>
            <div className="qa-p" role="region" aria-labelledby={`qa${i + 1}`}>
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
