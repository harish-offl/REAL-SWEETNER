import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs font-display text-lg font-semibold leading-snug text-forest sm:text-xl">
              Real Sweetner — Sweetness, Naturally.
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
              Zero-sugar sweeteners crafted with care.
            </p>
          </div>

          <div className="md:text-right">
            <p className="text-[9px] font-bold uppercase tracking-[0.26em] text-muted">
              Website status
            </p>
            <p className="mt-2.5 flex items-center gap-2.5 text-sm font-semibold text-forest md:justify-end">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-forest opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-forest" />
              </span>
              Official Website Coming Soon
            </p>
            <a
              href="#top"
              className="mt-5 flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted transition hover:text-forest md:ml-auto"
            >
              Back to top
              <ArrowUp aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © 2026 Real Sweetner. All Rights Reserved.
          </p>
          <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-muted/80">
            Monk Fruit Drops · Zero Sugar
            <span className="hidden sm:inline"> · Natural Sweetness</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
