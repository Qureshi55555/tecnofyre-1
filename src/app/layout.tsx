import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Outfit } from "next/font/google";
import localFont from "next/font/local";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { contact, services, slug } from "@/lib/content";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["300", "400", "500", "600"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Hero headlines: a neat, elegant editorial serif.
const display = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
// Every other heading: Norwester (Jamie Wilson, SIL Open Font License 1.1, via @fontsource/norwester).
const norwester = localFont({ variable: "--font-norwester", src: "../../node_modules/@fontsource/norwester/files/norwester-latin-400-normal.woff2", weight: "400", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://tecnofyre.com"),
  title: { default: "Tecnofyre — Web Development, Mobile Apps & AI Automation Agency", template: "%s — Tecnofyre" },
  description:
    "Tecnofyre builds websites, mobile apps, CRM and AI automation that turn bold ideas into revenue, and keeps them growing. Ideas on fyre, growth on autopilot.",
  icons: { icon: "/logo.svg" },
  openGraph: { type: "website", siteName: "Tecnofyre", locale: "en_US", url: "/" },
  twitter: { card: "summary_large_image" },
};

// Organization data for search engines. Phone, city and social links are added automatically once filled in content.ts.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Tecnofyre",
  url: contact.site,
  logo: `${contact.site}/logo.svg`,
  email: contact.email,
  description: "Websites, mobile apps, UI/UX design, digital marketing, cloud and AI automation from one team.",
  ...(contact.phone ? { telephone: contact.phone } : {}),
  ...(contact.city ? { address: { "@type": "PostalAddress", addressLocality: contact.city } } : {}),
  sameAs: [contact.linkedin, contact.instagram, contact.facebook].filter(Boolean),
  makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${contact.site}/services/${slug(s.title)}` } })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${mono.variable} ${display.variable} ${norwester.variable} antialiased`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
        <Cursor />
      </body>
    </html>
  );
}
