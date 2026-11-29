import "server-only";
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/* Two accounts only, set in the desk's environment settings:
   the President (approves) and one staff member (proposes).
   Passwords are stored only as scrypt hashes (npm run hash-password). */

export type Role = "president" | "staff";
export type User = { role: Role; name: string; email: string };

function account(role: Role) {
  const P = role === "president" ? "PRESIDENT" : "STAFF";
  const email = process.env[`${P}_EMAIL`]?.trim().toLowerCase();
  const hash = process.env[`${P}_PASSWORD_HASH`]?.trim();
  if (!email || !hash) return null;
  return { role, email, hash, name: process.env[`${P}_NAME`]?.trim() || (role === "president" ? "President" : "Staff") };
}

function verifyPassword(password: string, stored: string) {
  const [kind, salt, hash] = stored.split(":");
  if (kind !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64");
  const actual = scryptSync(password.normalize("NFKC"), Buffer.from(salt, "base64"), expected.length, { N: 16384, r: 8, p: 1 });
  return timingSafeEqual(actual, expected);
}

export function checkLogin(email: string, password: string): User | null {
  const e = email.trim().toLowerCase();
  let found: User | null = null;
  for (const role of ["president", "staff"] as Role[]) {
    const a = account(role);
    // Always run the hash check so timing does not reveal which emails exist
    const ok = a ? verifyPassword(password, a.hash) : false;
    if (a && a.email === e && ok) found = { role: a.role, name: a.name, email: a.email };
  }
  return found;
}

/* ── Sessions: a signed cookie, valid for 12 hours ───────────────────────── */

const COOKIE = "desk_session";
const HOURS = 12;

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET must be set (at least 32 characters).");
  return s;
}

const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

export async function startSession(user: User) {
  const payload = Buffer.from(JSON.stringify({ r: user.role, exp: Date.now() + HOURS * 3600_000 })).toString("base64url");
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: HOURS * 3600,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function currentUser(): Promise<User | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;
  const [payload, sig] = raw.split(".");
  if (!payload || !sig) return null;
  const good = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (good.length !== given.length || !timingSafeEqual(good, given)) return null;
  try {
    const { r, exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (typeof exp !== "number" || Date.now() > exp) return null;
    const a = account(r);
    return a ? { role: a.role, name: a.name, email: a.email } : null;
  } catch {
    return null;
  }
}

export async function requireUser(role?: Role): Promise<User> {
  const u = await currentUser();
  if (!u) redirect("/login");
  if (role && u.role !== role) redirect("/");
  return u;
}
