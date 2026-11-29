import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { docById, normaliseDoc } from "@/lib/docs";
import { getProposal, listProposals, readFile } from "@/lib/github";
import { EditForm } from "@/components/EditForm";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ doc: string }>; searchParams: Promise<{ from?: string }> };

export default async function EditPage({ params, searchParams }: Props) {
  const user = await requireUser();
  const doc = docById((await params).doc);
  if (!doc) notFound();
  const from = Number((await searchParams).from) || undefined;

  const current = normaliseDoc(doc, (await readFile(doc.path)).data);
  let start = current;
  let comment: string | undefined;
  if (from) {
    // Revising a proposal the President sent back: start from that version
    const got = await getProposal(from);
    if (got && got.p.meta.doc === doc.id && got.p.status === "sent-back") {
      start = normaliseDoc(doc, (await readFile(doc.path, got.p.headSha)).data);
      comment = got.p.decision?.comment;
    }
  }
  const waiting = (await listProposals()).filter((p) => p.status === "waiting" && p.meta.doc === doc.id);
  const site = process.env.SITE_URL;

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-forest hover:underline">
        <ArrowLeft aria-hidden className="h-4 w-4" /> Back to the desk
      </Link>
      <div>
        <h1 className="font-serif text-[2.3rem] font-semibold leading-tight text-forest-deep">{doc.title}</h1>
        <p className="mt-1 text-muted">
          {doc.blurb}{" "}
          {site && (
            <a href={site.replace(/\/$/, "") + doc.page} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline">
              See it on the website
            </a>
          )}
        </p>
      </div>
      {comment && (
        <div className="rounded-xl border border-gold/50 bg-gold-pale p-4">
          <p className="font-semibold text-gold-ink">The President sent this back with a note:</p>
          <p className="mt-1 whitespace-pre-wrap">{comment}</p>
        </div>
      )}
      {waiting.length > 0 && (
        <p className="rounded-xl border border-gold/50 bg-gold-pale p-4 text-gold-ink">
          A change to this section is already waiting for approval (
          {waiting.map((w) => (
            <Link key={w.number} href={`/proposals/${w.number}`} className="font-semibold underline">
              “{w.meta.note}”
            </Link>
          ))}
          ). This form shows the website as it is now, without that change. If both are approved, the later one may need to be redone.
        </p>
      )}
      <EditForm docId={doc.id} current={current} start={start} revises={comment !== undefined ? from : undefined} president={user.role === "president"} />
    </div>
  );
}
