import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

import { Header, Footer } from "@/components/SiteChrome";
import { site } from "@/lib/site";

/**
 * Inter, served from this origin.
 *
 * The font file lives in the repo rather than being fetched from Google Fonts,
 * so page load makes no third-party request, the build does not depend on an
 * external service, and no visitor IP is handed to anyone by loading the page.
 * One variable file covers every weight the site uses.
 */
const inter = localFont({
  src: "./fonts/inter-latin-variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Ignite AI — managed front office for service businesses",
    template: "%s — Ignite AI",
  },
  description:
    "Managed customer communication for roofing and HVAC businesses. Calls, emails, scheduling and follow-ups, built around your business.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Ignite AI — managed front office for service businesses",
    description:
      "Answering, qualifying, and booking your inbound leads around the clock. Built and managed in Greenville, South Carolina.",
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Ignite AI — managed front office",
    description:
      "Customer communication, built and managed for growing service businesses.",
  },
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
