import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { InnerPage, PageIntro } from "@/components/InnerPage";
import { ServiceRows } from "@/components/ServiceRows";
import { d, Lab } from "@/components/SiteChrome";
import { services, slug } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, performance marketing, SEO, social media and brand strategy. Pick one service or run them as one plan.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <InnerPage current="/services" skyStop={2} skyShape={false}>
      <PageIntro
        label="Services"
        title={
          <>
            Every lever, working <em>together.</em>
          </>
        }
        lead="Brand, website and growth from one team. Pick a single service or run them as one plan. Here is what each one includes."
        art={
          <figure className="intro-art rv" style={d(250)}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static SVG illustration, no optimisation needed */}
            <img
              src="/services/banner.svg"
              alt="Illustration of our services working together: a website, a social media reel, an ad campaign chart, a first-place Google result and brand colours"
              width={1600}
              height={720}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        }
      >
        <div className="ctas rv" style={d(320)}>
          <a className="btn mag" href="#talk" data-intent="project">
            Get a free preview <span className="ar">&rarr;</span>
          </a>
        </div>
      </PageIntro>

      <section className="stop">
        <ol className="svc-list">
          {services.map((s) => (
            <li key={s.title} className="svc-item rv" id={slug(s.title)}>
              <div className="svc-h">
                <i aria-hidden="true">{s.n}</i>
                <h2>{s.title}</h2>
                <p className="svc-tag">{s.desc}</p>
              </div>
              <div className="svc-b">
                {s.detail && <p>{s.detail}</p>}
                {s.includes && (
                  <ul aria-label={`${s.title} includes`}>
                    {s.includes.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                )}
              </div>
              {s.subs && (
                <div className="svc-subs">
                  {s.subHeading && <h3>{s.subHeading}</h3>}
                  <ul>
                    {s.subs.map((x, i) => (
                      <li key={x.title} id={slug(x.title)}>
                        <i aria-hidden="true">{String(i + 1).padStart(2, "0")}</i>
                        <h4>{x.title}</h4>
                        <p>{x.desc}</p>
                        <small>{x.tags.join(" · ")}</small>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="stop" id="talk">
        <div className="talk-g">
          <div className="col">
            <Lab num="?">Inquiry</Lab>
            <h2 className="h2 split">
              Pick what you <em>need.</em>
            </h2>
            <p className="lead rv">Tap the services that fit and they are added to your brief. Not sure? Just tell us your goal.</p>
            <div className="rv" style={d(150)}>
              <ServiceRows rows={services} />
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </InnerPage>
  );
}
