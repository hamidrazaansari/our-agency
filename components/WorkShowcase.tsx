"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Flag } from "@/components/Flag";
import { Icon } from "@/components/icons";
import { work } from "@/lib/site";

/** Accent per project, cycled: site blue / deep blue / teal-cyan (cyan darkened for text contrast on white). */
const accents = ["#2557f5", "#0e8fa8", "#1a44d6", "#0e8fa8"];
const AUTOPLAY_MS = 4200;

/**
 * Work showcase: one large live preview (full 16:10 screenshot, never cropped) beside a list of all projects.
 * Hover or focus a row to preview it; it auto-advances while idle. On touch, the first tap previews and the second opens the site.
 */
export function WorkShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const pointer = useRef<string>("mouse");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % work.length), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [active, paused, reduced]);

  const cur = work[active];
  const accent = accents[active % accents.length];

  return (
    <div
      className="wshow rv"
      style={{ "--acc": accent, "--dur": `${AUTOPLAY_MS}ms` } as CSSProperties}
      data-paused={paused || reduced ? "" : undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="wprev">
        <div className="wglow" aria-hidden="true" />
        <div className="wwin">
          <div className="wbar">
            <span className="wdots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="wurl">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9h-13z" />
              </svg>
              {cur.domain}
            </span>
            <span className="wlive">
              <i aria-hidden="true" />
              Live
            </span>
          </div>
          <div className="wimgs">
            {work.map((w, i) => (
              /* eslint-disable-next-line @next/next/no-img-element -- static screenshots, exact sizing from CSS */
              <img
                key={w.name}
                src={w.image}
                alt={i === active ? `${w.name} website homepage` : ""}
                aria-hidden={i === active ? undefined : true}
                className={i === active ? "on" : undefined}
                width={960}
                height={600}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            ))}
          </div>
        </div>
      </div>

      <ol className="wlist">
        {work.map((w, i) => (
          <li key={w.name} className={i === active ? "on" : undefined} style={{ "--acc": accents[i % accents.length] } as CSSProperties}>
            <a
              href={w.href ?? "#work"}
              {...(w.href ? { target: "_blank", rel: "noopener" } : {})}
              onPointerDown={(e) => (pointer.current = e.pointerType)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={(e) => {
                if (pointer.current !== "mouse" && i !== active) {
                  e.preventDefault();
                  setActive(i);
                }
              }}
            >
              <span className="wi">{String(i + 1).padStart(2, "0")}</span>
              <span className="wtxt">
                <b>{w.name}</b>
                <small>
                  <Flag code={w.flag} />
                  {w.kind}
                </small>
              </span>
              <span className="wgo" aria-hidden="true">
                <Icon id="out" />
              </span>
              <span className="wprog" aria-hidden="true" key={i === active ? `p${active}` : undefined} />
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
