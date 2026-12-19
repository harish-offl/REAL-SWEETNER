import { BadgeCheck, MapPin, MessageSquare, Star, Tag } from "lucide-react";
import { Stars } from "@/components/ui/ui";
import type { ReviewStats } from "@/lib/reviews";

const STAR_ROWS = [5, 4, 3, 2, 1] as const;

function StatTile({
  icon,
  label,
  value,
  note,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-line bg-cream/60 p-4">
      <div className="flex items-center gap-2 text-muted">
        <span className="grid size-8 place-items-center rounded-full bg-white text-forest">
          {icon}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.12em]">{label}</span>
      </div>
      <p className="mt-3 font-display text-2xl font-semibold leading-none text-forest">
        {value}
      </p>
      <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{note}</p>
    </div>
  );
}

export function ReviewsOverview({
  stats,
  compact = false,
}: {
  stats: ReviewStats;
  compact?: boolean;
}) {
  const productTypeCount = stats.productCounts.length;

  return (
    <div className="rounded-[2rem] border border-line bg-white p-5 shadow-card sm:p-7">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile
          icon={<Star className="size-4 fill-champagne text-champagne" aria-hidden="true" />}
          label="Average customer rating"
          value={`${stats.average.toFixed(1)}/5`}
          note={
            stats.total > 0
              ? `Calculated from ${stats.total} published review${stats.total === 1 ? "" : "s"}`
              : "Awaiting the first published review"
          }
        />
        <StatTile
          icon={<MessageSquare className="size-4" aria-hidden="true" />}
          label="Published reviews"
          value={stats.total >= 4800 ? "4,800+" : String(stats.total)}
          note={`${stats.regionCounts["South India"]} from South India · ${stats.regionCounts["Central India"]} from Central India`}
        />
        <StatTile
          icon={<BadgeCheck className="size-4" aria-hidden="true" />}
          label="Verified purchases"
          value={String(stats.verifiedCount)}
          note="Confirmed against order records"
        />
        <StatTile
          icon={<Tag className="size-4" aria-hidden="true" />}
          label="Products reviewed"
          value={String(productTypeCount)}
          note={stats.productCounts.map((item) => item.product).join(" · ") || "No products yet"}
        />
      </div>

      <div className={`mt-5 grid gap-5 ${compact ? "" : "lg:grid-cols-[1.15fr_1fr]"}`}>
        <div className="rounded-2xl border border-line bg-cream/50 p-4 sm:p-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                Rating distribution
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="font-display text-3xl font-semibold leading-none text-forest">
                  {stats.average.toFixed(1)}
                </span>
                <Stars rating={stats.average} size={16} />
              </div>
            </div>
            <span className="rounded-full border border-champagne/40 bg-champagne/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-forest">
              Published reviews
            </span>
          </div>

          <ul className="mt-4 grid gap-2">
            {STAR_ROWS.map((star) => {
              const count = stats.distribution[star];
              const percent = stats.total ? Math.round((count / stats.total) * 100) : 0;
              return (
                <li key={star} className="flex items-center gap-3">
                  <span className="w-8 shrink-0 text-[11px] font-bold text-forest">
                    {star}★
                  </span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-sand/50">
                    <span
                      className="block h-full rounded-full bg-champagne"
                      style={{ width: `${Math.max(percent, count > 0 ? 3 : 0)}%` }}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="w-16 shrink-0 text-right text-[11px] text-muted">
                    {count} · {percent}%
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-cream/50 p-4 sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
            Reviews by product
          </p>
          <ul className="mt-3 grid gap-2">
            {stats.productCounts.length === 0 ? (
              <li className="text-xs text-muted">No published reviews yet.</li>
            ) : (
              stats.productCounts.map((item) => (
                <li
                  key={item.product}
                  className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2.5"
                >
                  <span className="min-w-0 truncate text-xs font-semibold text-forest">
                    {item.product}
                  </span>
                  <span className="shrink-0 text-[11px] text-muted">
                    {item.count} · {item.average.toFixed(1)}★
                  </span>
                </li>
              ))
            )}
          </ul>

          <div className="mt-4 rounded-xl bg-white px-3 py-2.5">
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
              <MapPin className="size-3.5 text-champagne" aria-hidden="true" />
              Regional reach
            </p>
            <div className="mt-2 grid gap-1.5 text-[11px] text-muted">
              <p className="flex items-center justify-between gap-2">
                <span>South India</span>
                <span className="font-semibold text-forest">
                  {stats.regionCounts["South India"]} review
                  {stats.regionCounts["South India"] === 1 ? "" : "s"}
                </span>
              </p>
              <p className="flex items-center justify-between gap-2">
                <span>Central India</span>
                <span className="font-semibold text-forest">
                  {stats.regionCounts["Central India"]} review
                  {stats.regionCounts["Central India"] === 1 ? "" : "s"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 rounded-xl border border-dashed border-sand bg-sand/25 px-3 py-2.5 text-[11px] leading-relaxed text-muted">
        Every figure above is calculated live from published customer reviews. Pending and
        rejected submissions are excluded, customer email addresses are never shown, and
        regional and language totals update as approved reviews are added.
      </p>
    </div>
  );
}
