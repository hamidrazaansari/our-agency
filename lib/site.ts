/**
 * All page content lives here. Edit this file to rebrand the site:
 * name, contact details, services, portfolio, steps and FAQ.
 * Everything marked PLACEHOLDER should be replaced with your own details.
 */

export type FlagCode = "us" | "gb" | "fi" | "si" | "pk" | "de" | "in" | "none";

export const site = {
  brand: "makemybiznes", // brand name (title, aria labels, copyright)
  legalName: "makemybiznes", // PLACEHOLDER
  since: "since 2016", // PLACEHOLDER
  year: 2026, // footer copyright year
  title: "makemybiznes | Brand & growth studio",
  description:
    "Brand strategy, websites, performance ads, SEO, social and creator content from one team. See your new homepage before you pay.",

  phone: { display: "+1 555 010 0000", tel: "+15550100000" }, // PLACEHOLDER
  address: "Your Street 1, 00000 Your City", // PLACEHOLDER
  addressLong: "Your Street 1, 00000 Your City, Country", // PLACEHOLDER
  registry: "Reg. no. 0000000000 · VAT XX00000000", // PLACEHOLDER

  founder: {
    name: "Your Name", // PLACEHOLDER
    role: "Managing Director",
    initials: "YN",
    photo: "" as string, // e.g. "/team/founder.webp"; leave empty to show initials
    quote:
      "You deal with the people doing the work. From the first message to launch day, and long after.",
  },

  studioIntro:
    "We started in performance marketing, where every ad had to pay for itself. That habit stayed. Today one small senior team shapes the brand, builds the site and runs the campaigns, so nothing gets lost between agencies.",

  footerLine: {
    bold: "Brand, website and growth.",
    rest: "One team that makes you look right and keeps the buyers coming.",
  },
};

/** Section stops: drive the right-hand HUD dots and the WebGL shape at each stop. */
export const stops = [
  { id: "start", label: "Start", num: "00" },
  { id: "do", label: "Capabilities", num: "01" },
  { id: "services", label: "Services", num: "02" },
  { id: "work", label: "Work", num: "03" },
  { id: "about", label: "About", num: "04" },
  { id: "how", label: "Process", num: "05" },
  { id: "talk", label: "Let's talk", num: "06" },
  { id: "faq", label: "FAQ", num: "?" },
] as const;

/** Hero proof points. Keep them true: no numbers you cannot back up. */
export const heroStats = [
  { big: "Free", small: "homepage preview before you commit" },
  { big: "Fixed", small: "quote agreed before any work starts" },
  { big: "100%", small: "yours: site, ad accounts and data" },
];

/** The four capability tiles under "One team. One direction." */
export const capabilities = [
  { n: "01", tag: "Look the part", title: "Brand & creative", text: "A clear position and a look people recognise, from logo to ad creative." },
  { n: "02", tag: "Turn visits into leads", title: "Websites", text: "Fast, sharp sites that explain what you do and make the next step obvious." },
  { n: "03", tag: "Reach on demand", title: "Paid media", text: "Google and Meta campaigns built around cost per lead, not clicks." },
  { n: "04", tag: "Traffic that builds", title: "Organic growth", text: "SEO, social and creator content that keeps paying back long after launch." },
];

/** Chips in the contact form. Service rows on the page toggle these by value. */
export const serviceOptions = [
  { value: "Website", label: "Website" },
  { value: "Brand strategy", label: "Brand strategy" },
  { value: "Performance ads", label: "Performance ads" },
  { value: "SEO", label: "SEO" },
  { value: "Social media", label: "Social media" },
  { value: "Influencer & UGC", label: "Influencer & UGC" },
  { value: "Not sure yet", label: "Not sure yet" },
];

export type ServiceRow = { title: string; desc: string; svc: string; n?: string };

export const services: ServiceRow[] = [
  { n: "01", title: "Website development", desc: "Fast, clear sites built to turn visitors into enquiries", svc: "Website" },
  { n: "02", title: "Performance marketing", desc: "Google and Meta ads measured on leads and sales", svc: "Performance ads" },
  { n: "03", title: "SEO", desc: "Rank for what your buyers search, and stay there", svc: "SEO" },
  { n: "04", title: "Influencer marketing", desc: "Creators your audience already listens to", svc: "Influencer & UGC" },
  { n: "05", title: "UGC content", desc: "Honest, native video that sells on social", svc: "Influencer & UGC" },
  { n: "06", title: "Social media", desc: "A steady, on-brand presence every week", svc: "Social media" },
  { n: "07", title: "Brand strategy", desc: "Positioning, identity and the one idea that ties it together", svc: "Brand strategy" },
];

/** The three principles in the About section. */
export const principles = [
  { n: "01", title: "Start with the truth", text: "We dig into your market, your buyers and your numbers before we design anything." },
  { n: "02", title: "Give every piece a job", text: "Each page, post and ad exists to be remembered, to earn trust, or to get the click." },
  { n: "03", title: "Measure what matters", text: "Plain reporting, quick feedback and steady improvement, month after month." },
];

export const aboutTags = ["Insight first", "Creative with a purpose", "Growth you can see"];

/** Portfolio: recent launches shown in the Work section. */
export const work: {
  name: string;
  kind: string;
  domain: string;
  href?: string;
  image: string;
  flag: FlagCode;
}[] = [
  { name: "Shadify", kind: "Digital wedding invitations", domain: "shadify.in", href: "https://shadify.in/", image: "/work/shadify.webp", flag: "in" },
  { name: "Rooman Perfumes", kind: "Perfumes & attars store", domain: "rooman-perfumes.vercel.app", href: "https://rooman-perfumes.vercel.app/", image: "/work/rooman.webp", flag: "in" },
  { name: "Sahi Machine Works", kind: "Juice & kitchen machines", domain: "sahi-machine.vercel.app", href: "https://sahi-machine.vercel.app/", image: "/work/sahi-machine.webp", flag: "in" },
  { name: "Spice Palette", kind: "Premium spice blends store", domain: "spicepalette-phi.vercel.app", href: "https://spicepalette-phi.vercel.app/", image: "/work/spice-palette.webp", flag: "in" },
];

export const steps = [
  { n: "01", tag: "Week 1", title: "Align", text: "We agree on the goal, the audience and what success looks like. You get a free homepage preview." },
  { n: "02", tag: "Fixed quote", title: "Create", text: "The plan becomes a site, a look and campaigns. Nothing starts until you approve the price." },
  { n: "03", tag: "Ongoing", title: "Grow", text: "We launch, read the numbers, and put more behind whatever is working." },
];

export const faqs = [
  {
    q: "What does a brand and growth studio actually do?",
    a: "We cover the whole path from how people see you to how they buy from you: strategy and identity, the website, and the marketing that brings traffic to it. One team, one plan, one point of contact.",
  },
  {
    q: "Should we start with SEO or paid ads?",
    a: "Ads bring enquiries in days but stop when the budget stops. SEO takes months but keeps working. Most clients run ads first to learn what sells, while SEO builds underneath. We will recommend a mix based on your budget and timeline.",
  },
  {
    q: "Can we hire you for just one service?",
    a: "Yes. Many projects start with a single service, usually the website or ads, and grow from there. There is no minimum package.",
  },
  {
    q: "How does the free preview work?",
    a: "Tell us about your company. We design your new homepage and send you a private link. It costs nothing and commits you to nothing. If you want to go ahead, you get a fixed quote.",
  },
  {
    q: "Who owns the work?",
    a: "You do. Your website, designs, ad accounts and data belong to you, with no lock-in. If we ever part ways, everything keeps running.",
  },
];
