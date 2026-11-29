import Image from "next/image";

/**
 * LOGO — the full portrait of Bhagavan Sri Ramana Maharshi in an oval frame.
 * The oval has the photograph's own proportions (1270 × 1600), so the whole
 * picture is always visible. Set the size with a height class, e.g. "h-14";
 * the width follows automatically.
 *
 * To change the logo, replace /public/media/portraits/ramana-logo.jpg and
 * update RATIO to the new photograph's width ÷ height.
 */
const RATIO = 1270 / 1600;

export function LogoMark({
  className = "",
  ring = "ring-2 ring-gold/70 ring-offset-2 ring-offset-white",
  sizes = "64px",
  priority = false,
}: {
  className?: string;
  ring?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-[50%] bg-forest ${ring} ${className}`}
      style={{ aspectRatio: `${RATIO}` }}
    >
      <Image src="/media/portraits/ramana-logo.jpg" alt="" fill sizes={sizes} priority={priority} className="object-cover" />
    </span>
  );
}
