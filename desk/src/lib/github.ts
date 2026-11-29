import "server-only";
import type { Doc } from "@/lib/docs";
import { docById } from "@/lib/docs";
import type { User } from "@/lib/auth";

/* The desk keeps no database. Each proposal is a pull request on the
   website's GitHub repository, made by the desk on the staff member's behalf:
   - proposing   = a new branch with the changed file + a pull request
   - approving   = merging it into the main branch (the host then publishes)
   - sending back / withdrawing = closing it, with the President's comment
   Staff and the President never see GitHub; the desk does this for them. */

// GITHUB_API_URL is only for testing against a stand-in server
const API = process.env.GITHUB_API_URL || "https://api.github.com";

function repo() {
  // Accept "owner/name", or a full GitHub address, with stray spaces or ".git"
  const r = (process.env.GITHUB_REPO ?? "")
    .trim()
    .replace(/^https?:\/\/(www\.)?github\.com\//i, "")
    .replace(/\.git$/i, "")
    .replace(/\/+$/, "");
  if (!/^[\w.-]+\/[\w.-]+$/.test(r)) throw new Error("GITHUB_REPO must be set, e.g. owner/name");
  return r;
}
const base = () => process.env.GITHUB_BRANCH?.trim() || "main";

export class GitHubError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

async function gh<T = unknown>(path: string, init: RequestInit = {}): Promise<T> {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) throw new Error("GITHUB_TOKEN must be set");
  const res = await fetch(`${API}/repos/${repo()}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "ramana-seva-desk",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
  });
  if (!res.ok) {
    let msg = res.statusText;
    try {
      msg = ((await res.json()) as { message?: string }).message ?? msg;
    } catch {}
    throw new GitHubError(res.status, msg);
  }
  return (res.status === 204 ? null : await res.json()) as T;
}

const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64");
const unb64 = (s: string) => Buffer.from(s, "base64").toString("utf8");

export async function readFile(path: string, ref = base()): Promise<{ data: Record<string, unknown>; sha: string }> {
  const f = await gh<{ content: string; sha: string }>(`/contents/${path}?ref=${encodeURIComponent(ref)}`);
  return { data: JSON.parse(unb64(f.content)), sha: f.sha };
}

/* ── Proposal details live in the pull request description ───────────────── */

export type Status = "waiting" | "published" | "sent-back" | "withdrawn";

export type Meta = { doc: string; by: string; byName: string; note: string; at: string; revises?: number };
type Decision = { status: "sent-back" | "withdrawn" | "published"; by: string; at: string; comment?: string };

const META = /<!-- desk-meta:([A-Za-z0-9+/=]+) -->/;
const DECISION = /<!-- desk-decision:([A-Za-z0-9+/=]+) -->/;

type PR = {
  number: number;
  title: string;
  body: string | null;
  state: "open" | "closed";
  merged_at: string | null;
  created_at: string;
  closed_at: string | null;
  head: { ref: string; sha: string };
  base: { sha: string };
  mergeable?: boolean | null;
};

export type Proposal = {
  number: number;
  title: string;
  status: Status;
  meta: Meta;
  doc?: Doc;
  decision?: Decision;
  createdAt: string;
  closedAt?: string;
  branch: string;
  headSha: string;
  baseSha: string;
};

function toProposal(pr: PR): Proposal | null {
  const m = pr.body?.match(META);
  if (!m || !pr.head.ref.startsWith("desk/")) return null;
  const meta = JSON.parse(unb64(m[1])) as Meta;
  const d = pr.body?.match(DECISION);
  const decision = d ? (JSON.parse(unb64(d[1])) as Decision) : undefined;
  const status: Status = pr.merged_at ? "published" : pr.state === "open" ? "waiting" : decision?.status === "withdrawn" ? "withdrawn" : "sent-back";
  return {
    number: pr.number,
    title: pr.title,
    status,
    meta,
    doc: docById(meta.doc),
    decision,
    createdAt: pr.created_at,
    closedAt: pr.merged_at ?? pr.closed_at ?? undefined,
    branch: pr.head.ref,
    headSha: pr.head.sha,
    baseSha: pr.base.sha,
  };
}

export async function listProposals(): Promise<Proposal[]> {
  const prs = await gh<PR[]>(`/pulls?state=all&sort=created&direction=desc&per_page=100&base=${base()}`);
  return prs.map(toProposal).filter((p): p is Proposal => !!p);
}

export async function getProposal(n: number): Promise<{ p: Proposal; pr: PR } | null> {
  try {
    const pr = await gh<PR>(`/pulls/${n}`);
    const p = toProposal(pr);
    return p ? { p, pr } : null;
  } catch (e) {
    if (e instanceof GitHubError && e.status === 404) return null;
    throw e;
  }
}

function stamp() {
  const d = new Date(Date.now() + 330 * 60_000); // Tiruvannamalai time
  return d.toISOString().slice(0, 19).replace(/[-:T]/g, "").replace(/^(\d{8})/, "$1-");
}

export async function createProposal(doc: Doc, data: Record<string, unknown>, note: string, user: User, revises?: number) {
  const ref = await gh<{ object: { sha: string } }>(`/git/ref/heads/${base()}`);
  const branch = `desk/${doc.id}-${stamp()}`;
  await gh(`/git/refs`, { method: "POST", body: JSON.stringify({ ref: `refs/heads/${branch}`, sha: ref.object.sha }) });
  const current = await readFile(doc.path, branch);
  await gh(`/contents/${doc.path}`, {
    method: "PUT",
    body: JSON.stringify({
      message: `${doc.title}: ${note}\n\nProposed by ${user.name} on the staff desk.`,
      content: b64(JSON.stringify(data, null, 2) + "\n"),
      sha: current.sha,
      branch,
    }),
  });
  const meta: Meta = { doc: doc.id, by: user.role, byName: user.name, note, at: new Date().toISOString(), ...(revises ? { revises } : {}) };
  const pr = await gh<PR>(`/pulls`, {
    method: "POST",
    body: JSON.stringify({
      title: `${doc.title}: ${note}`,
      head: branch,
      base: base(),
      body:
        user.role === "president"
          ? `Made by **${user.name}** (President) on the Ramana Seva Desk and published directly.\n\n> ${note}\n\n<!-- desk-meta:${b64(JSON.stringify(meta))} -->`
          : `Proposed by **${user.name}** on the Ramana Seva Desk.\n\n> ${note}\n\nWaiting for the President’s approval. Please review and approve on the desk, not here.\n\n<!-- desk-meta:${b64(JSON.stringify(meta))} -->`,
    }),
  });
  return pr.number;
}

async function decide(pr: PR, decision: Decision, close: boolean) {
  const body = (pr.body ?? "").replace(DECISION, "").trimEnd() + `\n<!-- desk-decision:${b64(JSON.stringify(decision))} -->`;
  await gh(`/pulls/${pr.number}`, { method: "PATCH", body: JSON.stringify({ body, ...(close ? { state: "closed" } : {}) }) });
}

export async function approve(n: number, user: User) {
  const got = await getProposal(n);
  if (!got || got.p.status !== "waiting") throw new Error("This proposal is no longer waiting for approval.");
  const { p, pr } = got;
  const own = p.meta.byName === user.name;
  for (let attempt = 1; ; attempt++) {
    try {
      await gh(`/pulls/${n}/merge`, {
        method: "PUT",
        body: JSON.stringify({
          merge_method: "squash",
          sha: p.headSha,
          commit_title: `${p.title} (#${n})`,
          commit_message: own ? `Made and published by ${user.name} on the Ramana Seva Desk.` : `Proposed by ${p.meta.byName}. Approved by ${user.name} on the Ramana Seva Desk.`,
        }),
      });
      break;
    } catch (e) {
      // A pull request made moments ago may not be ready to merge yet
      if (e instanceof GitHubError && e.status === 405 && attempt < 4) {
        await new Promise((r) => setTimeout(r, 1500 * attempt));
        continue;
      }
      if (e instanceof GitHubError && (e.status === 405 || e.status === 409)) {
        throw new Error("This change clashes with a newer change to the same section, so it cannot be published as it is. Please send it back so it can be proposed again from the current website.");
      }
      throw e;
    }
  }
  // Record who approved, then tidy up the branch
  await decide(pr, { status: "published", by: user.name, at: new Date().toISOString() }, false).catch(() => {});
  await gh(`/git/refs/heads/${p.branch}`, { method: "DELETE" }).catch(() => {});
}

export async function sendBack(n: number, user: User, comment: string) {
  const got = await getProposal(n);
  if (!got || got.p.status !== "waiting") throw new Error("This proposal is no longer waiting for approval.");
  await decide(got.pr, { status: "sent-back", by: user.name, at: new Date().toISOString(), comment }, true);
}

export async function withdraw(n: number, user: User) {
  const got = await getProposal(n);
  if (!got || got.p.status !== "waiting") throw new Error("This proposal is no longer waiting for approval.");
  await decide(got.pr, { status: "withdrawn", by: user.name, at: new Date().toISOString() }, true);
}

/** The host's preview of the website with this change in place, once it is ready */
export async function previewUrl(sha: string): Promise<string | null> {
  try {
    const deps = await gh<{ id: number; environment: string }[]>(`/deployments?sha=${sha}&per_page=5`);
    for (const d of deps) {
      const st = await gh<{ state: string; environment_url?: string; target_url?: string }[]>(`/deployments/${d.id}/statuses?per_page=5`);
      const ok = st.find((s) => s.state === "success" && (s.environment_url || s.target_url));
      if (ok) return ok.environment_url || ok.target_url || null;
    }
  } catch {}
  return null;
}
