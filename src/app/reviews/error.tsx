"use client";

import { useEffect } from "react";
import { Button, Container } from "@/components/ui/ui";

export default function ReviewsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[reviews] Failed to load customer reviews.", error);
  }, [error]);

  return (
    <section className="section-space-sm">
      <Container>
        <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-sand bg-white p-6 text-center sm:p-12">
          <p className="font-display text-2xl font-semibold text-forest">
            We couldn&apos;t load the reviews
          </p>
          <p className="mt-2 text-sm leading-6 text-muted">
            Something went wrong while loading customer reviews. Please try again.
          </p>
          <Button onClick={reset} size="md" className="mt-6">
            Try again
          </Button>
        </div>
      </Container>
    </section>
  );
}
