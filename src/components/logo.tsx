import Image from "next/image";
import Link from "next/link";

const LOGO_WIDTH = 1144;
const LOGO_HEIGHT = 665;

export function Logo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Real Sweetener — home"
      className="group inline-flex shrink-0 items-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
    >
      <Image
        src="/images/real-sweetener-logo.png"
        alt="Real Sweetener"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        priority={priority}
        sizes="(min-width: 640px) 100px, 84px"
        className={`${className ?? "h-12"} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]`}
      />
    </Link>
  );
}

export function LogoTile({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Real Sweetener — home"
      className={`group inline-flex shrink-0 overflow-hidden rounded-2xl shadow-lift outline-none ring-1 ring-champagne/30 transition-transform duration-300 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-forest ${
        className ?? "size-28"
      }`}
    >
      <Image
        src="/images/real-sweetener-logo-tile.png"
        alt="Real Sweetener"
        width={1024}
        height={1024}
        sizes="128px"
        className="size-full object-cover"
      />
    </Link>
  );
}
