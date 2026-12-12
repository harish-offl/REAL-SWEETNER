import Link from "next/link";

type LogoMarkProps = {
  className?: string;
};

export function LogoMark({ className }: LogoMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[30%] bg-gradient-to-br from-forest-light via-forest to-forest-dark ring-1 ring-inset ring-lime/25 ${className ?? ""}`}
    >
      <svg viewBox="0 0 32 32" className="size-[60%]" fill="none">
        <path
          d="M25.2 6.8C15.6 6.8 9 11.4 8.2 23.8c9.6 0 16.2-4.6 17-17Z"
          fill="#F4F9EF"
        />
        <path
          d="M10.4 24.6C13 18.8 17 15.2 22 12.6"
          stroke="#B7E84F"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="#top"
      aria-label="Real Sweetner — back to top"
      className={`group inline-flex items-center gap-3 rounded-2xl ${className ?? ""}`}
    >
      <LogoMark className="size-10 drop-shadow-sm transition-transform duration-300 group-hover:scale-[1.04] sm:size-11" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[15px] font-semibold tracking-[-0.01em] text-forest sm:text-[19px]">
          Real Sweetner
        </span>
        <span className="mt-1.5 whitespace-nowrap text-[7.5px] font-bold uppercase tracking-[0.22em] text-muted sm:text-[9px] sm:tracking-[0.32em]">
          Natural Sweetener
        </span>
      </span>
    </Link>
  );
}
