import Image from "next/image";
import { MonkFruitCluster } from "@/components/monk-fruit";
import { ProductBottle } from "@/components/product-bottle";
import { Reveal } from "@/components/reveal";
import { StayConnectedButton } from "@/components/stay-connected";

export function LaunchAnnouncement() {
  return (
    <section
      id="launch"
      aria-labelledby="launch-heading"
      className="relative scroll-mt-24 bg-cream pb-24 pt-16 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal amount={0.15}>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-forest-dark shadow-[0_50px_120px_-60px_rgba(11,36,23,0.7)] sm:rounded-[2.5rem]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_88%_12%,rgba(183,232,79,0.28)_0%,transparent_55%)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.22)_1px,transparent_0)] [background-size:26px_26px] [mask-image:linear-gradient(to_right,black,transparent_62%)]"
            />
            <div
              aria-hidden="true"
              className="absolute -left-24 -top-24 size-80 rounded-full border border-white/5"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime/50 to-transparent"
            />

            <div className="absolute inset-y-0 right-0 hidden w-[48%] lg:block">
              <Image
                src="/images/botanical-stage.jpg"
                alt=""
                fill
                sizes="48vw"
                className="object-cover object-[50%_38%] opacity-80"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-forest-dark via-forest-dark/70 to-forest-dark/20"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-transparent to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 size-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
              />
              <div className="absolute inset-0 flex items-center justify-center pb-8 pr-4">
                <ProductBottle className="h-[74%] w-auto drop-shadow-[0_35px_45px_rgba(0,0,0,0.5)]" />
              </div>
              <MonkFruitCluster className="absolute bottom-8 left-4 w-[34%] max-w-[175px] drop-shadow-[0_18px_24px_rgba(0,0,0,0.4)]" />
            </div>

            <div className="relative z-10 grid gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-2 lg:px-14 lg:py-20 xl:px-16">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.24em] text-lime backdrop-blur">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-70" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-lime" />
                  </span>
                  Official website launching soon
                </span>

                <h2
                  id="launch-heading"
                  className="mt-6 font-display text-[clamp(2rem,7vw,4.1rem)] font-semibold leading-[1.01] tracking-[-0.03em] text-white"
                >
                  Something
                  <span className="block text-lime">Naturally Sweet</span>
                  <span className="block">Is Coming.</span>
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                  We are preparing our official digital home. Stay tuned to
                  discover the world of Real Sweetner.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <StayConnectedButton
                    variant="inverse"
                    className="w-full sm:w-auto"
                  />
                  <a
                    href="#product"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white/85 transition duration-300 hover:border-lime/40 hover:text-lime sm:w-auto"
                  >
                    Discover the product
                  </a>
                </div>

                <div className="mt-10 flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="relative h-px w-20 overflow-hidden bg-white/15"
                  >
                    <span className="absolute inset-y-0 left-0 w-12 animate-shimmer bg-gradient-to-r from-transparent via-lime to-transparent" />
                  </div>
                  <p className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.22em] text-white/50">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-lime"
                    />
                    Final touches underway
                  </p>
                </div>
              </div>

              <div aria-hidden="true" className="hidden lg:block" />
            </div>

            <div className="relative mx-6 mb-6 h-64 overflow-hidden rounded-2xl sm:mx-10 sm:mb-10 sm:h-72 lg:hidden">
              <Image
                src="/images/botanical-stage.jpg"
                alt=""
                fill
                sizes="(min-width: 640px) 80vw, 90vw"
                className="object-cover object-[50%_38%] opacity-80"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/30 to-transparent"
              />
              <div className="absolute inset-0 flex items-center justify-center pb-4">
                <ProductBottle className="h-[88%] w-auto drop-shadow-[0_22px_30px_rgba(0,0,0,0.45)]" />
              </div>
              <MonkFruitCluster className="absolute -left-2 bottom-2 w-[30%] max-w-[130px] drop-shadow-[0_12px_18px_rgba(0,0,0,0.4)]" />
              <p className="absolute bottom-4 right-4 text-[9px] font-bold uppercase tracking-[0.22em] text-white/75">
                Monk Fruit Drops · Zero Sugar
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
