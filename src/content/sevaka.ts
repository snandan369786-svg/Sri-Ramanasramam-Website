/**
 * RAMANA SEVAKA — the website's question helper (not AI).
 *
 * Sevaka does not use AI. It answers only with information already published
 * on this website: the ready answers below (each taken from, and linking to,
 * a page of the site), live details from the daily schedule and festival list,
 * and otherwise the best-matching pages from the site search.
 *
 * To add or change an answer, edit `answers`. Keep every fact identical to
 * the page it links to.
 */

export type SevakaLink = { label: string; href: string };

export type SevakaAnswer = {
  id: string;
  /** Words and phrases that point to this answer (lower case) */
  keys: string[];
  text: string;
  links: SevakaLink[];
  /** Filled in live from the schedule or festival list */
  dynamic?: "now" | "festival";
};

export const sevakaIntro =
  "Namaste. I’m Ramana Sevaka. I am not AI — I only show information already published on this website, about visiting the Ashram, daily timings, festivals, books, audio, and Bhagavan’s life and teachings.";

export const sevakaNote =
  "Ramana Sevaka is not AI. It shows only information published on this website. For anything else, please write to ashram@gururamana.org.";

export const suggestions = [
  "How do I book a stay?",
  "What’s happening at the Ashram now?",
  "What should I wear?",
  "How do I get to Tiruvannamalai?",
  "When is the next festival?",
  "Where do I begin with the teachings?",
];

export const notFound: { text: string; links: SevakaLink[] } = {
  text: "I couldn’t find that on this website. You could try different words, browse the menu, or write to the Ashram.",
  links: [
    { label: "Contact the Ashram", href: "/ashram/contact" },
    { label: "Email ashram@gururamana.org", href: "mailto:ashram@gururamana.org" },
  ],
};

export const answers: SevakaAnswer[] = [
  {
    id: "greeting",
    keys: ["hello", "hi", "namaste", "namaskaram", "vanakkam", "good morning", "good evening", "hey"],
    text: "Namaste! Ask me anything about visiting Sri Ramanasramam, timings, festivals, books and audio, or Bhagavan’s life and teachings.",
    links: [],
  },
  {
    id: "thanks",
    keys: ["thank", "thanks", "thank you", "nandri", "dhanyavad"],
    text: "You are most welcome. Om Namo Bhagavate Sri Ramanaya.",
    links: [],
  },
  {
    id: "stay",
    keys: ["stay", "room", "rooms", "accommodation", "accomodation", "lodging", "book a stay", "book a room", "booking", "guest house", "guesthouse", "overnight", "register", "registration", "sleep", "night"],
    text:
      "To stay at Sri Ramanasramam, register online at stay.gururamana.org and submit a stay request. Requests by phone, on arrival or at short notice are not accepted.\n\nA stay of at least three days is recommended; the maximum is five days for Indian nationals and 14 days for foreign nationals. Please allow 2–3 days for the Ashram to review your request. Accommodation and meals are free of charge; donations are accepted.",
    links: [
      { label: "Accommodation — full details", href: "/ashram/accommodation" },
      { label: "Register at stay.gururamana.org", href: "https://stay.gururamana.org" },
      { label: "Call +91 73390 19221", href: "tel:+917339019221" },
    ],
  },
  {
    id: "cancel",
    keys: ["cancel", "cancellation", "change my dates", "change dates", "rejected", "reapply", "no show", "no-show"],
    text:
      "If your plans change, please tell the Ashram at least 15 days in advance. Not informing the Ashram and not arriving counts as a no-show, and you may not be able to apply for 12 months. If a request is rejected, you can reapply after two months. Visits should be at least four months apart.",
    links: [{ label: "Changes, cancellations and reapplying", href: "/ashram/accommodation" }],
  },
  {
    id: "now",
    keys: ["now", "today", "happening", "right now", "open now", "is the ashram open", "currently"],
    text: "",
    links: [{ label: "Full daily schedule", href: "/ashram/activities" }],
    dynamic: "now",
  },
  {
    id: "timings",
    keys: ["timing", "timings", "time", "times", "hours", "open", "opening", "close", "closing", "schedule", "routine", "when does", "puja", "pooja", "chanting", "parayana time", "darshan"],
    text:
      "The Ashram opens at 5:30 am and closes at 8:30 pm. The shrines are open 5:30 am – 11:00 am and 2:00 pm – 8:30 pm (Mother’s Shrine and the Samadhi Hall are closed 11 am – 2 pm). Highlights of the day: Aksharamanamalai chanting at 6:00 am, Vedas at 8:00 am and 5:00 pm, puja at 9:00 am and after the evening Vedas, and Tamil Parayana at 6:00 pm (Monday – Saturday).",
    links: [{ label: "The full daily schedule", href: "/ashram/activities" }],
  },
  {
    id: "meals",
    keys: ["meal", "meals", "food", "eat", "lunch", "dinner", "breakfast", "dining", "tea", "prasad"],
    text:
      "South Indian vegetarian meals are served in the Dining Hall to registered guests and invitees only: breakfast at 7:00 am, lunch at 11:30 am, tea or hot milk at 4:00 pm and dinner at 7:00 pm. Please line up at least 10 minutes before.",
    links: [{ label: "Daily schedule", href: "/ashram/activities" }],
  },
  {
    id: "dress",
    keys: ["wear", "dress", "clothes", "clothing", "dress code", "shorts", "saree", "attire", "shoes", "footwear", "sandals"],
    text:
      "Please leave shoes and sandals at the free shoe stall before entering (don’t carry them in your bag). Ladies: a saree, salwar-kameez or other Indian dress, or loose, sleeved, non-transparent western clothing covering chest, shoulders and legs. Men: a dhoti or kurta, or a sleeved shirt over long pants — no shorts, lungis or vests. Visitors who are improperly dressed may be asked to leave.",
    links: [
      { label: "Ashram at a glance", href: "/ashram/at-a-glance" },
      { label: "Etiquette around Arunachala", href: "/ashram/etiquette" },
    ],
  },
  {
    id: "rules",
    keys: ["photo", "photography", "camera", "picture", "smoke", "smoking", "alcohol", "phone", "mobile phone", "rules", "allowed", "prohibited", "conduct", "silence"],
    text:
      "Photography, smoking and alcohol are prohibited in the Ashram, as is climbing the Hill beyond Skandashram. Please switch off or silence your mobile phone, and keep silence in the temple, shrines and meditation halls.",
    links: [
      { label: "Policies and restrictions", href: "/ashram/accommodation" },
      { label: "Etiquette", href: "/ashram/etiquette" },
    ],
  },
  {
    id: "travel",
    keys: ["reach", "get to", "travel", "how to come", "directions", "airport", "train", "railway", "bus", "taxi", "chennai", "bangalore", "bengaluru", "pondicherry", "puducherry", "flight", "distance", "how far", "address", "map"],
    text:
      "Tiruvannamalai is reached by air, rail or road. The usual airport is Chennai International Airport (172 km); Puducherry (about 100 km) and Bengaluru (about 200 km) are also options, with taxis available. Tiruvannamalai has its own railway station, and buses run from Bengaluru, Chennai, Vellore and Madurai. The Ashram is about 3 km from the railway and bus stations and 2 km south of the main temple.\n\nAddress: Sri Ramanasramam P.O., Tiruvannamalai, Tamil Nadu 606 603.",
    links: [
      { label: "Visiting us — travel", href: "/ashram/visiting" },
      { label: "Map and directions", href: "/ashram/contact" },
    ],
  },
  {
    id: "climate",
    keys: ["weather", "climate", "best time", "when to visit", "season", "hot", "rain", "monsoon", "winter", "summer"],
    text:
      "It is generally hot and dry; light cotton clothing is advised. April–May are the hottest months. The rainy season is October–November. Winter (December–January) is brief and pleasant, with a light woollen layer for early mornings. Devotees are encouraged to avoid visiting on full-moon and festival days.",
    links: [{ label: "Visiting us — climate", href: "/ashram/visiting" }],
  },
  {
    id: "festival",
    keys: ["festival", "festivals", "jayanti", "aradhana", "deepam", "karthigai", "kartikai", "navaratri", "sivaratri", "pongal", "advent", "calendar", "event", "events", "celebration", "next"],
    text: "",
    links: [{ label: "Festival calendar", href: "/ashram/calendar" }],
    dynamic: "festival",
  },
  {
    id: "caves",
    keys: ["skandashram", "skandasramam", "virupaksha", "cave", "caves", "climb", "hill climb", "trek", "hike"],
    text:
      "Skandashram (where Bhagavan lived 1916–1922) and Virupaksha Cave (1899–1916) are open 8:30 am – 4:30 pm; it is a 1.5 km climb. Climbing beyond these points is prohibited by law, and overnight stays on the Hill are not allowed. Women are strongly advised not to walk unaccompanied on or around the Hill.",
    links: [
      { label: "Places to visit", href: "/ashram/accommodation" },
      { label: "Bhagavan at Arunachala", href: "/bhagavan/at-arunachala" },
    ],
  },
  {
    id: "girivalam",
    keys: ["giri pradakshina", "pradakshina", "girivalam", "walk around", "circumambulation", "around the hill", "14 km"],
    text:
      "Giri Pradakshina is the walk around Arunachala Hill, about 14 km, done clockwise. Bhagavan said: “For everybody it is good to make circuit of the hill.”",
    links: [{ label: "Walking around the Hill", href: "/arunachala/giri-pradakshina" }],
  },
  {
    id: "contact",
    keys: ["contact", "phone number", "phone", "call", "email", "mail", "telephone", "reach the ashram", "office"],
    text:
      "Phone: +91 4175 237200, +91 4175 237400 or +91 4175 236624. Email: ashram@gururamana.org. For accommodation: stay@gururamana.org or +91 73390 19221 (7:30 am – 12:30 pm and 2:00 – 6:30 pm IST).",
    links: [{ label: "All contact details and map", href: "/ashram/contact" }],
  },
  {
    id: "donate",
    keys: ["donate", "donation", "donations", "contribute", "offering", "80g", "tax", "receipt", "seva", "annadhanam"],
    text:
      "The Ashram does not solicit donations; voluntary donations are accepted, including for annadhanam, bhiksha, Narayana seva, the goshala and pujas, and a receipt is always given. Sri Ramanasramam holds an 80G certificate, so eligible donors can claim income-tax exemption. For donation queries, write to donations@gururamana.org.",
    links: [
      { label: "Compliance (80G)", href: "/compliance" },
      { label: "Email donations@gururamana.org", href: "mailto:donations@gururamana.org" },
    ],
  },
  {
    id: "dispensary",
    keys: ["dispensary", "doctor", "medical", "medicine", "hospital", "clinic", "health", "sick", "ill"],
    text:
      "The Ashram runs a free dispensary for Ashram residents and local people, open 8:00 – 11:00 am (closed on Sunday). The Ashram can also arrange medical assistance if needed — please let them know of any health needs in advance.",
    links: [{ label: "Accommodation and services", href: "/ashram/accommodation" }],
  },
  {
    id: "library",
    keys: ["library", "borrow", "reading room"],
    text:
      "Sri Ramana Library in the Ashram has an extensive collection of spiritual books in many languages. It is open 8:30 – 11:00 am and 2:00 – 5:00 pm. Visitors are welcome to browse; membership is needed to borrow.",
    links: [{ label: "Visiting us", href: "/ashram/visiting" }],
  },
  {
    id: "books",
    keys: ["book", "books", "bookstore", "bookshop", "book stall", "bookstall", "buy", "publications", "pdf", "read online", "download", "ebook"],
    text:
      "Many books are free to read and download on this website, including “Who am I?”, Talks with Ramana Maharshi and Gems from Bhagavan. Printed books, photographs and media can be ordered from the online bookstore. The bookstall at the Ashram is open 8:00 – 11:30 am and 2:30 – 6:00 pm.",
    links: [
      { label: "Free publications", href: "/resources/publications" },
      { label: "Online bookstore", href: "https://bookstore.gururamana.org" },
    ],
  },
  {
    id: "whoami",
    keys: ["who am i", "self enquiry", "self-enquiry", "self inquiry", "enquiry", "inquiry", "teaching", "teachings", "meditation", "meditate", "begin", "start", "practice", "sadhana"],
    text:
      "The essence of Bhagavan’s teaching is in the small booklet “Who am I?”. From it: “When other thoughts arise, one should not pursue them but should diligently inquire, ‘To whom do they occur?’” Sevaka can only share what is published here — the pages below are the best place to begin.",
    links: [
      { label: "Who am I?", href: "/teachings/who-am-i" },
      { label: "Introduction to the teachings", href: "/teachings" },
    ],
  },
  {
    id: "life",
    keys: ["born", "birth", "birthday", "his life", "life of bhagavan", "life story", "biography", "who was", "who is ramana", "who is bhagavan", "ramana maharshi", "death experience", "mahanirvana", "passed away", "arrived", "1896", "1879", "1950"],
    text:
      "Bhagavan Sri Ramana Maharshi was born Venkataraman at Tiruchuzhi on 30 December 1879. At sixteen, in July 1896, he had the death experience in Madurai, and on 1 September 1896 he arrived at Arunachala, which he never left. He attained Mahanirvana at Sri Ramanasramam on 14 April 1950 at 8:47 pm.",
    links: [
      { label: "His life in pictures", href: "/bhagavan/life-in-pictures" },
      { label: "Early life", href: "/bhagavan/early-life" },
    ],
  },
  {
    id: "audio",
    keys: ["audio", "listen", "chant", "chanting", "song", "songs", "music", "mp3", "aksharamanamalai", "parayana", "hymn", "hymns", "radio"],
    text:
      "The audio library has the daily Tamil Parayana, Aksharamanamalai, hymns, scriptures such as the Ribhu Gita and Ashtavakra Gita, and talks — all playable on this website. Voice of Arunachala, the Ashram’s radio, plays live 24 hours a day.",
    links: [
      { label: "Audio library", href: "/resources/audio" },
      { label: "Voice of Arunachala radio", href: "/resources/radio" },
    ],
  },
  {
    id: "videos",
    keys: ["video", "videos", "youtube", "watch", "film", "in focus"],
    text: "Videos of talks at the Ashram, devotee interviews, evening parayana, events and the weekly “In Focus” are on the Videos page.",
    links: [{ label: "Videos", href: "/resources/videos" }],
  },
  {
    id: "photos",
    keys: ["photo gallery", "photos", "photographs", "images", "gallery", "360", "panoramic"],
    text: "There are galleries of Bhagavan, Arunachala and recent Ashram events, plus 360° views of the shrines and Skandashram.",
    links: [{ label: "Photographs", href: "/resources/photos" }],
  },
  {
    id: "satsangh",
    keys: ["satsang", "satsangh", "kendra", "centre", "center", "group", "near me", "my city", "abroad", "usa", "uk", "europe", "australia"],
    text: "There are Ramana satsangh centres and groups in India and around the world. You can search the directory by town or country.",
    links: [
      { label: "Find a satsangh centre", href: "/satsangh/centres" },
      { label: "Starting a satsangh", href: "/satsangh/organising" },
    ],
  },
  {
    id: "newsletter",
    keys: ["newsletter", "saranagati", "subscribe", "mountain path", "journal", "magazine", "updates"],
    text: "Saranagati is the Ashram’s free monthly eNewsletter, and The Mountain Path is its quarterly journal, published since 1964.",
    links: [
      { label: "Sign up for Saranagati", href: "/satsangh/newsletter" },
      { label: "The Mountain Path", href: "/resources/mountain-path" },
    ],
  },
  {
    id: "app",
    keys: ["app", "android", "iphone", "ios", "play store", "app store"],
    text: "The Ramanasramam app, the Voice of Arunachala radio app and the Parayana app are available for Android and iPhone.",
    links: [
      { label: "Parayana app", href: "/resources/parayana-app" },
      { label: "Radio app", href: "/resources/radio" },
    ],
  },
];
