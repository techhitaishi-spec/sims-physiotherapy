import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SpineScroll } from "@/components/Bones";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionRoot } from "@/components/MotionRoot";
import { site, siteUrl } from "@/data/site";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/home.css";
import "@/styles/pages.css";

const mona = localFont({ src: "./fonts/mona-sans-latin-wdth-normal.woff2", weight: "200 900", variable: "--font-mona", display: "swap", declarations: [{ prop: "font-stretch", value: "75% 125%" }] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name}, Guntur | BPT and MPT since 1996`, template: `%s | ${site.name}` },
  description: "The first physiotherapy college in Andhra Pradesh, established in 1996. BPT and MPT in Guntur with clinical training from the second year.",
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#082415" };

const schema = {
  "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: site.name, url: siteUrl, email: site.email, telephone: site.phones[0].label, foundingDate: "1996",
  parentOrganization: { "@type": "EducationalOrganization", name: site.group, url: site.groupUrl },
  address: { "@type": "PostalAddress", streetAddress: "Guntur – Vijayawada Highway, Mangaldas Nagar", addressLocality: "Guntur", addressRegion: "Andhra Pradesh", postalCode: "522509", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={mona.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-js','')" }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <MotionRoot />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <SpineScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
