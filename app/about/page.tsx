import type { Metadata } from "next";
import { CtaBand, InnerPage, PageIntro } from "@/components/InnerPage";
import { d, Lab } from "@/components/SiteChrome";
import { aboutPage, aboutTags, principles, site, steps } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description:
    "makemybiznes is a brand and growth studio: one senior team for brand strategy, websites, ads, SEO and social media. See your new homepage before you pay.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <InnerPage current="/about" skyStop={4}>
      <PageIntro
        label="About us"
        title={
          <>
            Built to make your brand <em>matter.</em>
          </>
        }
        lead={site.studioIntro}
      >
        <div className="tags rv" style={d(300)}>
          {aboutTags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </PageIntro>

      <section className="stop">
        <div className="split-g">
          <div className="col">
            <Lab num="01">Our story</Lab>
            <h2 className="h2 split">
              Why <em>{site.brand}</em> exists.
            </h2>
          </div>
          <div className="story rv" style={d(120)}>
            {aboutPage.story.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <figure className="quote glass">
              <blockquote>&ldquo;{site.founder.quote}&rdquo;</blockquote>
              <figcaption>
                <b>{site.founder.name}</b> {site.founder.role}, {site.brand}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="stop">
        <div className="col">
          <Lab num="02">Why us</Lab>
          <h2 className="h2 split">
            What working with us <em>feels like.</em>
          </h2>
        </div>
        <ul className="steps" style={{ listStyle: "none", padding: 0, marginBottom: 0 }}>
          {aboutPage.why.map((w, i) => (
            <li key={w.title} className="step glass rv" style={i ? d(i * 90) : undefined}>
              <span className="n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="stop">
        <div className="split-g">
          <div className="col">
            <Lab num="03">How we think</Lab>
            <h2 className="h2 split">
              Three rules we <em>work by.</em>
            </h2>
          </div>
          <ol className="princ rv" style={d(150)}>
            {principles.map((p) => (
              <li key={p.n}>
                <i aria-hidden="true">{p.n}</i>
                <b>{p.title}</b>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="stop">
        <div className="col">
          <Lab num="04">Process</Lab>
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

      <CtaBand />
    </InnerPage>
  );
}
