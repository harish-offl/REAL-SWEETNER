import Link from "next/link";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[30%] bg-gradient-to-br from-forest-light via-forest to-forest-dark ring-1 ring-inset ring-champagne/30 ${className ?? ""}`}
    >
      <svg viewBox="0 0 32 32" className="size-[60%]" fill="none">
        <path
          d="M25.2 6.8C15.6 6.8 9 11.4 8.2 23.8c9.6 0 16.2-4.6 17-17Z"
          fill="#F8F6EF"
        />
        <path
          d="M10.4 24.6C13 18.8 17 15.2 22 12.6"
          stroke="#A8C94A"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <Link
      href="/"
      aria-label="Real Sweetner — home"
      className={`group inline-flex items-center gap-2.5 rounded-2xl sm:gap-3 ${className ?? ""}`}
    >
      <LogoMark className="size-9 drop-shadow-sm transition-transform duration-300 group-hover:scale-[1.04] sm:size-10" />
      <span className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display text-[15px] font-semibold tracking-[-0.01em] sm:text-[18px] ${
            tone === "light" ? "text-ivory" : "text-forest"
          }`}
        >
          Real Sweetner
        </span>
        <span
          className={`mt-1 whitespace-nowrap text-[7px] font-bold uppercase tracking-[0.24em] sm:text-[8px] sm:tracking-[0.3em] ${
            tone === "light" ? "text-ivory/60" : "text-muted"
          }`}
        >
          Natural Sweetener
        </span>
      </span>
    </Link>
  );
}
