import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
import "./globals.css";

const favicon =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%232557F5' d='M12 1c.7 5.6 3.4 8.6 11 11-7.6 2.4-10.3 5.4-11 11-.7-5.6-3.4-8.6-11-11 7.6-2.4 10.3-5.4 11-11z'/%3E%3C/svg%3E";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  icons: { icon: favicon },
  openGraph: {
    type: "website",
    siteName: site.brand,
    title: `${site.brand} | Make your brand the obvious choice.`,
    description: "We design your new homepage first. Free, no strings. Then a fixed quote.",
  },
  twitter: { card: "summary_large_image" },
  appleWebApp: { title: site.brand, statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f4f7fc",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // "js" hides reveal elements until the client script fades them in. Other classes
    // (ready, sky-on, lenis) are added at runtime, hence suppressHydrationWarning.
    <html lang="en" className="js" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/sg-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/is-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
