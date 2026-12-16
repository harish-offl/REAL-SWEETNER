"use client";

import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/ui";
import { Reveal } from "@/components/reveal";

const creditLinks = [
  { label: "Personal Portfolio", href: "https://connectwithannamalai.vercel.app/" },
  { label: "Arrise Digital", href: "https://arrisedigital.vercel.app/" },
  { label: "Instagram", href: "https://www.instagram.com/arrisedigital.in/" },
] as const;

export function DeveloperCredit() {
  return (
    <section
      aria-label="Website development credit"
      className="pt-10 pb-12 border-t border-champagne/20"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          <Reveal className="flex flex-col gap-2.5 text-center lg:text-left lg:max-w-[52%]">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-champagne sm:text-center lg:text-left">
              Website Crafted By
            </p>
            <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ivory sm:text-center lg:text-left">
              M.RM. Annamalai
            </h3>
            <p className="text-xs font-medium tracking-geometric text-sage/90 leading-snug sm:text-center lg:text-left">
              Full-Stack Web Developer · UI/UX Designer · Digital Creator
            </p>
            <p className="mt-2.5 text-[12px] leading-snug text-sage/70 sm:text-center lg:text-left">
              Building modern digital experiences with creativity, precision and technology.
            </p>
          </Reveal>

          <div className="flex flex-col gap-2 w-full lg:w-auto">
            <Reveal delay={0.05} className="flex flex-col gap-2 text-center lg:text-left lg:max-w-[40%]">
              {creditLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 lg:justify-start text-xs font-medium tracking-[0.1em] text-champagne transition hover:text-ivory"
                >
                  {label}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              ))}
            </Reveal>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between border-t border-champagne/20 pt-6 text-center lg:text-left">
          <p className="text-[10px] text-sage/60 leading-relaxed">
            © 2026 Real Sweetner. All Rights Reserved.
          </p>
          <p className="text-[10px] text-sage/60 leading-relaxed">
            Designed &amp; Developed by{" "}
            <a
              href="https://connectwithannamalai.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-semibold tracking-geometric text-ivory transition hover:text-champagne"
            >
              M.RM. Annamalai
            </a>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
