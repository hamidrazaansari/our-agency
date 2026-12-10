import type { CSSProperties } from "react";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { Flag } from "@/components/Flag";
import { Icon, SpriteDefs } from "@/components/icons";
import { SelectionProvider } from "@/components/Selection";
import { ServiceRows } from "@/components/ServiceRows";
import { SiteEffects } from "@/components/SiteEffects";
import { SkyCanvas } from "@/components/SkyCanvas";
import { aboutTags, capabilities, heroStats, principles, services, site, steps, stops, work } from "@/lib/site";

/** Reveal delay helper: style={d(150)} sets --d:150ms */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const tabs = [
  { href: "#start", label: "Home", stops: "0,1", icon: "M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" },
  { href: "#services", label: "Services", stops: "2", icon: "M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z" },
  { href: "#talk", label: "Start", stops: "6", icon: "M12 5v14M5 12h14", cta: true },
  { href: "#work", label: "Work", stops: "3,4,5", icon: "M3.5 7.5h17v12h-17zM8.5 7.5V5h7v2.5M3.5 12.5h17" },
  { href: "#faq", label: "FAQ", stops: "7", icon: "M12 21a9 9 0 1 0-9-9c0 1.6.4 3 1.1 4.3L3 21l4.7-1.1A9 9 0 0 0 12 21zM9.6 9.6a2.4 2.4 0 1 1 3.4 2.2c-.6.3-1 .8-1 1.5v.4M12 16.5v.01" },
];

function Lab({ num, children }: { num: string; children: string }) {
  return (
    <span className="lab rv">
      <i>{num}</i>
      <span>{children}</span>
    </span>
  );
}

export default function Home() {
  return (
    <SelectionProvider>
      <SpriteDefs />
      <a className="skip" href="#talk">
        Skip to contact form
      </a>
      <SkyCanvas />
      <div className="topbar" id="topbar" aria-hidden="true" />

      <header className="nav" id="nav">
        <a className="logo" href="#top" aria-label={`${site.brand} home`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- exact brand logo sizing via CSS */}
          <img src="/logo.png" alt={site.brand} width={813} height={188} decoding="async" />
        </a>
        <nav className="nav-links" aria-label="Main">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#how">Process</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="nav-r">
          <a className="btn sm mag" href="#talk" data-intent="project">
            Start a project <span className="ar">&rarr;</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* 00 START */}
        <section className="stop hero" data-stop="Start" id="start">
          <div className="col">
            <span className="lab since rv">{site.since}</span>
            <h1 className="h1 split">
              Make your brand
              <br />
              the <em>obvious</em>
              <br />
              choice.
            </h1>
            <p className="lead rv" style={d(300)}>
              Strategy, design, websites and marketing from one team. We shape how people see you, then put you in
              front of the ones ready to buy.
            </p>
            <div className="ctas rv" style={d(420)}>
              <a className="btn mag" href="#talk" data-intent="project">
                Start a project <span className="ar">&rarr;</span>
              </a>
              <a className="ghost mag" href="#services">
                See what we do
              </a>
            </div>
            <ul className="stats rv" style={d(540)} aria-label="Why work with us">
              {heroStats.map((s) => (
                <li key={s.big} className="glass">
                  <b>{s.big}</b>
                  <span>{s.small}</span>
                </li>
              ))}
            </ul>
          </div>
          <span className="cue" aria-hidden="true">
            Scroll
          </span>
        </section>

        {/* 01 CAPABILITIES */}
        <section className="stop orb-m" data-stop="Capabilities" id="do">
          <div className="col">
            <Lab num="01">Capabilities</Lab>
            <h2 className="h2 split">
              One team. One <em>direction.</em>
            </h2>
            <p className="lead rv">
              Most brands juggle a designer, a developer, an ad agency and a freelancer. We put all of it under one
              roof, working to one plan.
            </p>
          </div>
          <ul className="steps" style={{ listStyle: "none", padding: 0, marginBottom: 0 }}>
            {capabilities.map((c, i) => (
              <li key={c.n} className="step glass rv" style={i ? d(i * 90) : undefined}>
                <span className="n" aria-hidden="true">
                  {c.n}
                </span>
                <small>{c.tag}</small>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 02 SERVICES */}
        <section className="stop has-orb solo" data-stop="Services" id="services">
          <div className="col">
            <Lab num="02">Services</Lab>
            <h2 className="h2 split">
              Every lever, working <em>together.</em>
            </h2>
            <p className="lead rv">
              Pick one service or run them as a single plan. Tap any that fit and we&apos;ll add them to your brief.
            </p>
            <div className="rv" style={d(150)}>
              <ServiceRows rows={services} />
            </div>
            <a className="more rv" href="#talk" data-intent="project">
              Not sure where to start? Talk it through with us <span className="ar">&rarr;</span>
            </a>
          </div>
        </section>

        {/* 02 WORK */}
        <section className="stop work" data-stop="Work" id="work">
          <div className="work-h">
            <div className="col">
              <Lab num="03">Work</Lab>
              <h2 className="h2 split">
                Recent <em>launches.</em>
              </h2>
            </div>
            <p className="lead rv">Different industries, different countries. All live, click through.</p>
          </div>
          <div className="wgrid">
            {work.map((w, i) => (
              <a
                key={w.name}
                className="wcard rv"
                style={i ? d(i * 90) : undefined}
                href={w.href ?? "#work"}
                {...(w.href ? { target: "_blank", rel: "noopener" } : {})}
              >
                <div className="wshot">
                  <div className="wbar">
                    <i />
                    <i />
                    <i />
                    <span>{w.domain}</span>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static screenshots, exact sizing from CSS */}
                  <img src={w.image} alt={`${w.name} website homepage`} width={960} height={600} loading="lazy" decoding="async" />
                </div>
                <div className="wcap">
                  <div>
                    <div className="wn">
                      <Flag code={w.flag} />
                      <b>{w.name}</b>
                    </div>
                    <small>{w.kind}</small>
                  </div>
                  <span className="wgo">
                    <Icon id="out" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 04 ABOUT */}
        <section className="stop has-orb solo" data-stop="About" id="about">
          <div className="col">
            <Lab num="04">About</Lab>
            <h2 className="h2 split">
              Built to make your brand <em>matter.</em>
            </h2>
            <p className="lead rv">{site.studioIntro}</p>
            <ol className="princ rv" style={d(150)}>
              {principles.map((p) => (
                <li key={p.n}>
                  <i aria-hidden="true">{p.n}</i>
                  <b>{p.title}</b>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
            <div className="tags rv" style={d(240)}>
              {aboutTags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </section>

        {/* 05 PROCESS */}
        <section className="stop orb-m" data-stop="Process" id="how">
          <div className="col">
            <Lab num="05">Process</Lab>
            <h2 className="h2 split">
              Three steps. No <em>guesswork.</em>
            </h2>
            <p className="lead rv">You see the work before you pay for it, and you always know what happens next.</p>
          </div>
          <ol className="steps three" style={{ listStyle: "none", padding: 0, marginBottom: 0 }}>
            {steps.map((s, i) => (
              <li key={s.n} className="step glass rv" style={i ? d(i * 90) : undefined}>
                <span className="n" aria-hidden="true">
                  {s.n}
                </span>
                <small>{s.tag}</small>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 06 CONTACT */}
        <section className="stop" data-stop="Let's talk" id="talk">
          <div className="talk-g">
            <div className="col">
              <Lab num="06">Contact</Lab>
              <h2 className="h2 split">
                Let&apos;s build something worth <em>noticing.</em>
              </h2>
              <p className="lead rv">
                Tell us what you&apos;re launching, fixing or chasing. We come back with a plan, or a free preview of
                your new homepage.
              </p>
              <div className="reach rv" style={d(150)}>
                <a href={`tel:${site.phone.tel}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                  </svg>
                  <span>
                    Prefer to talk? Call <b>{site.phone.display}</b>
                  </span>
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>

        {/* FAQ */}
        <section className="stop" data-stop="FAQ" id="faq">
          <div className="faq-g">
            <div className="col">
              <Lab num="?">Good questions</Lab>
              <h2 className="h2 split">
                Before you <em>write.</em>
              </h2>
            </div>
            <Faq />
          </div>
        </section>
      </main>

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
                <a href="#talk" data-intent="project">
                  Start a project
                </a>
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
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#how">Process</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
              <li>
                <a href="#">Privacy policy</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="legal">
          &copy; {site.year} {site.brand} &middot; {site.legalName}, {site.addressLong} &middot;{" "}
          {site.registry} &middot; <a href="#">Privacy policy</a>
        </p>
      </footer>

      <div className="hud" id="hud">
        <span aria-hidden="true" />
        <span className="stopname">
          <span id="hud-i">00 / 06</span>
          <b id="hud-n">Start</b>
        </span>
        <nav className="dots" id="dots" aria-label="Jump to section">
          {stops.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="dot" aria-label={s.label}>
              <span>{s.label}</span>
            </a>
          ))}
        </nav>
      </div>

      {/* Phone-only bottom tab bar. data-stops lists the section indexes (see `stops`) that light each tab. */}
      <nav className="tabbar" id="tabbar" aria-label="Sections">
        {tabs.map((t) => (
          <a
            key={t.href}
            href={t.href}
            className={t.cta ? "tab cta" : "tab"}
            data-stops={t.stops}
            {...(t.cta ? { "data-intent": "project" } : {})}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={t.icon} />
            </svg>
            <span>{t.label}</span>
          </a>
        ))}
      </nav>

      <SiteEffects />
    </SelectionProvider>
  );
}
