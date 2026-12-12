import { Logo } from "@/components/logo";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-cream/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-5 sm:h-[80px] sm:px-8 lg:px-10">
        <Logo />

        <div className="flex items-center gap-3">
          <span className="hidden text-[10px] font-bold uppercase tracking-[0.24em] text-muted md:inline">
            Natural sweetness
          </span>
          <span className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-forest/15 bg-lime-soft/70 px-3 py-2 text-[8.5px] font-bold uppercase tracking-[0.14em] text-forest sm:px-4 sm:text-[10px] sm:tracking-[0.2em]">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-forest opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-forest" />
            </span>
            <span className="sm:hidden">Coming soon</span>
            <span className="hidden sm:inline">Website launching soon</span>
          </span>
        </div>
      </div>
    </header>
  );
}
