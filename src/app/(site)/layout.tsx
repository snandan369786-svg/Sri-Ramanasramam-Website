import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Inter, Noto_Sans_Tamil, Noto_Serif_Tamil } from "next/font/google";
import { site } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VideoProvider } from "@/components/video/VideoProvider";
import { Sevaka } from "@/components/sevaka/Sevaka";
import { NoticeBanner } from "@/components/layout/NoticeBanner";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inscription = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inscription",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// Tamil pages (/ta). Only downloaded when Tamil text is on the page.
const tamilSerif = Noto_Serif_Tamil({
  subsets: ["tamil"],
  weight: ["400", "600"],
  variable: "--font-tamil-serif",
  display: "swap",
  preload: false,
});

const tamilSans = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "600"],
  variable: "--font-tamil-sans",
  display: "swap",
  preload: false,
});

const title = `${site.name} | Bhagavan Sri Ramana Maharshi`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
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
    images: [{ url: "/media/portraits/ramana-portrait.jpg", width: 1115, height: 1600 }],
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
};

/* Applies saved accessibility preferences before the first paint, so the page
   never flashes at the wrong text size or contrast. */
const prefsScript = `document.documentElement.classList.add('js');try{var p=JSON.parse(localStorage.getItem('a11y-prefs')||'{}'),d=document.documentElement;['text','contrast','motion','links'].forEach(function(k){if(p[k])d.setAttribute('data-'+k,p[k])})}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${inscription.variable} ${body.variable} ${tamilSerif.variable} ${tamilSans.variable}`}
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
        <VideoProvider>
          <Header />
          <NoticeBanner />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <Sevaka />
        </VideoProvider>
      </body>
    </html>
  );
}
