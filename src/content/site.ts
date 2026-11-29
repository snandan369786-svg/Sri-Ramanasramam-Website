import contactJson from "@/content/editable/contact.json";

/**
 * Site-wide details: contact information, featured media and the few services
 * that run on their own systems (accommodation booking, online bookstore…).
 */

/** Where the Ashram's audio, PDF and other media files are served from.
 *  Change this if the media library moves to a new host. */
export const MEDIA_HOST = "https://www.gururamana.org";

/* Contact details live in src/content/editable/contact.json, which Ashram
   staff can change in the site editor (/keystatic). */
const telHref = (n: string) => "tel:" + n.replace(/[^\d+]/g, "");

export const site = {
  name: "Sri Ramanasramam",
  mantra: "Om Namo Bhagavate Sri Ramanaya",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gururamana.org",
  description:
    "Sri Ramanasramam, Tiruvannamalai — the ashram of Bhagavan Sri Ramana Maharshi at the foot of the holy hill Arunachala. His life and teachings, visiting the Ashram, books, chanting, talks, photographs and film.",
  email: contactJson.email,
  phone: { display: contactJson.phone, href: telHref(contactJson.phone) },
};

export const contact = {
  president: contactJson.president,
  address: contactJson.address,
  phones: contactJson.phones,
  emails: contactJson.emails,
  accommodationHours: contactJson.accommodationHours,
};

/** Services that run on their own dedicated systems */
export const services = {
  stay: { label: "Accommodation booking", href: "https://stay.gururamana.org", faq: "https://stay.gururamana.org/faq" },
  bookstore: { label: "Online bookstore", href: "https://bookstore.gururamana.org" },
  parayana: { label: "Parayana web app", href: "https://parayana.gururamana.org" },
  booksSearch: { label: "Books & journals search", href: "https://pro.gururamana.org/search/f/index.htm" },
  eguide: { label: "Arunachala e-Guide", href: "http://www.sriramana.org/eguide/index.html" },
};

export const featuredVideo = {
  id: "VKRVMbg-x4M",
  title: "In Focus – October 2026",
  description: "News and moments from Sri Ramanasramam, Tiruvannamalai.",
  channel: "https://www.youtube.com/@SriRamanasramam",
};

export const mantraAudio = {
  title: "Sri Ramana Mantra Chant",
  src: `${MEDIA_HOST}/Resources/Bg_sound.mp3`,
};

export const apps = {
  ios: "https://apps.apple.com/in/app/ramanasramam/id6741145980",
  android: "https://play.google.com/store/apps/details?id=com.srigururamana",
};

export const social = [
  { label: "YouTube", href: "https://www.youtube.com/@SriRamanasramam" },
  { label: "Facebook", href: "https://www.facebook.com/SriRamanaMaharshi" },
  { label: "Instagram", href: "https://www.instagram.com/sriramanasramam/" },
];

/** Sri Ramanasramam Dispensary — its own website, linked from the header tab bar and footer */
const DISPENSARY = "https://ramanasramam-dispensary.vercel.app";
export const dispensary = {
  title: "Dispensary",
  href: `${DISPENSARY}/`,
  strap: "Free medical care for the community",
  links: [
    { label: "About the Dispensary", href: `${DISPENSARY}/#about` },
    { label: "Our History", href: `${DISPENSARY}/history` },
    { label: "Medical Services", href: `${DISPENSARY}/#services` },
    { label: "Our Doctors", href: `${DISPENSARY}/#doctors` },
    { label: "Health Atlas", href: `${DISPENSARY}/health-atlas` },
    { label: "Visit & Timings", href: `${DISPENSARY}/#visit` },
    { label: "Contact", href: `${DISPENSARY}/contact` },
  ],
};
