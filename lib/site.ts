/**
 * All page content lives here. Edit this file to rebrand the site:
 * name, contact details, services, portfolio, steps and FAQ.
 * Everything marked PLACEHOLDER should be replaced with your own details.
 */

export type FlagCode = "us" | "gb" | "fi" | "si" | "pk" | "de" | "none";

export const site = {
  brand: "NOVA", // PLACEHOLDER: your brand name (logo + giant footer wordmark)
  legalName: "Nova Studio Ltd", // PLACEHOLDER
  since: "since 2016", // PLACEHOLDER
  year: 2026, // footer copyright year
  title: "NOVA | Websites, marketing and business systems",
  description:
    "See your new website before you pay. Web design, Google and Meta ads, SEO, email and business systems from one team.",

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
    "We started in performance marketing, where every ad had to pay for itself. That habit stayed. Today one team designs, builds and grows websites, brands and campaigns.",

  footerLine: {
    bold: "Websites, marketing and business systems.",
    rest: "One team, from first impression to the systems behind it.",
  },
};

/** Section stops: drive the right-hand HUD dots and the WebGL shape at each stop. */
export const stops = [
  { id: "start", label: "Start", num: "00" },
  { id: "web", label: "Websites", num: "01" },
  { id: "work", label: "Work", num: "02" },
  { id: "grow", label: "After launch", num: "03" },
  { id: "how", label: "How we work", num: "04" },
  { id: "who", label: "Studio", num: "05" },
  { id: "talk", label: "Let's talk", num: "06" },
  { id: "faq", label: "FAQ", num: "?" },
] as const;

/** Chips in the contact form. Service rows on the page toggle these by value. */
export const serviceOptions = [
  { value: "Website", label: "Website" },
  { value: "Brand & design", label: "Brand & design" },
  { value: "Google Ads & SEO", label: "Google Ads & SEO" },
  { value: "Meta Ads", label: "Meta Ads" },
  { value: "Email & LinkedIn", label: "Email & LinkedIn" },
  { value: "CRM / ERP system", label: "CRM / ERP" },
  { value: "Website care", label: "Website care" },
  { value: "Not sure yet", label: "Not sure yet" },
];

export type ServiceRow = { title: string; desc: string; svc: string };

export const websiteServices: ServiceRow[] = [
  { title: "Websites & web shops", desc: "Designed, written and built for you", svc: "Website" },
  { title: "Brand identity", desc: "Logo, colours, type, one look everywhere", svc: "Brand & design" },
  { title: "Ads & print creative", desc: "Social visuals, catalogues, brochures", svc: "Brand & design" },
];

export const growthGroups: { name: string; rows: ServiceRow[] }[] = [
  {
    name: "Be found",
    rows: [
      { title: "Google Ads", desc: "Catch demand the moment it exists", svc: "Google Ads & SEO" },
      { title: "SEO & Google profile", desc: "Rank, show up on Maps, collect reviews", svc: "Google Ads & SEO" },
    ],
  },
  {
    name: "Be chosen",
    rows: [
      { title: "Meta Ads", desc: "Facebook and Instagram campaigns", svc: "Meta Ads" },
      { title: "Email & LinkedIn B2B", desc: "Get in front of the people who sign", svc: "Email & LinkedIn" },
    ],
  },
  {
    name: "Run smarter",
    rows: [
      { title: "Custom CRM & ERP", desc: "One system shaped around your teams", svc: "CRM / ERP system" },
      { title: "Website care & hosting", desc: "Updates, backups, monitoring", svc: "Website care" },
    ],
  },
];

/** PLACEHOLDER portfolio: swap in your own projects and 960x600 screenshots. */
export const work: {
  name: string;
  kind: string;
  domain: string;
  href?: string;
  image: string;
  flag: FlagCode;
}[] = [
  { name: "Northwind Bakery", kind: "Bakery & café", domain: "northwind-bakery.example", image: "/work/project-1.svg", flag: "us" },
  { name: "Harbour Driving School", kind: "Driving school", domain: "harbour-driving.example", image: "/work/project-2.svg", flag: "gb" },
  { name: "Lakeside Accounting", kind: "Accounting & property management", domain: "lakeside-accounting.example", image: "/work/project-3.svg", flag: "fi" },
  { name: "Atelier Verde", kind: "Painting & interiors", domain: "atelier-verde.example", image: "/work/project-4.svg", flag: "si" },
];

export const steps = [
  { n: "01", tag: "5 minutes", title: "You tell us", text: "A few lines about your company and what you want. That is all we need." },
  { n: "02", tag: "Free", title: "We design first", text: "You get a private preview of your new homepage. No cost, no obligation." },
  { n: "03", tag: "Fixed quote", title: "You decide", text: "Like it? You get a clear plan and a fixed price. Nothing starts until you say yes." },
  { n: "04", tag: "Long term", title: "Launch & grow", text: "We build the rest, launch it and keep improving it with ads, SEO and email." },
];

export const faqs = [
  {
    q: "How does the free preview work?",
    a: "Tell us about your company. We design your new homepage and send you a private link. It costs nothing and you are not committing to anything. If you want to go ahead, you get a fixed quote.",
  },
  {
    q: "Who do you work with?",
    a: "Growing companies that want to look and sell like the leaders in their field. From local service businesses to B2B companies selling internationally.",
  },
  {
    q: "Can we start with something small?",
    a: "Yes. Most projects start with one thing, usually the website, and grow from there. There is no minimum package.",
  },
  {
    q: "How does payment work?",
    a: "You see the design and get a fixed quote before anything starts. Nothing is charged until you approve it.",
  },
  {
    q: "Who owns the work?",
    a: "You do. Your website, designs, ad accounts and data belong to you, with no lock-in. If we ever part ways, everything keeps running.",
  },
];
