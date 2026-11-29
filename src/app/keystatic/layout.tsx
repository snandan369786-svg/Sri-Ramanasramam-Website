import type { Metadata } from "next";
import KeystaticApp from "./keystatic";

/* The site editor for Ashram staff. It has its own page layout (no site
   header or footer) and is never indexed by search engines. */

export const metadata: Metadata = {
  title: "Site editor · Sri Ramanasramam",
  robots: { index: false, follow: false },
};

const online = !!process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO;

export default function KeystaticLayout() {
  if (process.env.NODE_ENV === "production" && !online) {
    return (
      <html lang="en">
        <body style={{ fontFamily: "system-ui, sans-serif", padding: "3rem", maxWidth: "40rem", margin: "0 auto", lineHeight: 1.6 }}>
          <h1>Site editor</h1>
          <p>
            The site editor is not switched on for the live website yet. It runs on the Ashram’s editing computer
            (<code>npm run dev</code>, then open <code>/keystatic</code>), or online once GitHub editing is set up — see the README.
          </p>
        </body>
      </html>
    );
  }
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}
