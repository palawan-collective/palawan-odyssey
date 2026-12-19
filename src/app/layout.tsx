import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Jost } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { ShortlistDock } from "@/components/shortlist-dock";
import { getSiteContent } from "@/lib/site-content";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://palawancollective.com"),
  title: {
    default: "Palawan Collective — Two Weeks. Ten Retreats. One Palawan.",
    template: "%s — Palawan Collective",
  },
  description:
    "An independent luxury travel collection of extraordinary island retreats, private-island escapes and bespoke adventures across Palawan, Philippines.",
  keywords: [
    "Palawan",
    "luxury travel Philippines",
    "private island resorts",
    "El Nido",
    "Coron",
    "Puerto Princesa",
    "Taytay",
    "travel concierge",
  ],
  openGraph: {
    title: "Palawan Collective",
    description:
      "Two weeks. Ten retreats. One Palawan. A curated northbound journey through Puerto Princesa, Taytay, El Nido and Coron.",
    type: "website",
    locale: "en_GB",
    siteName: "Palawan Collective",
  },
  twitter: {
    card: "summary_large_image",
    title: "Palawan Collective",
    description:
      "An independent luxury travel collection across Palawan, Philippines.",
  },
  robots: { index: true, follow: true },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: ReactNode }) {
  const content = await getSiteContent();
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${jost.variable}`}
    >
      <body className="bg-ivory text-navy antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-navy focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        <SiteHeader config={content.header} branding={content.branding} />
        <main id="main">{children}</main>
        <SiteFooter config={content.footer} branding={content.branding} />
        <ShortlistDock />
      </body>
    </html>
  );
}
