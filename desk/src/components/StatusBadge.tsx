import { CheckCircle2, Clock, CornerUpLeft, XCircle } from "lucide-react";
import type { Status } from "@/lib/github";

const S: Record<Status, { label: string; cls: string; Icon: typeof Clock }> = {
  waiting: { label: "Waiting for the President", cls: "bg-gold-pale text-gold-ink", Icon: Clock },
  published: { label: "Approved and published", cls: "bg-mist text-forest-deep", Icon: CheckCircle2 },
  "sent-back": { label: "Sent back", cls: "bg-danger-pale text-danger", Icon: CornerUpLeft },
  withdrawn: { label: "Withdrawn", cls: "bg-paper text-muted ring-1 ring-line", Icon: XCircle },
};

export function StatusBadge({ status }: { status: Status }) {
  const { label, cls, Icon } = S[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.85rem] font-semibold ${cls}`}>
      <Icon aria-hidden className="h-4 w-4" /> {label}
    </span>
  );
}

export const when = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
