import type { Metadata } from "next";
import { Instrument_Serif, Archivo, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { site, SITE_URL } from "@/config/site";
import JsonLd from "@/components/seo/JsonLd";
import { buildOrganizationSchema } from "@/lib/schema";
import { getSiteInfo } from "@/lib/data";

// Font Awesome from a CDN: the CMS `social` endpoint names its icons as Font Awesome classes
// ("fa-brands fa-facebook-f"). Version pinned; the integrity hash is the one cdnjs publishes for
// this exact file, so a tampered copy would not load.
const FONT_AWESOME = {
  href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css",
  integrity: "sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg==",
};

// Type system modelled on era-residence.com, whose fonts (Ambroise Francois, Maison Neue Extended,
// Sloop Script) are paid Adobe/commercial faces - these are the closest free equivalents:
//   display : narrow high-contrast serif, always set in capitals      -> Instrument Serif
//   body    : wide ("extended") grotesque                              -> Archivo, width axis pushed to 125
//   accent  : formal script for the odd highlighted word               -> Pinyon Script
// To change the display face later, only --font-display-serif below needs to point at another font.
const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display-serif",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const script = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

// Site name and favicon come from the CMS (`siteregulars`).
export async function generateMetadata(): Promise<Metadata> {
  const { name, favicon } = await getSiteInfo();
  const title = `${name} | ${site.tagline}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${name}`,
    },
    description: site.description,
    keywords: site.keywords,
    ...(favicon && { icons: { icon: favicon } }),
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    openGraph: {
      title,
      description: site.description,
      url: SITE_URL,
      siteName: name,
      locale: site.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: site.description,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href={FONT_AWESOME.href}
          integrity={FONT_AWESOME.integrity}
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className={`${display.variable} ${archivo.variable} ${script.variable} antialiased`}>
        <JsonLd schema={await buildOrganizationSchema()} />
        {children}
      </body>
    </html>
  );
}
