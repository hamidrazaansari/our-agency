/* eslint-disable @next/next/no-html-link-for-pages -- plain <a> on purpose: each page boots the
   WebGL sky, smooth scroll and reveal effects on load, so a full page load is the safe switch. */
import type { CSSProperties } from "react";
import { ServicesMenu } from "@/components/ServicesMenu";
import { site } from "@/lib/site";

/** Reveal delay helper: style={d(150)} sets --d:150ms */
export const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Small numbered section label above a heading. */
export function Lab({ num, children }: { num: string; children: string }) {
  return (
    <span className="lab rv">
      <i>{num}</i>
      <span>{children}</span>
    </span>
  );
}

export type PagePath = "/" | "/services" | "/about" | "/faq" | "/contact";

/** Main navigation, after the service dropdowns. Real pages (not #anchors) so search engines can follow them. */
const links: { href: PagePath; label: string }[] = [
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ current }: { current: PagePath }) {
  const home = current === "/";
  return (
    <header className="nav" id="nav">
      <a className="logo" href={home ? "#top" : "/"} aria-label={`${site.brand} home`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- exact brand logo sizing via CSS */}
        <img src="/logo.png" alt={site.brand} width={813} height={188} decoding="async" />
      </a>
      <nav className="nav-links" aria-label="Main">
        <ServicesMenu label="Website Services" group="web" current={current === "/services"} />
        <ServicesMenu label="Digital Marketing" group="marketing" current={current === "/services"} />
        <ServicesMenu label="Services" current={current === "/services"} />
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            aria-current={l.href === current ? "page" : undefined}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav-r">
        <a className="btn sm mag" href={home || current === "/contact" ? "#talk" : "/contact"} data-intent="project">
          Start a project <span className="ar">&rarr;</span>
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="mark rv" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- footer brand wordmark */}
        <img src="/logo.png" alt="" width={813} height={188} loading="lazy" decoding="async" />
      </div>
      <div className="foot">
        <div>
          <p>
            <b>{site.footerLine.bold}</b> {site.footerLine.rest}
          </p>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>
              <a href="/contact">Start a project</a>
            </li>
            <li>
              <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Site</h4>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/services">Services</a>
            </li>
            <li>
              <a href="/about">About</a>
            </li>
            <li>
              <a href="/faq">FAQ</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="legal">
        &copy; {site.year} {site.brand} &middot; {site.legalName} &middot; <a href="#">Privacy policy</a>
      </p>
    </footer>
  );
}

const pageTabs: { href: PagePath; label: string; icon: string; cta?: boolean }[] = [
  { href: "/", label: "Home", icon: "M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" },
  { href: "/services", label: "Services", icon: "M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z" },
  { href: "/contact", label: "Start", icon: "M12 5v14M5 12h14", cta: true },
  { href: "/about", label: "About", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0" },
  { href: "/faq", label: "FAQ", icon: "M12 21a9 9 0 1 0-9-9c0 1.6.4 3 1.1 4.3L3 21l4.7-1.1A9 9 0 0 0 12 21zM9.6 9.6a2.4 2.4 0 1 1 3.4 2.2c-.6.3-1 .8-1 1.5v.4M12 16.5v.01" },
];

/** Phone-only bottom tab bar for inner pages: links to pages, current one lit. */
export function PageTabBar({ current }: { current: PagePath }) {
  return (
    <nav className="tabbar" id="tabbar" aria-label="Pages">
      {pageTabs.map((t) => {
        const on = t.href === current;
        return (
          <a
            key={t.href}
            href={t.href}
            className={["tab", t.cta && "cta", on && "on"].filter(Boolean).join(" ")}
            aria-current={on ? "page" : undefined}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={t.icon} />
            </svg>
            <span>{t.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
