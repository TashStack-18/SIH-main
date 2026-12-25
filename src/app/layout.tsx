import type { Metadata } from "next";
import { Anek_Latin, Kalam } from "next/font/google";
import "@/src/css/tailwind.css";
import "@/src/css/main.css";
import "@/src/css/doodles.css";
import { DoodleDefs } from "@/src/app/components/doodles/DoodleScene";
import "mapbox-gl/dist/mapbox-gl.css";
import { siteConfig } from "@/src/config/site";

// Anek Latin (Ek Type): one family, width axis used for headings.
const anek = Anek_Latin({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--face-anek",
  display: "swap",
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--face-kalam",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: ["Dishaara", "SIH 2026", "Ladakh tourism", "Andaman tourism", "Lakshadweep ePermit", "Delhi heritage", "Chandigarh tourism", "J&K tourism", "Puducherry", "Tourist Helpline 1363", "National Emergency 112"],
  authors: [{ name: "Dishaara SIH 2026 Team" }],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "any" },
      { url: "/favicon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/favicon.png",
  },
};

import { Navbar } from "@/src/app/components/Navbar";
import { FloatingYatraAI } from "@/src/app/components/FloatingYatraAI";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": siteConfig.name,
    "url": siteConfig.url,
    "description": siteConfig.description,
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${siteConfig.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <html lang="en" data-theme="light" className={`${anek.variable} ${kalam.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "var(--color-bg-canvas)", color: "var(--color-text-primary)", fontFamily: "var(--font-family-body)", overflowX: "hidden" }}>
        <DoodleDefs />
        <div id="root" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
          {/* TEMPORARILY DISABLED: IntroAnimation is excluded from this deployment */}
          <Navbar />
          <div style={{ flexGrow: 1 }}>
            {children}
          </div>
          {/* Persistent Yatra AI companion floating across all pages in bottom right */}
          <FloatingYatraAI />
        </div>
      </body>
    </html>
  );
}
