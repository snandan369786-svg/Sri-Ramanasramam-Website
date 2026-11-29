import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { normaliseDoc } from "@/lib/docs";
import { diffFields } from "@/lib/diff";
import { getProposal, previewUrl, readFile } from "@/lib/github";
import { ChangeList } from "@/components/ChangeList";
import { StatusBadge, when } from "@/components/StatusBadge";
import { Decide, Withdraw } from "@/components/Decide";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ n: string }>; searchParams: Promise<{ sent?: string; approved?: string }> };

export default async function ProposalPage({ params, searchParams }: Props) {
  const user = await requireUser();
  const n = Number((await params).n);
  const got = n ? await getProposal(n) : null;
  if (!got || !got.p.doc) notFound();
  const { p } = got;
  const doc = p.doc!;
  const flags = await searchParams;

  const before = normaliseDoc(doc, (await readFile(doc.path, p.baseSha)).data);
  const after = normaliseDoc(doc, (await readFile(doc.path, p.headSha)).data);
  const changes = diffFields(doc.fields, before, after);
  // Has the website changed in this section since the proposal was made?
  const now = p.status === "waiting" ? normaliseDoc(doc, (await readFile(doc.path)).data) : null;
  const stale = now && JSON.stringify(now) !== JSON.stringify(before);
  const preview = p.status === "waiting" ? await previewUrl(p.headSha) : null;
  const site = process.env.SITE_URL?.replace(/\/$/, "");

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-forest hover:underline">
        <ArrowLeft aria-hidden className="h-4 w-4" /> Back to the desk
      </Link>

      {flags.sent && p.status === "waiting" && (
        <p role="status" className="rounded-xl border border-forest/30 bg-mist p-4 font-semibold text-forest-deep">
          Sent. The President will review it; you’ll see the decision here and on the desk.
        </p>
      )}
      {flags.approved && p.status === "published" && (
        <p role="status" className="rounded-xl border border-forest/30 bg-mist p-4 font-semibold text-forest-deep">
          {p.meta.by === "president" ? "Published." : "Approved."} The website is updating now; the change will be live in about two minutes.
        </p>
      )}

      <div className="space-y-2">
        <StatusBadge status={p.status} />
        <h1 className="font-serif text-[2.2rem] font-semibold leading-tight text-forest-deep">{doc.title}</h1>
        <p className="text-[1.1rem]">“{p.meta.note}”</p>
        <p className="text-muted">
          {p.meta.by === "president" ? "Made" : "Proposed"} by {p.meta.byName} on {when(p.createdAt)}
          {p.meta.revises ? (
            <>
              {" "}· revises{" "}
              <Link href={`/proposals/${p.meta.revises}`} className="underline">
                an earlier proposal
              </Link>
            </>
          ) : null}
        </p>
        {p.decision && p.status !== "waiting" && (
          <p className="text-muted">
            {p.status === "published" ? (p.meta.by === "president" ? "Published" : "Approved") : p.status === "withdrawn" ? "Withdrawn" : "Sent back"} by {p.decision.by} on {when(p.decision.at)}
          </p>
        )}
      </div>

      {p.status === "sent-back" && p.decision?.comment && (
        <div className="rounded-xl border border-gold/50 bg-gold-pale p-4">
          <p className="font-semibold text-gold-ink">The President’s note</p>
          <p className="mt-1 whitespace-pre-wrap">{p.decision.comment}</p>
          {user.role === "staff" && (
            <Link href={`/edit/${doc.id}?from=${p.number}`} className="btn btn-primary mt-3">
              Revise and send again
            </Link>
          )}
        </div>
      )}

      {stale && (
        <p className="rounded-xl border border-gold/50 bg-gold-pale p-4 text-gold-ink">
          This section of the website has changed since this was proposed. The comparison below is against the website as it was then.
        </p>
      )}

      <section aria-labelledby="changes-title" className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="changes-title" className="text-[1.25rem] font-semibold text-forest-deep">
            What changes ({changes.length})
          </h2>
          {p.status === "waiting" &&
            (preview ? (
              <a href={preview.replace(/\/$/, "") + doc.page} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Preview the website with this change <ExternalLink aria-hidden className="h-4 w-4" />
              </a>
            ) : (
              <span className="help">The preview of the website is being prepared; reload in a minute or two.</span>
            ))}
          {p.status === "published" && site && (
            <a href={site + doc.page} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              See it on the website <ExternalLink aria-hidden className="h-4 w-4" />
            </a>
          )}
        </div>
        <div className="mt-4">{changes.length ? <ChangeList changes={changes} /> : <p className="text-muted">No differences.</p>}</div>
      </section>

      {p.status === "waiting" && user.role === "president" && <Decide n={p.number} />}
      {p.status === "waiting" && user.role === "staff" && p.meta.by === "staff" && <Withdraw n={p.number} />}
    </div>
  );
}
