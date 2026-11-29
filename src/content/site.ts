/**
 * ALL EDITABLE CONTENT FOR THE SITE LIVES HERE.
 * Links point to the full pages on www.gururamana.org.
 */

const ORIGIN = "https://www.gururamana.org";
const u = (path: string) => `${ORIGIN}${path}`;

export const site = {
  name: "Sri Ramanasramam",
  mantra: "Om Namo Bhagavate Sri Ramanaya",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? ORIGIN,
  description:
    "Sri Ramanasramam, Tiruvannamalai — the ashram of Bhagavan Sri Ramana Maharshi at the foot of the holy hill Arunachala. Teachings, visiting information, publications, audio and video.",
  email: "ashram@gururamana.org",
  phone: { display: "+91 4175 237200", href: "tel:+914175237200" },
};

export const contact = {
  address: ["Sri Ramanasramam", "Tiruvannamalai, Tamil Nadu 606 603", "India"],
  phones: [
    { label: "General", numbers: ["+91 4175 237200", "+91 4175 237400", "+91 4175 236624"] },
    { label: "Accommodation", numbers: ["+91 4175 236624"] },
  ],
  mapAndContact: u("/Ashram/contact"),
};

export type NavItem = { label: string; href: string; external?: boolean };
export type NavGroup = { label: string; items: NavItem[] };

export const navGroups: NavGroup[] = [
  {
    label: "Bhagavan",
    items: [
      { label: "Sri Ramana Maharshi", href: u("/Bhagavan/Ramana-Mahrshi") },
      { label: "Early Life", href: u("/Bhagavan/early-life") },
      { label: "Death Experience", href: u("/Bhagavan/death-life") },
      { label: "Journey Home", href: u("/Bhagavan/journey-home") },
      { label: "At Arunachala", href: u("/Bhagavan/at-arunachala") },
      { label: "Ramanasramam", href: u("/Bhagavan/ramanasramam") },
      { label: "Timeline", href: u("/Bhagavan/sri-ramana-maharshi-timeline") },
    ],
  },
  {
    label: "Arunachala",
    items: [
      { label: "The Story of Arunachala", href: u("/Arunachala/arunachala-hill") },
      { label: "Walking Around the Hill", href: u("/Arunachala/walking-around-the-hill") },
      { label: "Power of Arunachala", href: u("/Arunachala/power-of-arunachala") },
      { label: "Arunachala E-Guide", href: "http://www.sriramana.org/eguide/index.html", external: true },
    ],
  },
  {
    label: "Teachings",
    items: [
      { label: "Introduction to Teachings", href: u("/Teachings/introduction-to-teachings") },
      { label: "Instructions", href: u("/Teachings/instructions") },
      { label: "Grace", href: u("/Teachings/grace") },
      { label: "Hymns", href: u("/Teachings/hymns") },
      { label: "Gems", href: u("/Teachings/gems") },
    ],
  },
  {
    label: "Satsangh",
    items: [
      { label: "What is Satsangh", href: u("/Satsangh/what-is-satsangh") },
      { label: "Organising a Satsangh", href: u("/Satsangh/organizing-a-satsangh") },
      { label: "Satsangh Centres (Kendras)", href: u("/Satsangh/satsangh-centres") },
    ],
  },
  {
    label: "Ashram",
    items: [
      { label: "Welcome to Sri Ramanasramam", href: u("/Ashram/welcomes-to-sri-ramanasramam") },
      { label: "Ashram at a Glance", href: u("/Ashram/ashram-at-a-glance") },
      { label: "Visiting Us", href: u("/Ashram/visiting-us") },
      { label: "Activities", href: u("/Ashram/activities") },
      { label: "Accommodation", href: u("/Ashram/accommodation") },
      { label: "Calendar", href: u("/Ashram/calendar") },
      { label: "Contact", href: u("/Ashram/contact") },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Publications", href: u("/Resources/english-tamil") },
      { label: "Bookstore", href: u("/Resources/ramanasramam-bookstall") },
      { label: "Audios", href: u("/Resources/Audios/audios") },
      { label: "Videos", href: u("/Resources/videos") },
      { label: "Photos", href: u("/Resources/photo-galleries") },
      { label: "Radio Station", href: u("/Resources/radio-station") },
      { label: "Books Search", href: u("/Resources/books-search") },
      { label: "Parayana Web App", href: u("/Resources/parayana-web-app") },
      { label: "Mountain Path", href: u("/Resources/mountain-path") },
      { label: "Saranagathi eNewsletter", href: u("/Resources/saranagati-enewsletter") },
      { label: "Maha Kumbhabhishekam 2025", href: u("/Resources/maha-kumbhabhishekam-2025") },
    ],
  },
];

export const hero = {
  intro:
    "As a boy of sixteen in 1896, he challenged death by a penetrating enquiry into the source of his being. Later hailed as Bhagavan Sri Ramana Maharshi, he revealed the direct path of Self-enquiry and awakened mankind to the immense spiritual power of the holy Arunachala Hill, the spiritual heart of the world.",
};

/** The featured video. Change `id` to feature a different YouTube video. */
export const featuredVideo = {
  id: "VKRVMbg-x4M",
  title: "In Focus – October 2026",
  description: "News and moments from Sri Ramanasramam, Tiruvannamalai.",
  channel: "https://www.youtube.com/@SriRamanasramam",
};

export const mantraAudio = {
  title: "Sri Ramana Mantra Chant",
  src: u("/Resources/Bg_sound.mp3"),
};

export const newcomers = {
  paragraphs: [
    "Ramana Maharshi (“Bhagavan”) was a 20th-century South Indian sage who continues to radiate peace and Self-awareness to spiritual seekers all over the world.",
    "You do not need to join any organisation, adopt any belief system, or worship anyone or anything. Bhagavan simply points you towards your innermost Self — the unchanging reality underlying all that exists. If life and the world were a film, the practice of asking “Who am I?” lets you discover that you are the screen itself, not the film projected on it.",
  ],
  steps: [
    {
      title: "Read “Who am I?”",
      text: "A short, free book with Bhagavan’s own answers on Self-enquiry. The best place to begin.",
      link: { label: "Read “Who am I?”", href: u("/Teachings/instructions") },
    },
    {
      title: "Go deeper",
      text: "Then read the fuller “Conversations with Sri Ramana Maharshi”, free to download.",
      link: { label: "Download the book (PDF)", href: u("/Teachings/Talks_Exract.pdf") },
    },
    {
      title: "Read, listen and watch",
      text: "Back issues of The Mountain Path and the Saranagathi newsletter, audio recordings such as the Ashtavakra Gita, and video talks given at the Ashram.",
      link: { label: "Open the Resource Centre", href: u("/Resources/resource-centre") },
    },
    {
      title: "Join a satsangh near you",
      text: "Satsangh groups meet around the world for fellowship and practice of Bhagavan’s teaching.",
      link: { label: "Find a satsangh", href: u("/Satsangh/satsangh-centres") },
      extra: { label: "Satsanghs in North America", href: "https://archive.arunachala.org/satsangs/" },
    },
    {
      title: "Visit the Ashram",
      text: "Come to Sri Ramanasramam in Tiruvannamalai, South India, for complete immersion in Bhagavan’s presence.",
      link: { label: "Plan your visit", href: "#visit", internal: true },
    },
  ],
};

export const explore = [
  {
    title: "Study His Teachings",
    text: "Self-enquiry, surrender and grace, in Bhagavan’s own words.",
    href: u("/Teachings/introduction-to-teachings"),
    image: { src: "/images/ramana-portrait.jpg", alt: "Colour portrait of Sri Ramana Maharshi, smiling, against a green wall" },
    position: "object-[50%_25%]",
  },
  {
    title: "His Ashram",
    text: "The home Bhagavan lived in for 54 years, open to all.",
    href: u("/Ashram/welcomes-to-sri-ramanasramam"),
    image: { src: "/images/ashram-shrine.jpg", alt: "Cream-coloured shrine building at Sri Ramanasramam under a blue sky" },
    position: "object-center",
  },
  {
    title: "Photos, Audio & Videos",
    text: "Galleries, chanting, talks and recordings from the Ashram.",
    href: u("/Resources/resource-centre"),
    image: { src: "/images/puja.jpg", alt: "A priest offering worship at a shrine decorated with flowers" },
    position: "object-center",
  },
  {
    title: "Maha Kumbhabhishekam 2025",
    text: "The consecration of the Matrubhuteswara and Ramaneswara Mahalingams, 18–20 August 2025.",
    href: u("/Resources/maha-kumbhabhishekam-2025"),
    image: { src: "/images/maha-kumbhabhishekam-2025.png", alt: "Temple tower at Sri Ramanasramam with Arunachala hill behind it" },
    position: "object-[70%_center]",
  },
];

export const visit = {
  paragraphs: [
    "Sri Ramanasramam is the ashram in Tiruvannamalai, Tamil Nadu, where Ramana Maharshi lived for 54 years until his Mahanirvana in 1950. It lies at the foot of the holy hill Arunachala, revered since ancient times as a source of great spiritual power.",
    "The Ashram welcomes seekers who wish to immerse themselves in Bhagavan’s presence, usually for a stay of a week or less. There is no requirement to hold any belief or follow any form of worship — visitors are free to take part in whichever Ashram activities they find helpful. Simple rooms and wholesome South Indian meals are provided to visitors from all over the world.",
  ],
  facts: [
    { term: "Where", detail: "Tiruvannamalai, Tamil Nadu — about 160 km south-west of Chennai" },
    { term: "Usual stay", detail: "A week or less, arranged in advance with the Accommodation Office" },
    { term: "Who may come", detail: "Everyone. No belief or practice is required" },
    { term: "Accommodation", detail: "+91 4175 236624" },
  ],
  links: [
    { label: "Visiting us", href: u("/Ashram/visiting-us") },
    { label: "Accommodation", href: u("/Ashram/accommodation") },
    { label: "Ashram activities", href: u("/Ashram/activities") },
    { label: "Upcoming events & calendar", href: u("/Ashram/calendar") },
    { label: "Etiquette around Arunachala", href: u("/Resources/etiquette-around-arunachala") },
    { label: "Map & contact information", href: u("/Ashram/contact") },
  ],
  etiquette:
    "New to Tamil Nadu? Please read the etiquette page about conduct around holy places. People here are kind and tolerant, and probably won’t tell you if you make a mistake!",
};

export const bookstore = {
  href: "https://bookstore.gururamana.org",
  publications: u("/Resources/english-tamil"),
  apps: {
    ios: "https://apps.apple.com/in/app/ramanasramam/id6741145980",
    android: "https://play.google.com/store/apps/details?id=com.srigururamana",
  },
};

export const social = [
  { label: "Facebook", href: "https://www.facebook.com/SriRamanaMaharshi" },
  { label: "Instagram", href: "https://www.instagram.com/sriramanasramam/" },
  { label: "YouTube", href: "https://www.youtube.com/user/SriRamanaDevotee" },
];

export const quickLinks: NavItem[] = [
  { label: "Calendar", href: u("/Ashram/calendar") },
  { label: "Accommodation", href: u("/Ashram/accommodation") },
  { label: "Subscribe to eNewsletter", href: u("/Satsangh/saranagathi-email-subscription") },
  { label: "Mountain Path", href: u("/Resources/mountain-path") },
  { label: "Online Bookstore", href: "https://bookstore.gururamana.org" },
  { label: "Privacy Policy", href: u("/Resources/privacy-policy-2") },
  { label: "Compliance", href: u("/compliance") },
  { label: "Technical support or bug reporting", href: u("/Resources/technical-support-or-bug-reporting") },
];
