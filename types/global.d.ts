export {};

declare global {
  /** Shared state between the page script and the WebGL sky (see lib/night-sky.js). */
  interface NightSkyState {
    ok?: boolean;
    progress?: number;
    stop?: number;
    vel?: number;
    fade?: number;
    dawn?: number;
    pulse?: (el: Element) => void;
  }
  interface Window {
    NightSky?: NightSkyState;
  }
}
