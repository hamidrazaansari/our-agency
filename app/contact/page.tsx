import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { InnerPage } from "@/components/InnerPage";
import { d, Lab } from "@/components/SiteChrome";
import { site, steps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Send us an inquiry or call ${site.phone.display}. Tell us what you're launching, fixing or chasing and get a plan or a free homepage preview.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <InnerPage current="/contact" skyStop={6}>
      <section className="stop page-intro" id="talk">
        <div className="talk-g">
          <div className="col">
            <span className="lab rv">Contact us</span>
            <h1 className="h1 split">
              Let&apos;s <em>talk.</em>
            </h1>
            <p className="lead rv" style={d(200)}>
              Tell us what you&apos;re launching, fixing or chasing. We come back with a plan, or a free preview of your
              new homepage.
            </p>
            <div className="reach rv" style={d(300)}>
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

      <section className="stop">
        <div className="col">
          <Lab num="→">After you write</Lab>
          <h2 className="h2 split">
            What happens <em>next.</em>
          </h2>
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
        <a className="more rv faq-more" href="/faq">
          Have a question first? Read the FAQ <span className="ar">&rarr;</span>
        </a>
      </section>
    </InnerPage>
  );
}
