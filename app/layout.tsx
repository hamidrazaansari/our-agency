import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  title: { default: site.title, template: `%s | ${site.brand}` },
  description: site.description,
  icons: { icon: "/logo-mark.png", apple: "/logo-mark.png" },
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
