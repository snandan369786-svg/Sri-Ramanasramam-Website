/**
 * Site-wide details: contact information, featured media and the few services
 * that run on their own systems (accommodation booking, online bookstore…).
 */

/** Where the Ashram's audio, PDF and other media files are served from.
 *  Change this if the media library moves to a new host. */
export const MEDIA_HOST = "https://www.gururamana.org";

export const site = {
  name: "Sri Ramanasramam",
  mantra: "Om Namo Bhagavate Sri Ramanaya",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gururamana.org",
  description:
    "Sri Ramanasramam, Tiruvannamalai — the ashram of Bhagavan Sri Ramana Maharshi at the foot of the holy hill Arunachala. His life and teachings, visiting the Ashram, books, chanting, talks, photographs and film.",
  email: "ashram@gururamana.org",
  phone: { display: "+91 4175 237200", href: "tel:+914175237200" },
};

export const contact = {
  president: { name: "Dr Anand (Venkat S. Ramanan)", title: "President" },
  address: ["Sri Ramanasramam P.O.", "Tiruvannamalai, Tamil Nadu 606 603", "India"],
  phones: [
    { label: "General", numbers: ["+91 4175 237200", "+91 4175 237400", "+91 4175 236624"] },
    { label: "Accommodation", numbers: ["+91 4175 236624", "+91 73390 19221"] },
    { label: "Mobile", numbers: ["+91 92449 37292"] },
  ],
  emails: [
    { label: "General enquiries", address: "ashram@gururamana.org" },
    { label: "Accommodation", address: "stay@gururamana.org" },
    { label: "Donations", address: "donations@gururamana.org" },
    { label: "Accounts", address: "accounts@gururamana.org" },
    { label: "Bookstore", address: "bookstore@gururamana.org" },
    { label: "Publications", address: "publications@gururamana.org" },
    { label: "Saranagati newsletter", address: "saranagati@gururamana.org" },
    { label: "Website & IT support", address: "itsupport@gururamana.org" },
  ],
  accommodationHours: ["7:30 am – 12:30 pm (IST)", "2:00 pm – 6:30 pm (IST)"],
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
