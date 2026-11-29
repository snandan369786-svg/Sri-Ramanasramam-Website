import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { DOCS } from "@/lib/docs";
import { listProposals, type Proposal } from "@/lib/github";
import { StatusBadge, when } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

function Row({ p }: { p: Proposal }) {
  return (
    <li>
      <Link href={`/proposals/${p.number}`} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-paper">
        <span className="min-w-0">
          <span className="block font-semibold text-forest-deep">{p.doc?.title ?? p.meta.doc}</span>
          <span className="block text-[0.95rem] text-ink">{p.meta.note}</span>
          <span className="block text-sm text-muted">
            {p.meta.byName} · {when(p.createdAt)}
          </span>
        </span>
        <StatusBadge status={p.status} />
      </Link>
    </li>
  );
}

export default async function Home() {
  const user = await requireUser();
  let proposals: Proposal[] = [];
  let problem = "";
  try {
    proposals = await listProposals();
  } catch (e) {
    problem = (e as Error).message;
  }
  const waiting = proposals.filter((p) => p.status === "waiting");
  const done = proposals.filter((p) => p.status !== "waiting").slice(0, 15);
  const site = process.env.SITE_URL;

  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-serif text-[2.3rem] font-semibold leading-tight text-forest-deep">Namaste, {user.name}</h1>
        <p className="mt-1 text-muted">
          {user.role === "president"
            ? "Changes proposed by the staff wait here for your approval; nothing they propose reaches the website until you approve it. Changes you make yourself are published straight away."
            : "Propose a change to the website. The President reviews it, and once approved it is published automatically."}
        </p>
        {site && (
          <a href={site} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-forest hover:underline">
            Open the website <ExternalLink aria-hidden className="h-4 w-4" />
          </a>
        )}
      </div>

      {problem && (
        <p role="alert" className="rounded-xl border border-danger/40 bg-danger-pale p-4 text-danger">
          The desk cannot reach the website’s storage right now ({problem}). Please try again later or contact the website team.
        </p>
      )}

      <section aria-labelledby="waiting-title">
        <h2 id="waiting-title" className="text-[1.3rem] font-semibold text-forest-deep">
          {user.role === "president" ? "Waiting for your approval" : "Waiting for the President"}
          <span className="ml-2 rounded-full bg-gold-pale px-2.5 py-0.5 text-base text-gold-ink">{waiting.length}</span>
        </h2>
        {waiting.length ? (
          <ul className="card mt-4 divide-y divide-line overflow-hidden">
            {waiting.map((p) => (
              <Row key={p.number} p={p} />
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-muted">Nothing is waiting.</p>
        )}
      </section>

      <section aria-labelledby="change-title">
          <h2 id="change-title" className="text-[1.3rem] font-semibold text-forest-deep">
            What would you like to change?
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {DOCS.map((d) => {
              const pending = waiting.some((p) => p.meta.doc === d.id);
              return (
                <li key={d.id}>
                  <Link href={`/edit/${d.id}`} className="card group flex h-full flex-col p-5 hover:border-forest/40 hover:bg-paper">
                    <span className="font-serif text-[1.45rem] font-semibold leading-tight text-forest-deep">{d.title}</span>
                    <span className="mt-1 text-[0.95rem] text-muted">{d.blurb}</span>
                    {pending && <span className="mt-2 text-sm font-semibold text-gold-ink">A change to this is already waiting for approval.</span>}
                    <span aria-hidden className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-forest">
                      Change <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

      <section aria-labelledby="history-title">
        <h2 id="history-title" className="text-[1.3rem] font-semibold text-forest-deep">
          Recent decisions
        </h2>
        {done.length ? (
          <ul className="card mt-4 divide-y divide-line overflow-hidden">
            {done.map((p) => (
              <Row key={p.number} p={p} />
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-muted">No decisions yet.</p>
        )}
      </section>
    </div>
  );
}
