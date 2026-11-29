/**
 * LIFE IN PICTURES — a pictorial timeline of Bhagavan's life.
 * Every fact here comes from the Bhagavan pages and the Timeline on this site.
 * To change a picture, point `image` at any file in /public/media.
 */

const G = "/media/site/photoset/Sri-Ramana-Maharshi-Photo-Galleries";
const T = "/media/site/Bhagavan/Timeline";

export type Era = { key: string; title: string; years: string };

export const eras: Era[] = [
  { key: "childhood", title: "Childhood", years: "1879 – 1895" },
  { key: "awakening", title: "Awakening", years: "1896" },
  { key: "hill", title: "On the Hill", years: "1896 – 1922" },
  { key: "ashram", title: "Sri Ramanasramam", years: "1922 – 1950" },
];

export type Moment = {
  era: string;
  year: string;
  date?: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  caption: string;
  /** Show the whole photograph (portraits) rather than filling the frame */
  contain?: boolean;
  link?: { label: string; href: string };
};

export const moments: Moment[] = [
  {
    era: "childhood",
    year: "1879",
    date: "30 December",
    title: "Born at Tiruchuzhi",
    text: "Just as the deity of the Bhuminatha temple re-entered the temple after the Arudra Darshanam festival, a son was born to Sundaram Iyer and Alagammal in the house beside it. He was named Venkataraman. The midwife saw the room filled with light.",
    image: `${T}/Thiruchuli_Ramana_Mandiram.png`,
    alt: "Sundara Mandiram, the house at Tiruchuzhi where Sri Ramana Maharshi was born",
    caption: "Sundara Mandiram, the birthplace at Tiruchuzhi",
    link: { label: "Read about his early life", href: "/bhagavan/early-life" },
  },
  {
    era: "childhood",
    year: "1886",
    title: "Found behind the Divine Mother",
    text: "Reprimanded for making paper boats from his father’s legal papers, the six-year-old disappeared. The temple priest found him sitting silently behind the image of the Divine Mother — even as a child he sought refuge in the Divine Presence.",
    image: `${T}/bhu2.jpg`,
    alt: "The Bhuminatheswara temple at Tiruchuzhi",
    caption: "The Bhuminatheswara temple, Tiruchuzhi",
  },
  {
    era: "childhood",
    year: "1892",
    title: "Schooldays in Madurai",
    text: "After his father died in February 1892, Venkataraman went to live with his uncle in Madurai and attended Scott’s Middle School, then the American Mission High School. He loved sport more than study, and slept so deeply that friends could carry him off without waking him.",
    image: `${T}/OTH_033_Scott-sMiddleSchool.jpg`,
    alt: "Scott’s Middle School, Madurai",
    caption: "Scott’s Middle School, Madurai",
  },
  {
    era: "childhood",
    year: "1895",
    date: "November",
    title: "He hears the word “Arunachala”",
    text: "Asked where he had come from, a visiting relative answered, “From Arunachala.” The boy exclaimed in wonder — the name had always shone in his mind as something of surpassing grandeur.",
    image: "/media/site/Arunachala/Arunachala1.png",
    alt: "The holy hill Arunachala",
    caption: "Arunachala, the Hill of Wisdom",
  },
  {
    era: "awakening",
    year: "1896",
    date: "Mid-July",
    title: "The death experience",
    text: "Alone in an upstairs room of his uncle’s house, the sixteen-year-old was seized by a sudden fear of death. He lay still and enquired, “What is it that dies?” — and realised that he was the deathless Self. From that moment absorption in the Self never left him.",
    image: "/media/site/Bhagavan/Ramana_Mandiram_Madurai.png",
    alt: "Ramana Mandiram, the house in Madurai where the death experience took place",
    caption: "Ramana Mandiram, Madurai",
    link: { label: "Read it in his own words", href: "/bhagavan/death-experience" },
  },
  {
    era: "awakening",
    year: "1896",
    date: "29 August",
    title: "He leaves home",
    text: "Taunted by his brother for his indifference to study, he resolved to leave. He took three rupees for the journey and left a note: “I have in search of my father and in obedience to His command started from here… none need grieve over this affair.”",
    image: `${T}/1896notecopy.jpg`,
    alt: "The farewell note written by Venkataraman in 1896",
    caption: "The parting note",
    link: { label: "Follow the journey", href: "/bhagavan/journey-home" },
  },
  {
    era: "awakening",
    year: "1896",
    date: "1 September",
    title: "Arrival at Arunachala",
    text: "Three days after leaving Madurai he reached Tiruvannamalai and went straight to the great temple. Every gate and door stood open and no one was inside. Before his Father Arunachala he said: “I have come at your call, Lord. Accept me and do with me as you will.”",
    image: "/media/site/Bhagavan/Arunachala_Temple.jpg",
    alt: "The great Arunachaleswara temple at Tiruvannamalai",
    caption: "The Arunachaleswara temple",
  },
  {
    era: "hill",
    year: "1896",
    title: "Patala Lingam",
    text: "To escape boys who threw stones at the young Brahmana Swami, he sat in an underground vault where no sunlight reached, so absorbed in the Self that he did not notice the ants and vermin biting him. Devotees carried him out, still unaware.",
    image: "/media/site/Bhagavan/patala-lingam-shrine.jpg",
    alt: "The Patala Lingam shrine today: a garlanded Siva lingam in a small stone sanctum, lit by an oil lamp",
    caption: "The Patala Lingam shrine, Arunachaleswara temple",
    contain: true,
    link: { label: "Read about his years at Arunachala", href: "/bhagavan/at-arunachala" },
  },
  {
    era: "hill",
    year: "1898",
    date: "December",
    title: "His mother comes to Pavalakkunru",
    text: "Alagammal begged her son to come home. He sat in silence, and at last wrote: “Whatever is destined not to happen will not happen, try how hard you may… The best course, therefore, is to remain silent.”",
    image: `${T}/Pavalakunru.jpg`,
    alt: "Pavalakkunru, an eastern spur of Arunachala",
    caption: "Pavalakkunru",
  },
  {
    era: "hill",
    year: "1899",
    title: "Virupaksha Cave",
    text: "He moved onto the Hill itself and lived for seventeen years in Virupaksha Cave, shaped like the sacred syllable Om. Children, seekers, squirrels and monkeys alike were drawn to his silent radiance.",
    image: `${T}/cave5.png`,
    alt: "Virupaksha Cave on the slopes of Arunachala",
    caption: "Virupaksha Cave",
  },
  {
    era: "hill",
    year: "1900 – 1902",
    title: "The first teachings",
    text: "Still keeping silence, he wrote out answers to the questions of Gambhiram Seshayya and Sivaprakasam Pillai. They were later published as Self-Enquiry and Who am I? — the essence of his teaching.",
    image: `${G}/CAV_32_33_ac_from-glass-plate_sitting-on-stone-at-mango-tree-cave_first-photo.jpg`,
    alt: "The earliest photograph of Sri Ramana Maharshi: a young man seated on a stone at Mango Tree Cave",
    caption: "The earliest photograph of Bhagavan, at Mango Tree Cave",
    contain: true,
    link: { label: "Read “Who am I?”", href: "/teachings/who-am-i" },
  },
  {
    era: "hill",
    year: "1907",
    date: "18 November",
    title: "“Bhagavan Sri Ramana Maharshi”",
    text: "The scholar-poet Kavyakantha Ganapati Muni received upadesa from the young Swami and declared that he should henceforth be called Bhagavan Sri Ramana Maharshi.",
    image: `${G}/SOS_031_032_006_restored-non-ac-version-of-06_on-deer-skin-when-young_1_BKST_007.jpg`,
    alt: "Sri Ramana Maharshi as a young man, seated on a deer skin",
    caption: "Bhagavan as a young man",
    contain: true,
  },
  {
    era: "hill",
    year: "1911",
    date: "November",
    title: "The first Westerner",
    text: "F. H. Humphreys became the first Westerner to meet Bhagavan — the beginning of the stream of seekers from every country that continues to this day.",
    image: `${T}/Humphreys.jpg`,
    alt: "F. H. Humphreys",
    caption: "F. H. Humphreys",
  },
  {
    era: "hill",
    year: "1912",
    title: "Second death experience",
    text: "At Tortoise Rock, in the presence of Vasudeva Sastri and others, his body grew still and blue for fifteen or twenty minutes while, he said, the heart-centre on the right went on working as ever.",
    image: `${T}/Tortoise_Rock.png`,
    alt: "Tortoise Rock on Arunachala",
    caption: "Tortoise Rock",
  },
  {
    era: "hill",
    year: "1916",
    title: "Skandashram",
    text: "Bhagavan moved a little higher up the Hill to Skandashram. His mother came to live with him, cooking for the small group of devotees and receiving intense spiritual training.",
    image: `${G}/CAV_40_bha_sitting-on-leopard-skin-on-couch-at-skandasramam_legs-crossed_coloured.jpg`,
    alt: "Sri Ramana Maharshi seated cross-legged on a leopard skin on a couch at Skandashram",
    caption: "Bhagavan at Skandashram",
    contain: true,
  },
  {
    era: "ashram",
    year: "1922",
    date: "19 May",
    title: "Mother’s Mahasamadhi — the Ashram begins",
    text: "Alagammal attained liberation with Bhagavan’s hands on her heart and head. She was laid to rest at the foot of the Hill. Bhagavan went there often, until one day he stayed: “Something placed me here and I obeyed.” Sri Ramanasramam grew around him.",
    image: `${T}/mother2.jpg`,
    alt: "An early photograph of the thatched shrine over Mother Alagammal’s samadhi, where Sri Ramanasramam began",
    caption: "Mother’s shrine — where the Ashram began",
    link: { label: "How the Ashram grew", href: "/bhagavan/ramanasramam" },
  },
  {
    era: "ashram",
    year: "1927 – 1928",
    title: "Upadesa Saram and Ulladu Narpadu",
    text: "In these years Bhagavan composed Upadesa Saram and Ulladu Narpadu (Forty Verses on Reality) — the most complete statements of his teaching in verse.",
    image: `${G}/IOH_61_bha_sat-on-couch-in-old-hall_correcting-something_CMYK.jpg`,
    alt: "Sri Ramana Maharshi seated on his couch in the Old Hall, correcting a manuscript",
    caption: "Bhagavan in the Old Hall",
    contain: true,
  },
  {
    era: "ashram",
    year: "1920s – 1940s",
    title: "Life in the Old Hall",
    text: "Day and night devotees sat with him in the Old Hall, where the silence was vibrant with his grace. He never left the Ashram except for his walks on the Hill and in Palakottu, so that all who came could see him at any hour.",
    image: `${G}/BOA_060_ac_standing-erect-on-hill-with-kamandalam-and-cane_att-to-his-right.jpg`,
    alt: "Sri Ramana Maharshi standing on the Hill with his walking stick and water pot",
    caption: "Bhagavan on the Hill",
    contain: true,
  },
  {
    era: "ashram",
    year: "1948",
    date: "18 June",
    title: "Cow Lakshmi",
    text: "Lakshmi, the cow who was so dear to Bhagavan, attained Nirvana. He tended her at the end as he had tended his mother.",
    image: `${T}/lakshmi.jpg`,
    alt: "Bhagavan with Cow Lakshmi",
    caption: "Cow Lakshmi",
  },
  {
    era: "ashram",
    year: "1949",
    date: "17 March",
    title: "Kumbhabhishekam of Mother’s Temple",
    text: "The Matrubhuteswara Temple over his mother’s shrine was consecrated in his presence. Too weak to turn the great key, he touched the Sri Chakra in the sanctum and sat for the first time on the stone couch in the new hall.",
    image: `${T}/kumba2.jpg`,
    alt: "The Kumbhabhishekam of the Matrubhuteswara Temple in 1949",
    caption: "The Kumbhabhishekam, 1949",
  },
  {
    era: "ashram",
    year: "1950",
    date: "14 April",
    title: "Mahanirvana",
    text: "As devotees sang “Arunachala Siva” on the verandah, Bhagavan opened his eyes, smiled, and passed at 8:47 pm. At that moment a great star moved slowly across the sky towards the peak of Arunachala, seen as far away as Bombay.",
    image: "/media/site/Bhagavan/Bhagavan-s-Shrine_Jim.jpg",
    alt: "Bhagavan’s Samadhi shrine at Sri Ramanasramam",
    caption: "Bhagavan’s Samadhi shrine",
    link: { label: "Visit the Ashram", href: "/ashram/visiting" },
  },
];

export const closingQuote = {
  text: "They say that I am going away, but where can I go? I am here.",
  cite: "Bhagavan",
};
