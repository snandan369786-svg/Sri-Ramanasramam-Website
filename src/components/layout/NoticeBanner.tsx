import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import notice from "@/content/editable/notice.json";

/** A short notice shown on every page, switched on by staff in the site editor */
export function NoticeBanner() {
  if (!notice.show || !notice.text.trim()) return null;
  const important = notice.tone === "important";
  const external = /^https?:/.test(notice.linkHref);
  return (
    <aside aria-label="Notice from the Ashram" className={important ? "bg-gold-pale text-ink" : "bg-mist text-forest-deep"}>
      <div className="notice-clear container-page flex flex-wrap items-center justify-center gap-x-4 gap-y-1 py-3 text-center text-[1rem]">
        <p className="inline-flex items-start gap-2">
          <Info aria-hidden className={`mt-0.5 h-5 w-5 shrink-0 ${important ? "text-gold-ink" : "text-forest"}`} />
          <span>{notice.text}</span>
        </p>
        {notice.linkHref && notice.linkLabel && (
          <Link
            href={notice.linkHref}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex min-h-10 items-center gap-1 font-semibold text-forest-deep underline underline-offset-4 hover:no-underline"
          >
            {notice.linkLabel} <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        )}
      </div>
    </aside>
  );
}
