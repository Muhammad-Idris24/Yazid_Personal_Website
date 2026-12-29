import type { Metadata, Viewport } from "next";
import { Open_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { getSettings } from "@/lib/content";
import { isIndexable, metadataBase, siteUrl } from "@/lib/site";
import { JsonLd } from "@/components/ui";

const serif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin", "latin-ext"], display: "swap" });
const sans = Open_Sans({ variable: "--font-open-sans", subsets: ["latin", "latin-ext"], display: "swap" });

const settings = getSettings();

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "Yazid Salahudeen Mikail — Applied AI and Climate Intelligence",
    template: "%s",
  },
  description: settings.core_statement + " " + settings.descriptor,
  applicationName: settings.name,
  authors: [{ name: settings.name, ...(siteUrl ? { url: siteUrl } : {}) }],
  creator: settings.name,
  publisher: settings.name,
  keywords: [
    settings.name,
    "Yazid Mikail",
    "strategy consultant Nigeria",
    "facilitator",
    "strategy retreat facilitation",
    "data scientist Nigeria",
    "applied AI",
    "AI for good",
    "climate intelligence",
    "weather information",
    "AI policy",
    "data governance",
    "Nest Africa AI Innovation Lab",
    "AyéMọlẹ AI",
  ],
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  ...(process.env.GOOGLE_SITE_VERIFICATION || process.env.BING_SITE_VERIFICATION
    ? {
        verification: {
          ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
          ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
        },
      }
    : {}),
  robots: isIndexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: settings.name,
    locale: "en_GB",
    title: "Yazid Salahudeen Mikail — Applied AI and Climate Intelligence",
    description: settings.core_statement + " " + settings.descriptor,
  },
  twitter: {
    card: "summary_large_image",
    title: "Yazid Salahudeen Mikail — Applied AI and Climate Intelligence",
    description: settings.core_statement + " " + settings.descriptor,
  },
};

export const viewport: Viewport = { themeColor: "#F7F3EC" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${serif.variable} ${sans.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${metadataBase.origin}/#website`,
            name: settings.name,
            url: metadataBase.origin + "/",
            inLanguage: "en-GB",
            author: { "@id": `${metadataBase.origin}/#person` },
          }}
        />
        <a
          href="#main"
          className="sr-only z-50 bg-gold px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header name={settings.name} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer settings={settings} />
        <BackToTop />
      </body>
    </html>
  );
}
