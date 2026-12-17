/**
 * All page content lives here. Edit this file to rebrand the site:
 * name, contact details, services, portfolio, steps and FAQ.
 * Everything marked PLACEHOLDER should be replaced with your own details.
 */

export type FlagCode = "us" | "gb" | "fi" | "si" | "pk" | "de" | "in" | "none";

export const site = {
  brand: "makemybiznes", // brand name (title, aria labels, copyright)
  // Live domain, used for sitemap.xml, robots.txt and canonical URLs. No trailing slash.
  // Set NEXT_PUBLIC_SITE_URL in your hosting env, or edit the fallback. PLACEHOLDER
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://makemybiznes.in").replace(/\/+$/, ""),
  legalName: "makemybiznes", // PLACEHOLDER
  since: "since 2021", // PLACEHOLDER
  year: 2026, // footer copyright year
  title: "makemybiznes | Brand & growth studio",
  description:
    "Brand strategy, websites, performance ads, SEO and social media from one team. See your new homepage before you pay.",

  phone: { display: "+91 63936 96613", tel: "+916393696613" },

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
  { n: "04", tag: "Traffic that builds", title: "Organic growth", text: "SEO and social content that keeps paying back long after launch." },
];

/** Chips in the contact form. Service rows on the page toggle these by value. */
export const serviceOptions = [
  { value: "Website", label: "Website" },
  { value: "Brand strategy", label: "Brand strategy" },
  { value: "Performance ads", label: "Performance ads" },
  { value: "SEO", label: "SEO" },
  { value: "Social media", label: "Social media" },
  { value: "Not sure yet", label: "Not sure yet" },
];

export type ServiceRow = {
  title: string;
  desc: string;
  svc: string;
  /** Which navbar dropdown it sits in: "Website Services" or "Digital Marketing". */
  group: "web" | "marketing";
  /** SVG path (24x24, stroked) shown in the Services menu. */
  icon: string;
  n?: string;
  /** Longer copy and deliverables, shown on the /services page. */
  detail?: string;
  includes?: string[];
  /** Sub-services: titles show in the Services menu, full cards on /services. */
  subHeading?: string;
  subs?: { title: string; icon: string; desc: string; tags: string[] }[];
};

/** Anchor id for a service or sub-service title, e.g. "Custom ERP & CRM" -> "custom-erp-crm". */
export const slug = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-");

export const services: ServiceRow[] = [
  {
    n: "01", title: "Website development", group: "web", icon: "M3.5 5h17v14h-17zM3.5 9.5h17M6.5 7.3v.01M9 7.3v.01", desc: "Fast, clear sites built to turn visitors into enquiries", svc: "Website",
    detail: "Your website is usually the first real conversation a buyer has with you. We plan the pages around the questions your customers ask, write copy that answers them, and build a fast site that makes the next step obvious.",
    includes: ["Page structure and copy", "Custom design, mobile first", "Fast, SEO-ready build", "Enquiry and WhatsApp forms", "Analytics and lead tracking", "Online store if you sell products"],
    subHeading: "We build digital experiences that move businesses forward.",
    subs: [
      { title: "Informative Website Development", icon: "M4 20.500V4h10v16.500M14 9.500h6v11M2.500 20.500h19M7.500 8h3M7.500 12h3M7.500 16h3", desc: "Informative websites that build trust, showcase your services and turn visitors into enquiries.", tags: ["Informative Websites", "Corporate Websites", "Business Websites"] },
      { title: "Custom Web Application Development", icon: "M8.500 7 3.500 12l5 5M15.500 7l5 5-5 5M13.500 4.500l-3 15", desc: "Powerful web applications tailored to your unique business needs, workflows and goals.", tags: ["Custom Web Apps", "SaaS Platforms", "Web Portals"] },
      { title: "E-commerce Website Development", icon: "M3 4h2.500l2.300 11h10.400L20.500 7.500H6.300M9 19.500v.01M17 19.500v.01", desc: "Scalable online stores designed to deliver seamless shopping experiences and drive more sales.", tags: ["Online Stores", "Custom E-commerce", "Shopping Platforms"] },
      { title: "Custom ERP & CRM Solutions", icon: "M9 4h6v5H9zM3 15h6v5H3zM15 15h6v5h-6zM12 9v3M6 15v-3h12v3", desc: "Smart business management systems that automate operations, streamline workflows and manage customer relationships.", tags: ["ERP Systems", "CRM Software", "Business Management Systems"] },
      { title: "WordPress Website Development", icon: "M4 20l1-4.500L16.500 4 20 7.500 8.500 19zM14 6.500 17.500 10", desc: "Flexible, easy-to-manage WordPress websites built to grow with your business.", tags: ["Business Websites", "Custom WordPress", "WordPress WooCommerce"] },
      { title: "Shopify Store Development", icon: "M5 8h14l1 12.500H4zM8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500", desc: "Professional Shopify stores built to simplify selling and create better shopping experiences.", tags: ["Shopify Store Setup", "Customization", "Shopify Optimization"] },
      { title: "Website Redesign & Modernization", icon: "M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4.500V9h4.500M4 13a8 8 0 0 0 14.500 3.500L20 15M20 19.500V15h-4.500", desc: "Transform outdated websites into modern, responsive and high-performing digital experiences.", tags: ["Website Revamp", "UI/UX Improvements", "Performance Optimization"] },
      { title: "Website Maintenance & Support", icon: "M12 3l7.500 3v5.500c0 4.500-3 7.700-7.500 9.500-4.500-1.800-7.500-5-7.500-9.500V6zM8.800 12l2.300 2.300 4.200-4.500", desc: "Keep your website secure, updated and running smoothly with ongoing technical support.", tags: ["Security Updates", "Bug Fixes", "Backups", "Technical Support"] },
    ],
  },
  {
    n: "02", title: "Performance marketing", group: "marketing", icon: "M4 20V10M10 20V4M16 20v-7M21 20H3M16 9l4-4M17 5h3v3", desc: "Google and Meta ads measured on leads and sales", svc: "Performance ads",
    detail: "We run Google and Meta campaigns the way a business owner would: every rupee is tied to a lead or a sale. You see what each campaign costs and what it brings in, in plain numbers.",
    includes: ["Google Search and Shopping ads", "Meta (Facebook & Instagram) ads", "Landing pages that convert", "Conversion tracking setup", "Weekly optimisation", "Monthly results report"],
  },
  {
    n: "03", title: "SEO", group: "marketing", icon: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.3 15.3 20.5 20.5", desc: "Rank for what your buyers search, and stay there", svc: "SEO",
    detail: "SEO is the traffic you do not pay for per click. We find the searches your buyers actually make, fix what holds your site back, and publish pages that earn their place on Google.",
    includes: ["Keyword and competitor research", "Technical SEO fixes", "On-page optimisation", "Google Business Profile", "Content and blog plan", "Ranking and traffic reports"],
  },
  {
    n: "04", title: "Social media", group: "marketing", icon: "M4 5h16v11H11l-4.5 4v-4H4zM8.5 10.5h7", desc: "A steady, on-brand presence every week", svc: "Social media",
    detail: "A quiet profile makes buyers wonder if you are still open. We plan, design and post content every week, so your pages look active, consistent and worth following.",
    includes: ["Monthly content calendar", "Post and reel design", "Captions and hashtags", "Scheduling and posting", "Monthly performance summary"],
  },
  {
    n: "05", title: "Brand strategy", group: "marketing", icon: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.700l5.900-.8z", desc: "Positioning, identity and the one idea that ties it together", svc: "Brand strategy",
    detail: "Before the logo comes the reason someone should choose you. We define who you are for, what you stand for and how you should look and sound, then turn it into an identity you can use everywhere.",
    includes: ["Positioning and messaging", "Logo and visual identity", "Colours, type and brand guide", "Packaging and print design", "Ad and social templates"],
  },
];

/** The three principles in the About section. */
export const principles = [
  { n: "01", title: "Start with the truth", text: "We dig into your market, your buyers and your numbers before we design anything." },
  { n: "02", title: "Give every piece a job", text: "Each page, post and ad exists to be remembered, to earn trust, or to get the click." },
  { n: "03", title: "Measure what matters", text: "Plain reporting, quick feedback and steady improvement, month after month." },
];

/** Extra copy for the /about page. */
export const aboutPage = {
  story: [
    "makemybiznes is a brand and growth studio. We help businesses look right online and turn that attention into enquiries and sales.",
    "Most small and growing businesses end up juggling a designer, a developer, an ad agency and a freelancer for social media. Nobody owns the whole picture, so the brand, the website and the ads pull in different directions. We built makemybiznes to fix that: one team, one plan, one point of contact.",
    "We started in performance marketing, where every ad had to pay for itself. That habit shapes everything we do today, from the first sketch of your homepage to the monthly report on your campaigns.",
  ],
  why: [
    { title: "See it before you pay", text: "We design your new homepage first, for free. You decide after you have seen real work, not a pitch deck." },
    { title: "Fixed quotes, no surprises", text: "You get one clear price before work starts. No hourly billing, no hidden extras." },
    { title: "One team for everything", text: "Brand, website, ads, SEO and social are planned together, so every piece pushes the same way." },
    { title: "You own it all", text: "Your website, designs, ad accounts and data belong to you. No lock-in, ever." },
  ],
};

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

/** Extra questions shown only on the /faq page (the home page shows `faqs`). */
export const moreFaqs = [
  {
    q: "What do you need from us to get started?",
    a: "A short call or a filled-in contact form is enough. Tell us what you sell, who buys it and what you want to change. If you already have a logo, photos or a website, share them; if not, that is fine too.",
  },
  {
    q: "How do you report results?",
    a: "In plain language. For ads and SEO you get a regular report showing what was spent, what came in and what we will change next. You can always ask us anything in between.",
  },
  {
    q: "Do you work with small businesses and new brands?",
    a: "Yes. Many of our clients are founders and small teams. We scope the work to your stage and budget, and start with whatever will make the biggest difference first.",
  },
  {
    q: "How do we get in touch?",
    a: "Use the inquiry form on our contact page or call us directly. We reply to every message.",
  },
];
