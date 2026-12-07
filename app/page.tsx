import { Fragment, type CSSProperties } from "react";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { Flag } from "@/components/Flag";
import { Icon, SpriteDefs } from "@/components/icons";
import { SelectionProvider } from "@/components/Selection";
import { ServiceRows } from "@/components/ServiceRows";
import { SiteEffects } from "@/components/SiteEffects";
import { SkyCanvas } from "@/components/SkyCanvas";
import { growthGroups, site, steps, stops, websiteServices, work } from "@/lib/site";

/** Reveal delay helper: style={d(150)} sets --d:150ms */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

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
          <Icon id="spk" />
          {site.brand}
        </a>
        <nav className="nav-links" aria-label="Main">
          <a href="#work">Work</a>
          <a href="#web">Services</a>
          <a href="#how">How we work</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="nav-r">
          <a className="btn sm mag" href="#talk" data-intent="project">
            Free preview <span className="ar">&rarr;</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* 00 START */}
        <section className="stop hero" data-stop="Start" id="start">
          <div className="col">
            <span className="eyebrow rv">
              <Icon id="spk" className="ey-s" />
              <b>Web &amp; marketing studio</b>
              <span className="ey-d">{site.since}</span>
            </span>
            <h1 className="h1 split">
              See your
              <br />
              new website
              <br />
              <em>before</em> you pay.
            </h1>
            <p className="lead rv" style={d(300)}>
              We design your new homepage first. Free, no strings. Like it? You get a fixed quote, we build the
              rest and bring the buyers.
            </p>
            <div className="ctas rv" style={d(420)}>
              <a className="btn mag" href="#talk" data-intent="project">
                Get a free preview <span className="ar">&rarr;</span>
              </a>
              <a className="ghost mag" href="#work">
                See our work
              </a>
            </div>
            <ul className="trust rv" style={d(540)} aria-label="How we work">
              {["Free homepage preview", "Fixed quote before any work", "You own everything we build"].map((t) => (
                <li key={t}>
                  <Icon id="chk" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <span className="cue" aria-hidden="true">
            Scroll
          </span>
        </section>

        {/* 01 WEBSITES */}
        <section className="stop has-orb solo" data-stop="Websites" id="web">
          <div className="col">
            <Lab num="01">Websites</Lab>
            <h2 className="h2 split">
              Look like the leader in your <em>field.</em>
            </h2>
            <p className="lead rv">
              People decide in seconds whether you look like the right choice. We design and build sites that
              make that decision easy: clear, sharp and fast on every phone.
            </p>
            <div className="rv" style={d(150)}>
              <ServiceRows rows={websiteServices} />
            </div>
          </div>
        </section>

        {/* 02 WORK */}
        <section className="stop work" data-stop="Work" id="work">
          <div className="work-h">
            <div className="col">
              <Lab num="02">Work</Lab>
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

        {/* 03 AFTER LAUNCH */}
        <section className="stop has-orb solo" data-stop="After launch" id="grow">
          <div className="col">
            <Lab num="03">After launch</Lab>
            <h2 className="h2 split">
              Then we bring the <em>buyers.</em>
            </h2>
            <p className="lead rv">
              A website nobody visits is a brochure. We put you in front of the people who buy, where they already
              look.
            </p>
            <div className="groups rv" style={d(150)}>
              {growthGroups.map((g) => (
                <Fragment key={g.name}>
                  <span className="grp">{g.name}</span>
                  <ServiceRows rows={g.rows} />
                </Fragment>
              ))}
              <p className="also">Also on request: mobile apps, UGC content, consulting.</p>
            </div>
          </div>
        </section>

        {/* 04 HOW WE WORK */}
        <section className="stop orb-m" data-stop="How we work" id="how">
          <div className="col">
            <Lab num="04">How we work</Lab>
            <h2 className="h2 split">
              You see it <em>first.</em>
            </h2>
            <p className="lead rv">Four steps. You decide after you have seen the work, not before.</p>
          </div>
          <ol className="steps" style={{ listStyle: "none", padding: 0, marginBottom: 0 }}>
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

        {/* 05 STUDIO */}
        <section className="stop has-orb solo who" data-stop="Studio" id="who">
          <div className="col">
            <Lab num="05">Studio</Lab>
            <h2 className="h2 split">
              The team behind the <em>work.</em>
            </h2>
            <p className="lead rv">{site.studioIntro}</p>
            <aside className="glass founder rv" style={d(150)} aria-label="Studio details">
              <div className="f-top">
                {site.founder.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element -- small avatar, styled by img.f-av
                  <img className="f-av" src={site.founder.photo} alt={site.founder.name} width={64} height={64} />
                ) : (
                  <span className="f-av" aria-hidden="true">
                    {site.founder.initials}
                  </span>
                )}
                <div>
                  <b>{site.founder.name}</b>
                  <small>{site.founder.role}</small>
                </div>
              </div>
              <p className="f-q">&ldquo;{site.founder.quote}&rdquo;</p>
              <dl className="f-rec">
                <div>
                  <dt>Company</dt>
                  <dd>
                    {site.legalName} &middot; {site.address}
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
                  </dd>
                </div>
                <div>
                  <dt>Registry</dt>
                  <dd>{site.registry}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {/* 06 CONTACT */}
        <section className="stop" data-stop="Let's talk" id="talk">
          <div className="talk-g">
            <div className="col">
              <Lab num="06">Contact</Lab>
              <h2 className="h2 split">
                So, what are we <em>building?</em>
              </h2>
              <p className="lead rv">
                Tell us about your company. We come back with a plan, or a free preview of your new homepage.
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
          {site.brand}
          <Icon id="spk" />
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
                <a href="#web">What we do</a>
              </li>
              <li>
                <a href="#how">How we work</a>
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

      <SiteEffects />
    </SelectionProvider>
  );
}
