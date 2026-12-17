import type { ReactNode } from "react";
import { SpriteDefs } from "@/components/icons";
import { SelectionProvider } from "@/components/Selection";
import { PageTabBar, SiteFooter, SiteHeader, type PagePath } from "@/components/SiteChrome";
import { SiteEffects } from "@/components/SiteEffects";
import { SkyCanvas } from "@/components/SkyCanvas";
import { site } from "@/lib/site";

/**
 * Shell for the inner pages (/about, /services, /contact, /faq): same nav, sky and
 * footer as the home page. `skyStop` picks which home-page sky shape stays on screen.
 */
export function InnerPage({
  current,
  skyStop,
  skyShape,
  children,
}: {
  current: PagePath;
  skyStop: number;
  /** false: hide the particle shape (e.g. when the intro has its own artwork). */
  skyShape?: boolean;
  children: ReactNode;
}) {
  return (
    <SelectionProvider>
      <SpriteDefs />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SkyCanvas />
      <div className="topbar" id="topbar" aria-hidden="true" />
      <SiteHeader current={current} />
      <main id="main" className="inner">
        {children}
      </main>
      <SiteFooter />
      <PageTabBar current={current} />
      <SiteEffects fixedStop={skyStop} skyShape={skyShape} />
    </SelectionProvider>
  );
}

/** Top section of an inner page: label, big heading, intro. */
export function PageIntro({
  label,
  title,
  lead,
  art,
  children,
}: {
  label: string;
  title: ReactNode;
  lead: string;
  /** Optional artwork shown to the right of the text (below it on phones). */
  art?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className={art ? "stop page-intro with-art" : "stop page-intro"}>
      <div className="col">
        <span className="lab rv">{label}</span>
        <h1 className="h1 split">{title}</h1>
        <p className="lead rv" style={{ "--d": "200ms" } as React.CSSProperties}>
          {lead}
        </p>
        {children}
      </div>
      {art}
    </section>
  );
}

/** Closing call to action used at the bottom of inner pages. */
export function CtaBand() {
  return (
    <section className="stop">
      <div className="cta-band glass rv">
        <div>
          <h2 className="h2">
            Ready to see your new <em>homepage?</em>
          </h2>
          <p className="lead">Tell us about your business. The preview is free and commits you to nothing.</p>
        </div>
        <div className="ctas">
          <a className="btn mag" href="/contact">
            Start a project <span className="ar">&rarr;</span>
          </a>
          <a className="ghost mag" href={`tel:${site.phone.tel}`}>
            Call {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
