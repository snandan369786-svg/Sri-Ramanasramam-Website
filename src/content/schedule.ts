/** The Ashram's daily routine (from "Ashram at a Glance" and "Activities"). Times are IST. */
export type ScheduleItem = { time: string; title: string; place?: string; guestsOnly?: boolean; until?: string };

export const daily: ScheduleItem[] = [
  { time: "05:30", title: "Ashram opens" },
  { time: "06:00", title: "Chanting of Aksharamanamalai", place: "New Hall" },
  { time: "06:45", title: "Chanting and milk offering to Bhagavan", place: "Samadhi Hall" },
  { time: "07:00", title: "Breakfast", place: "Dining Hall", guestsOnly: true },
  { time: "08:00", title: "Chanting of the Vedas", place: "Before Bhagavan’s Shrine" },
  { time: "09:00", title: "Puja at Bhagavan’s Shrine, then at Mother’s Shrine" },
  { time: "09:45", title: "Narayana Seva (feeding of sadhus)" },
  { time: "11:00", title: "Mother’s Shrine and Samadhi Hall close", until: "14:00" },
  { time: "11:30", title: "Lunch", place: "Dining Hall", guestsOnly: true },
  { time: "14:00", title: "Shrines reopen" },
  { time: "16:00", title: "Tea or hot milk", place: "Dining Hall", guestsOnly: true },
  { time: "16:00", title: "Reading in Tamil", place: "Reading Hall" },
  { time: "16:30", title: "Reading in English", place: "Reading Hall" },
  { time: "17:00", title: "Chanting of the Vedas, then puja at both shrines", place: "Before Bhagavan’s Shrine" },
  { time: "18:00", title: "Tamil Parayana (Monday – Saturday)" },
  { time: "19:00", title: "Dinner", place: "Dining Hall", guestsOnly: true },
  { time: "20:30", title: "Ashram closes" },
];

export const facilities = [
  { name: "Ashram and shrines", hours: "5:30 am – 11:00 am · 2:00 pm – 8:30 pm" },
  { name: "Meditation Hall", hours: "4:00 am – 12:30 pm · 2:00 pm – 9:00 pm" },
  { name: "Bookstall", hours: "8:00 am – 11:30 am · 2:30 pm – 6:00 pm" },
  { name: "Accommodation Office", hours: "7:30 am – 12:30 pm · 2:00 pm – 6:30 pm" },
  { name: "Cashier / Accounts", hours: "7:30 am – 12:30 pm · 2:00 pm – 5:30 pm" },
  { name: "Library", hours: "8:30 am – 11:00 am · 2:00 pm – 5:00 pm" },
  { name: "Free Dispensary", hours: "8:00 am – 11:00 am (closed Sunday)" },
  { name: "Skandashram & Virupaksha Cave", hours: "8:30 am – 4:30 pm (1.5 km climb)" },
];

export const scheduleNote =
  "Meals are for registered guests and invitees only — please line up 10 minutes early. The schedule changes on special days such as Aradhana, Jayanti, Deepam, full moon and eclipses.";

export type Festival = { name: string; when: string; months: number[]; text: string };

/** Festivals through the year. Exact dates follow the Tamil calendar and change each year. */
export const festivals: Festival[] = [
  { name: "Bhagavan’s Jayanti", when: "December – January", months: [12, 1], text: "Bhagavan’s birthday: a great family gathering of devotees, elaborate abhishekam and pujas, and special bhiksha, as during his lifetime." },
  { name: "Pongal", when: "13 – 15 January", months: [1], text: "The harvest festival, followed by Mattu Pongal, the festival of cows." },
  { name: "Sri Vidya Havan", when: "January – February", months: [1, 2], text: "A full-day homa (fire worship) to rededicate the Meru-Chakra of Mother’s Shrine." },
  { name: "Maha Sivaratri", when: "February – March", months: [2, 3], text: "The Great Night of Siva, when Siva manifested as Arunachala: an all-night vigil, pujas, chanting and circling of the Hill." },
  { name: "Bhagavan’s Aradhana", when: "April – May", months: [4, 5], text: "The anniversary of Bhagavan’s Mahanirvana, with special abhishekam, puja and bhiksha." },
  { name: "Mahapuja", when: "May – June", months: [5, 6], text: "Observance of the Mahasamadhi of Bhagavan’s mother, Alagammal." },
  { name: "Guru Poornima", when: "July", months: [7], text: "The day on which devotees especially revere their Guru." },
  { name: "Advent Day", when: "1 September", months: [9], text: "Celebrates Bhagavan’s arrival at Arunachala on this day in 1896." },
  { name: "Navaratri", when: "September – October", months: [9, 10], text: "Nine nights in adoration of the Divine Mother, with daily floral decorations, ending in a procession around the Ashram on Vijayadasami." },
  { name: "Kartikai Deepam", when: "November – December", months: [11, 12], text: "Tiruvannamalai’s great ten-day festival. Temple chariots are drawn through the town, and at sunset on the full-moon day the beacon on the summit of Arunachala is lit, burning for a week or more." },
  { name: "Sri Chakra Puja", when: "Every Friday, full moon and first day of each Tamil month", months: [], text: "A powerful Devi puja in Mother’s Shrine, 6:00 – 8:45 pm." },
];
