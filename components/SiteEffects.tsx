"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { stops as STOPS } from "@/lib/site";
import { useSelection } from "./Selection";

/* Opacity ramp of the sky on phones: fade particles behind text-heavy stops. */
const FADE_ON = [1, 1, 1, 0, 1, 1, 0, 0];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) =>
  Array.from(c.querySelectorAll<T & Element>(s)) as T[];

/** Wrap each word of a heading in masked spans so it can slide up on reveal. */
function splitWords(el: HTMLElement) {
  if (el.dataset.split) return;
  el.dataset.split = "1";
  let i = 0;
  (function walk(node: Node) {
    Array.from(node.childNodes).forEach((ch) => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        (ch.textContent ?? "").split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) {
            frag.appendChild(document.createTextNode(" "));
            return;
          }
          const w = document.createElement("span");
          w.className = "w";
          const s = document.createElement("span");
          s.textContent = p;
          s.style.setProperty("--i", String(i++));
          w.appendChild(s);
          frag.appendChild(w);
        });
        node.replaceChild(frag, ch);
      } else if (ch.nodeType === 1 && (ch as Element).tagName !== "BR") walk(ch);
    });
  })(el);
}

/**
 * Page-wide behaviour: reveals, smooth scroll, section tracking for the sky + HUD,
 * sticky nav, magnetic buttons, glass edge light and in-page anchor scrolling.
 */
export function SiteEffects({ fixedStop, skyShape = true }: { fixedStop?: number; skyShape?: boolean } = {}) {
  const { setIntent } = useSelection();

  useEffect(() => {
    const d = document;
    const de = d.documentElement;
    const NS = (window.NightSky = window.NightSky || {});
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(
      t: Window | Document,
      ev: K,
      fn: (e: WindowEventMap[K]) => void,
      opts?: AddEventListenerOptions,
    ) => {
      t.addEventListener(ev, fn as EventListener, opts);
      cleanups.push(() => t.removeEventListener(ev, fn as EventListener, opts));
    };

    /* ---------- split headings ---------- */
    $$(".split").forEach(splitWords);

    /* ---------- reveals ---------- */
    // Inner pages have no .hero: their first section reveals as soon as it is in view.
    const hero = d.querySelector(".hero");
    const reveal = (el: Element) => el.classList.add("in");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          if (hero?.contains(e.target) && !de.classList.contains("ready")) return;
          reveal(e.target);
          io.unobserve(e.target);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    $$(".rv,.split").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());
    const lateReveal = window.setTimeout(() => {
      $$(".rv,.split").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) reveal(el);
      });
    }, 4000);
    cleanups.push(() => clearTimeout(lateReveal));

    const ready = () => {
      if (de.classList.contains("ready")) return;
      de.classList.add("ready");
      if (hero) $$(".rv,.split", hero).forEach(reveal);
    };
    if (reduce) ready();
    else {
      const r = requestAnimationFrame(() => setTimeout(ready, 80));
      const t = window.setTimeout(ready, 1500);
      cleanups.push(() => {
        cancelAnimationFrame(r);
        clearTimeout(t);
      });
    }

    /* ---------- measure stops ---------- */
    const stopEls = $$<HTMLElement>("[data-stop]");
    let tops: number[] = [];
    let padT: number[] = [];
    let docH = 0;
    let vh = innerHeight;
    let footH = 0;
    const measure = () => {
      vh = innerHeight;
      footH = d.querySelector("footer")?.offsetHeight ?? 0;
      const y = scrollY;
      tops = stopEls.map((s) => s.getBoundingClientRect().top + y);
      padT = stopEls.map((s) => parseFloat(getComputedStyle(s).paddingTop) || 0);
      docH = de.scrollHeight;
    };
    measure();
    on(window, "resize", measure);
    on(window, "load", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(d.body);
    cleanups.push(() => ro.disconnect());
    d.fonts?.ready.then(measure);

    const progress = () => {
      const f = scrollY + vh * 0.62;
      let P = 0;
      for (let j = 0; j < tops.length - 1; j++) P += clamp((f - (tops[j + 1] - vh * 0.35)) / (vh * 0.75), 0, 1);
      return P;
    };

    /* ---------- smooth wheel ---------- */
    let lenis: Lenis | null = null;
    if (!reduce && fine) {
      try {
        lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1.25, smoothWheel: true });
        cleanups.push(() => lenis?.destroy());
      } catch {
        lenis = null;
      }
    }

    /* ---------- magnetic buttons + glass edge light ---------- */
    let pm: PointerEvent | null = null;
    on(window, "pointermove", (e) => (pm = e), { passive: true });
    const glassLight = () => {
      if (!pm) return;
      const e = pm;
      pm = null;
      const g = (e.target as Element | null)?.closest?.(".glass") as HTMLElement | null;
      if (g) {
        const r = g.getBoundingClientRect();
        g.style.setProperty("--mx", `${e.clientX - r.left}px`);
        g.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    };
    if (fine && !reduce) {
      $$<HTMLElement>(".mag").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = e.clientX - r.left - r.width / 2;
          const y = e.clientY - r.top - r.height / 2;
          el.style.transform = `translate3d(${x * 0.22}px,${y * 0.32}px,0)`;
          el.style.setProperty("--bx", `${e.clientX - r.left}px`);
          el.style.setProperty("--by", `${e.clientY - r.top}px`);
        };
        const leave = () => {
          el.style.transition = "transform .7s cubic-bezier(.16,1,.3,1)";
          el.style.transform = "";
          setTimeout(() => (el.style.transition = ""), 700);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    /* ---------- main loop: sky state, hud, nav, progress bar ---------- */
    // HUD, dots and section-tracking tabs exist only on the home page.
    const hud = d.getElementById("hud");
    const hudI = d.getElementById("hud-i");
    const hudN = d.getElementById("hud-n");
    const dots = $$<HTMLAnchorElement>("#dots .dot");
    const tabEls = $$<HTMLAnchorElement>("#tabbar .tab[data-stops]").map((el) => ({
      el,
      stops: (el.dataset.stops ?? "").split(",").map(Number),
    }));
    const topbar = d.getElementById("topbar")!;
    const nav = d.getElementById("nav")!;
    let lastIdx = -1;
    let lastY = scrollY;
    let vel = 0;
    const st: { off: boolean | null; solid: boolean | null; pr: number } = { off: null, solid: null, pr: -1 };
    let raf = 0;

    const loop = (now: number) => {
      lenis?.raf(now);
      const y = scrollY;
      const dy = y - lastY;
      lastY = y;
      vel += (clamp(dy / (vh * 0.035), -1, 1) - vel) * 0.12;
      if (Math.abs(vel) < 1e-3) vel = 0;
      NS.vel = vel;
      if (fixedStop != null) {
        // Inner pages hold one sky shape; on phones it is dimmed behind the text.
        NS.progress = fixedStop;
        NS.stop = fixedStop;
        // skyShape=false keeps only the sky background (dots + glow), no particle shape.
        NS.fade = !skyShape ? 0 : innerWidth < 900 ? 0.25 : 1;
      } else {
      NS.progress = progress();

      const fy = y + vh * 0.42;
      let act = 0;
      for (let q = 1; q < tops.length; q++) if (tops[q] <= fy) act = q;
      if (y + vh >= docH - 2) act = tops.length - 1;
      NS.stop = act;
      if (innerWidth < 900 && FADE_ON[act]) {
        const stT = tops[act] - y;
        const ctT = stT + padT[act];
        NS.fade =
          0.08 + 0.92 * Math.min(clamp((vh * 0.18 - stT) / (vh * 0.18), 0, 1), clamp((ctT - vh * 0.28) / (vh * 0.14), 0, 1));
      } else NS.fade = 1;

      const off = y + vh > docH - footH * 0.6;
      if (off !== st.off) {
        st.off = off;
        hud?.classList.toggle("off", off);
      }
      if (act !== lastIdx && STOPS[act]) {
        lastIdx = act;
        if (hudI) hudI.textContent = `${STOPS[act].num} / 06`;
        if (hudN) hudN.textContent = STOPS[act].label;
        dots.forEach((b, i) => {
          b.classList.toggle("on", i === act);
          if (i === act) b.setAttribute("aria-current", "true");
          else b.removeAttribute("aria-current");
        });
        tabEls.forEach(({ el, stops }) => {
          const hit = stops.includes(act);
          el.classList.toggle("on", hit);
          if (hit) el.setAttribute("aria-current", "true");
          else el.removeAttribute("aria-current");
        });
      }
      }
      const pr = Math.round(clamp(y / Math.max(docH - vh, 1), 0, 1) * 1000) / 1000;
      if (pr !== st.pr) {
        st.pr = pr;
        topbar.style.transform = `scaleX(${pr})`;
      }
      const solid = y > 40;
      if (solid !== st.solid) {
        st.solid = solid;
        nav.classList.toggle("solid", solid);
      }
      if (fine) glassLight();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    cleanups.push(() => cancelAnimationFrame(raf));

    /* ---------- in-page anchors ---------- */
    const go = (hash: string) => {
      const t = hash === "#top" ? d.body : d.querySelector<HTMLElement>(hash);
      if (!t) return;
      if (lenis) lenis.scrollTo(hash === "#top" ? 0 : t, { duration: 1.5, easing: (x) => 1 - Math.pow(1 - x, 4) });
      else t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    on(d, "click", (e) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!a) return;
      const h = a.getAttribute("href")!;
      if (h.length < 2) return;
      e.preventDefault();
      const intent = a.getAttribute("data-intent");
      if (intent === "project" || intent === "question") setIntent(intent);
      go(h);
      if (h === "#talk" && fine) {
        setTimeout(() => d.getElementById("f-name")?.focus({ preventScroll: true }), 1500);
      }
    });

    return () => cleanups.forEach((fn) => fn());
  }, [setIntent, fixedStop, skyShape]);

  return null;
}
