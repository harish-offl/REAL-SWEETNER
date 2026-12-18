import { Container } from "@/components/ui/ui";

export default function ShopLoading() {
  return (
    <section className="section-space-sm" aria-busy="true" aria-label="Loading products">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-10">
          <div className="hidden h-80 animate-pulse rounded-3xl bg-sand/40 lg:block" />
          <div>
            <div className="h-11 w-full animate-pulse rounded-full bg-sand/40" />
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-80 animate-pulse rounded-3xl bg-sand/40"
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
