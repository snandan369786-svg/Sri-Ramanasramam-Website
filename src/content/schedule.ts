/** The Ashram's daily routine (from "Ashram at a Glance" and "Activities"). Times are IST. */
export type ScheduleItem = { time: string; title: string; place?: string; guestsOnly?: boolean; until?: string };

import scheduleJson from "@/content/editable/schedule.json";

/* Daily timings and opening hours live in src/content/editable/schedule.json,
   which Ashram staff can change in the site editor (/keystatic). */
export const daily: ScheduleItem[] = scheduleJson.daily.map((d) => ({
  time: d.time,
  title: d.title,
  ...(d.place ? { place: d.place } : {}),
  ...(d.guestsOnly ? { guestsOnly: true } : {}),
  ...(d.until ? { until: d.until } : {}),
}));

export const facilities: { name: string; hours: string }[] = scheduleJson.facilities;

export const scheduleNote: string = scheduleJson.note;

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
