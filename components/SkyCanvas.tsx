"use client";

import { useEffect, useRef } from "react";
import { startNightSky } from "@/lib/night-sky";

/** Fixed full-screen WebGL particle sky behind the page. Falls back to a CSS gradient. */
export function SkyCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const stop = startNightSky(cv);
    if (!window.NightSky?.ok) {
      cv.style.display = "none";
      document.body.style.background =
        "radial-gradient(120% 70% at 75% 30%,#ece8fb 0,#f4f1fb 50%,#f7f5fb 100%) fixed";
    }
    return stop;
  }, []);

  return <canvas id="sky" ref={ref} aria-hidden="true" />;
}
