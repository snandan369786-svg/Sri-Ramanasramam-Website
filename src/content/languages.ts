/* English page → its Tamil version (kept small so the header can use it). */
export const TAMIL_OF: Record<string, string> = {
  "/": "/ta",
  "/bhagavan": "/ta/bhagavan",
  "/bhagavan/early-life": "/ta/bhagavan/early-life",
  "/bhagavan/at-arunachala": "/ta/bhagavan/at-arunachala",
  "/arunachala": "/ta/arunachala",
  "/teachings": "/ta/teachings",
  "/ashram": "/ta/ashram",
  "/satsangh/centres": "/ta/satsangh/centres",
  "/ashram/calendar": "/ta/ashram/calendar",
};

export const ENGLISH_OF: Record<string, string> = Object.fromEntries(Object.entries(TAMIL_OF).map(([en, ta]) => [ta, en]));
