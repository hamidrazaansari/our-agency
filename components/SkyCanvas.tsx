"use client";

import { useEffect, useRef } from "react";
import { startNightSky } from "@/lib/night-sky";

/** Phones keep the animated background (dot grid, glow, touch ripple) but get no particle shapes. */
const PHONE = "(max-width: 900px)";

/** Fixed full-screen WebGL particle sky behind the page. Falls back to a CSS gradient. */
export function SkyCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const mq = matchMedia(PHONE);
    let stop: (() => void) | null = null;
    let phone: boolean | null = null;

    const sync = () => {
      if (mq.matches === phone) return;
      phone = mq.matches;
      // A WebGL canvas keeps its context, so restarting on the same element reuses it.
      stop?.();
      stop = startNightSky(cv, { shapes: !phone });
      if (!window.NightSky?.ok) {
        cv.style.display = "none";
        document.body.style.background =
          "radial-gradient(120% 70% at 75% 30%,#f3f7ff 0,#fafcff 50%,#ffffff 100%) fixed";
      }
    };

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return <canvas id="sky" ref={ref} aria-hidden="true" />;
}
