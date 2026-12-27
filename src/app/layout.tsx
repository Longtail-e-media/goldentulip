import type { Metadata } from "next";
import { Baskervville } from "next/font/google";
import "./globals.css";
import { site, SITE_URL } from "@/config/site";
import JsonLd from "@/components/seo/JsonLd";
import { buildOrganizationSchema } from "@/lib/schema";
import { getSiteInfo } from "@/lib/data";

// Self-hosted by Next: a CSS @import of Google Fonts was dropped from the built stylesheet.
const baskervville = Baskervville({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-baskervville" });

// Font Awesome from a CDN: the CMS `social` endpoint names its icons as Font Awesome classes
// ("fa-brands fa-facebook-f"). Version pinned; the integrity hash is the one cdnjs publishes for
// this exact file, so a tampered copy would not load.
const FONT_AWESOME = {
  href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css",
  integrity: "sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg==",
};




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
    <html lang="en" className={baskervville.variable}>
      <head>
        <link
          rel="stylesheet"
          href={FONT_AWESOME.href}
          integrity={FONT_AWESOME.integrity}
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      {/* extensions such as ColorZilla add attributes to body before React loads */}
      <body className="antialiased" suppressHydrationWarning>
        <JsonLd schema={await buildOrganizationSchema()} />
        {children}
      </body>
    </html>
  );
}
