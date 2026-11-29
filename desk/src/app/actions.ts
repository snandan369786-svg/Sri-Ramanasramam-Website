"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkLogin, endSession, requireUser, startSession } from "@/lib/auth";
import { docById, normaliseDoc, validate } from "@/lib/docs";
import { approve, createProposal, listProposals, sendBack, withdraw } from "@/lib/github";

export type FormState = { error?: string; errors?: string[] } | undefined;

/* ── Sign in / out ───────────────────────────────────────────────────────── */

// Slow down guessing: after 5 wrong tries, an email is locked for 15 minutes
const tries = new Map<string, { n: number; until: number }>();

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const t = tries.get(email);
  if (t && t.until > Date.now()) return { error: "Too many attempts. Please wait 15 minutes and try again." };
  const user = checkLogin(email, password);
  if (!user) {
    const n = (t && t.until > Date.now() ? 0 : (t?.n ?? 0)) + 1;
    tries.set(email, { n, until: n >= 5 ? Date.now() + 15 * 60_000 : 0 });
    await new Promise((r) => setTimeout(r, 600));
    return { error: "That email and password do not match. Please try again." };
  }
  tries.delete(email);
  await startSession(user);
  redirect("/");
}

export async function logout() {
  await endSession();
  redirect("/login");
}

/* ── Proposals ───────────────────────────────────────────────────────────── */

export async function propose(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const doc = docById(String(form.get("doc")));
  if (!doc) return { error: "Unknown section." };
  const note = String(form.get("note") ?? "").trim();
  if (note.length < 3) return { error: "Please say in a few words what you changed and why." };
  let data: Record<string, unknown>;
  try {
    data = normaliseDoc(doc, JSON.parse(String(form.get("data"))));
  } catch {
    return { error: "The form could not be read. Please reload the page and try again." };
  }
  const errors = validate(doc.fields, data);
  if (errors.length) return { error: "Please correct these first:", errors };
  const revises = Number(form.get("revises")) || undefined;
  let n: number;
  try {
    n = await createProposal(doc, data, note.slice(0, 120), user, revises);
  } catch (e) {
    return { error: `The proposal could not be sent: ${(e as Error).message}` };
  }
  if (user.role === "president") {
    // The President's own changes need no approval: publish straight away
    try {
      await approve(n, user);
    } catch (e) {
      revalidatePath("/");
      return { error: `Saved, but not yet published: ${(e as Error).message} You can publish it from the desk.` };
    }
    revalidatePath("/");
    redirect(`/proposals/${n}?approved=1`);
  }
  revalidatePath("/");
  redirect(`/proposals/${n}?sent=1`);
}

export async function approveAction(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser("president");
  const n = Number(form.get("n"));
  try {
    await approve(n, user);
  } catch (e) {
    return { error: (e as Error).message };
  }
  revalidatePath("/");
  redirect(`/proposals/${n}?approved=1`);
}

export async function sendBackAction(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser("president");
  const n = Number(form.get("n"));
  const comment = String(form.get("comment") ?? "").trim();
  if (comment.length < 3) return { error: "Please write a short note saying what should change." };
  try {
    await sendBack(n, user, comment.slice(0, 1000));
  } catch (e) {
    return { error: (e as Error).message };
  }
  revalidatePath("/");
  redirect(`/proposals/${n}`);
}

export async function withdrawAction(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const n = Number(form.get("n"));
  const p = (await listProposals()).find((x) => x.number === n);
  if (!p) return { error: "Proposal not found." };
  if (user.role !== "president" && p.meta.by !== user.role) return { error: "Only the person who proposed this can withdraw it." };
  try {
    await withdraw(n, user);
  } catch (e) {
    return { error: (e as Error).message };
  }
  revalidatePath("/");
  redirect(`/proposals/${n}`);
}
