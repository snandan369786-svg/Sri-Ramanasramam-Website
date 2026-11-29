import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { contact, site } from "@/content/site";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const title = `${site.name} | Bhagavan Sri Ramana Maharshi`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: "/images/ramana-portrait.jpg", width: 1115, height: 1600 }],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#1d5a3c",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PlaceOfWorship",
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.email,
  telephone: site.phone.display,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tiruvannamalai",
    addressRegion: "Tamil Nadu",
    postalCode: "606603",
    addressCountry: "IN",
  },
  hasMap: contact.mapAndContact,
};

/* Applies saved accessibility preferences before the first paint, so the page
   never flashes at the wrong text size or contrast. */
const prefsScript = `try{var p=JSON.parse(localStorage.getItem('a11y-prefs')||'{}'),d=document.documentElement;['text','contrast','motion','links'].forEach(function(k){if(p[k])d.setAttribute('data-'+k,p[k])})}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
