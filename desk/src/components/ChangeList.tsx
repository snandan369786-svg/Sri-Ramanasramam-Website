import type { Change } from "@/lib/diff";

const TAG = {
  changed: { label: "Changed", cls: "bg-gold-pale text-gold-ink" },
  added: { label: "Added", cls: "bg-mist text-forest-deep" },
  removed: { label: "Removed", cls: "bg-danger-pale text-danger" },
};

/** Before and after, side by side, in plain words */
export function ChangeList({ changes }: { changes: Change[] }) {
  return (
    <ol className="space-y-3">
      {changes.map((c, i) => (
        <li key={i} className="rounded-xl border border-line">
          <p className="flex flex-wrap items-center gap-2 border-b border-line bg-paper px-4 py-2 text-[0.95rem] font-semibold text-forest-deep">
            <span className={`rounded-full px-2 py-0.5 text-xs uppercase tracking-wider ${TAG[c.kind].cls}`}>{TAG[c.kind].label}</span>
            {c.where}
          </p>
          <div className={`grid gap-px bg-line ${c.kind === "changed" ? "sm:grid-cols-2" : ""}`}>
            {c.kind !== "added" && (
              <div className="bg-white px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Now on the website</p>
                <p className="mt-1 whitespace-pre-wrap text-[0.98rem] text-ink line-through decoration-danger/50">{c.before || "(empty)"}</p>
              </div>
            )}
            {c.kind !== "removed" && (
              <div className="bg-white px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-forest">Proposed</p>
                <p className="mt-1 whitespace-pre-wrap text-[0.98rem] font-medium text-forest-deep">{c.after || "(empty)"}</p>
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
