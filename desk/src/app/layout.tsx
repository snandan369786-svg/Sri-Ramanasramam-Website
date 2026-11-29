import type { Metadata } from "next";
import Link from "next/link";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { LogOut } from "lucide-react";
import { currentUser } from "@/lib/auth";
import { logout } from "@/app/actions";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Ramana Seva Desk", template: "%s · Ramana Seva Desk" },
  description: "Staff desk for the Sri Ramanasramam website",
  robots: { index: false, follow: false },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
          Skip to main content
        </a>
        <header className="bg-forest-deep text-white">
          <div className="mx-auto flex min-h-16 max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-2">
            <Link href="/" className="font-serif text-[1.55rem] font-semibold tracking-wide">
              Ramana Seva Desk
              <span className="ml-2 align-middle text-sm font-normal text-white/75">Sri Ramanasramam website</span>
            </Link>
            {user && (
              <div className="flex items-center gap-3 text-[0.95rem]">
                <span>
                  {user.name}
                  <span className="ml-2 rounded-full bg-white/15 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider">
                    {user.role === "president" ? "Approves" : "Proposes"}
                  </span>
                </span>
                <form action={logout}>
                  <button className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-semibold hover:bg-white/10">
                    <LogOut aria-hidden className="h-4 w-4" /> Sign out
                  </button>
                </form>
              </div>
            )}
          </div>
        </header>
        <main id="main" className="mx-auto max-w-5xl px-4 py-8 sm:py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
