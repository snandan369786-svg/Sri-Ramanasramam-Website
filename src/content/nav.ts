/**
 * SITE MAP — every section and page of the site, in menu order.
 * `from` lists the old gururamana.org paths each page replaces; links found in
 * the original content are rewritten to the new routes using this table.
 */

export type NavPage = {
  title: string;
  href: string;
  /** One line shown in menus, cards and search results */
  blurb: string;
  from?: string[];
};

export type NavSection = {
  key: string;
  title: string;
  href: string;
  /** Short strapline shown on the section landing page and the full menu */
  strap: string;
  /** Heading above the section's page cards (defaults to "Explore <title>") */
  exploreTitle?: string;
  image: string;
  pages: NavPage[];
};

export const sections: NavSection[] = [
  {
    key: "bhagavan",
    title: "Bhagavan",
    href: "/bhagavan",
    strap: "The life of Sri Ramana Maharshi, the Sage of Arunachala",
    exploreTitle: "Explore Bhagavan’s Experiences",
    image: "/media/portraits/ramana-portrait.jpg",
    pages: [
      { title: "Sri Ramana Maharshi", href: "/bhagavan", blurb: "An introduction to the Sage of Arunachala", from: ["/Bhagavan/Ramana-Mahrshi", "/RamanaMaharshi/Ramana-Mahrshi"] },
      { title: "Early Life", href: "/bhagavan/early-life", blurb: "Tiruchuzhi, Madurai and the first stirrings, 1879–1896", from: ["/Bhagavan/early-life"] },
      { title: "Death Experience", href: "/bhagavan/death-experience", blurb: "The awakening of July 1896, in his own words", from: ["/Bhagavan/death-life"] },
      { title: "Journey Home", href: "/bhagavan/journey-home", blurb: "From Madurai to Arunachala, August 1896", from: ["/Bhagavan/journey-home"] },
      { title: "At Arunachala", href: "/bhagavan/at-arunachala", blurb: "The temple, the caves and Skandashram", from: ["/Bhagavan/at-arunachala"] },
      { title: "Ramanasramam", href: "/bhagavan/ramanasramam", blurb: "How the Ashram grew around his presence", from: ["/Bhagavan/ramanasramam"] },
      { title: "Life in Pictures", href: "/bhagavan/life-in-pictures", blurb: "A pictorial timeline of his life, 1879–1950", from: ["/Bhagavan/sri-ramana-maharshi-timeline"] },
    ],
  },
  {
    key: "arunachala",
    title: "Arunachala",
    href: "/arunachala",
    strap: "The Hill of Wisdom, the spiritual Heart of the world",
    image: "/media/site/Arunachala/Arunachala1.png",
    pages: [
      { title: "The Story of Arunachala", href: "/arunachala", blurb: "The column of light and the Hill of Wisdom", from: ["/Arunachala/arunachala-hill", "/Arunacha%20Hill/arunachala-hill"] },
      { title: "Walking Around the Hill", href: "/arunachala/giri-pradakshina", blurb: "Giri Pradakshina, the 14 km circuit of the Hill", from: ["/Arunachala/walking-around-the-hill"] },
      { title: "Power of Arunachala", href: "/arunachala/power-of-arunachala", blurb: "Ancient verses and remembered incidents", from: ["/Arunachala/power-of-arunachala"] },
    ],
  },
  {
    key: "teachings",
    title: "Teachings",
    href: "/teachings",
    strap: "Self-enquiry and surrender — the direct path",
    image: "/media/portraits/ramana-seated.jpg",
    pages: [
      { title: "Introduction", href: "/teachings", blurb: "The Guru, grace and initiation by silence", from: ["/Teachings/introduction-to-teachings"] },
      { title: "Who am I?", href: "/teachings/who-am-i", blurb: "Bhagavan’s first instructions on Self-enquiry", from: ["/Teachings/instructions"] },
      { title: "Grace", href: "/teachings/grace", blurb: "God, Guru and Self are one", from: ["/Teachings/grace"] },
      { title: "Hymns", href: "/teachings/hymns", blurb: "The Five Hymns to Arunachala", from: ["/Teachings/hymns"] },
      { title: "Gems", href: "/teachings/gems", blurb: "Short sayings on destiny, devotion and peace", from: ["/Teachings/gems"] },
    ],
  },
  {
    key: "satsangh",
    title: "Satsangh",
    href: "/satsangh",
    strap: "The company of fellow seekers around the world",
    image: "/media/home/puja.jpg",
    pages: [
      { title: "What is Satsangh", href: "/satsangh", blurb: "Gathering in Bhagavan’s name", from: ["/Satsangh/what-is-satsangh"] },
      { title: "Organising a Satsangh", href: "/satsangh/organising", blurb: "How to start and run a Ramana satsangh", from: ["/Satsangh/organizing-a-satsangh"] },
      { title: "Satsangh Centres", href: "/satsangh/centres", blurb: "Kendras and groups in 20+ countries", from: ["/Satsangh/satsangh-centres"] },
      { title: "Newsletter Sign-up", href: "/satsangh/newsletter", blurb: "Receive Saranagati each month", from: ["/Satsangh/saranagathi-email-subscription"] },
    ],
  },
  {
    key: "ashram",
    title: "Ashram",
    href: "/ashram",
    strap: "Sri Ramanasramam, Tiruvannamalai — open to all",
    image: "/media/ashram/ashram-shrine.jpg",
    pages: [
      { title: "Welcome", href: "/ashram", blurb: "Welcome to Sri Ramanasramam", from: ["/Ashram/welcomes-to-sri-ramanasramam"] },
      { title: "Ashram at a Glance", href: "/ashram/at-a-glance", blurb: "Map, timings, dress code and conduct", from: ["/Ashram/ashram-at-a-glance"] },
      { title: "Visiting Us", href: "/ashram/visiting", blurb: "Travel, climate and a walk through the Ashram", from: ["/Ashram/visiting-us", "/Ashram/visiting-us/"] },
      { title: "Daily Life & Festivals", href: "/ashram/activities", blurb: "The daily schedule and the year’s festivals", from: ["/Ashram/activities"] },
      { title: "Accommodation", href: "/ashram/accommodation", blurb: "How to request a stay at the Ashram", from: ["/Ashram/accommodation"] },
      { title: "Calendar", href: "/ashram/calendar", blurb: "Festivals and observances through the year", from: ["/Ashram/calendar"] },
      { title: "Etiquette", href: "/ashram/etiquette", blurb: "Respecting temples, shrines and the Ashram", from: ["/Resources/etiquette-around-arunachala"] },
      { title: "Contact", href: "/ashram/contact", blurb: "Address, phone numbers, email and map", from: ["/Ashram/contact"] },
    ],
  },
  {
    key: "resources",
    title: "Resources",
    href: "/resources",
    strap: "Books, journals, chanting, talks, photographs and film",
    image: "/media/home/books.png",
    pages: [
      { title: "Resource Centre", href: "/resources", blurb: "Everything free to read, hear and watch", from: ["/Resources/resource-centre"] },
      { title: "Publications", href: "/resources/publications", blurb: "Free books in English, Tamil and more", from: ["/Resources/english-tamil"] },
      { title: "Other Languages", href: "/resources/publications/other-languages", blurb: "The foreign languages digital library", from: ["/Resources/other-languages"] },
      { title: "Audio", href: "/resources/audio", blurb: "Parayana, chanting, hymns, talks and audiobooks", from: ["/Resources/Audios/audios"] },
      { title: "Videos", href: "/resources/videos", blurb: "Talks, interviews, events and In Focus", from: ["/Resources/videos"] },
      { title: "Photographs", href: "/resources/photos", blurb: "Bhagavan, Arunachala and Ashram events", from: ["/Resources/photo-galleries"] },
      { title: "Voice of Arunachala Radio", href: "/resources/radio", blurb: "The Ashram’s internet radio station", from: ["/Resources/radio-station"] },
      { title: "The Mountain Path", href: "/resources/mountain-path", blurb: "The quarterly journal, since 1964", from: ["/Resources/mountain-path"] },
      { title: "Saranagati eNewsletter", href: "/resources/saranagati", blurb: "The monthly eNewsletter", from: ["/Resources/saranagati-enewsletter"] },
      { title: "Books Search", href: "/resources/books-search", blurb: "Search every journal and book", from: ["/Resources/books-search"] },
      { title: "Parayana App", href: "/resources/parayana-app", blurb: "Tamil parayana with lyrics that follow along", from: ["/Resources/parayana-web-app"] },
      { title: "Bookstore", href: "/resources/bookstore", blurb: "Order printed books, photographs and media", from: ["/Resources/ramanasramam-bookstall"] },
      { title: "Maha Kumbhabhishekam 2025", href: "/resources/maha-kumbhabhishekam-2025", blurb: "The consecration of August 2025", from: ["/Resources/maha-kumbhabhishekam-2025"] },
    ],
  },
];

/** Pages outside the main sections (footer links) */
export const utilityPages: NavPage[] = [
  { title: "Privacy Policy", href: "/privacy", blurb: "How this website handles your information", from: ["/Resources/privacy-policy-2"] },
  { title: "Compliance", href: "/compliance", blurb: "Trust registration and tax exemption", from: ["/compliance"] },
  { title: "Website Support", href: "/support", blurb: "Report a problem with this website", from: ["/Resources/technical-support-or-bug-reporting"] },
];

export const allPages: NavPage[] = [...sections.flatMap((s) => s.pages), ...utilityPages];

export function sectionFor(href: string): NavSection | undefined {
  return sections.find((s) => href === s.href || href.startsWith(`${s.href}/`));
}
