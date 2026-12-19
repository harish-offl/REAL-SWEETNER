import { Container } from "@/components/ui/ui";

export default function ReviewsLoading() {
  return (
    <section
      className="section-space-sm"
      aria-busy="true"
      aria-label="Loading customer reviews"
    >
      <Container>
        <div className="h-40 animate-pulse rounded-[2rem] border border-line bg-sand/30" />
        <div className="mt-8 flex gap-4 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-64 w-80 shrink-0 animate-pulse rounded-3xl bg-sand/30"
            />
          ))}
        </div>
        <div className="mt-10 h-36 animate-pulse rounded-3xl bg-sand/30" />
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-64 animate-pulse rounded-3xl bg-sand/30"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
