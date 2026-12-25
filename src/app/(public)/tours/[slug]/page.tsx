import Link from "next/link";
import { notFound } from "next/navigation";
import { readDB } from "@/lib/db";
import { CurrencyPrice } from "@/components/ui/CurrencyPrice";

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDB();
  const tour = db.tours.find((t) => t.slug === slug);

  if (!tour) notFound();

  const itineraryLines = tour.itinerary
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section className="section-padding bg-soft-mist">
      <div className="site-container">
        <Link href="/tours" className="text-sm font-semibold text-brand-cyan hover:underline">
          ← Back to Tours & Travel
        </Link>

        <div className="mt-6 overflow-hidden rounded-xl border border-border-slate bg-white">
          <div className="aspect-[16/9] w-full">
            <img src={tour.image} alt={`${tour.area} safari — Sea View Tours`} className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
              {tour.area}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-deep-slate md:text-4xl">
              {tour.area} Safari
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {tour.days} {tour.days === 1 ? "Day" : "Days"}
            </p>

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              {tour.description}
            </p>

            <div className="mt-8">
              <h2 className="text-xl font-bold text-deep-slate">Itinerary</h2>
              <div className="mt-4 space-y-3">
                {itineraryLines.length === 0 ? (
                  <p className="text-sm text-slate-500">Itinerary details coming soon.</p>
                ) : (
                  itineraryLines.map((line, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-border-slate bg-white p-4 text-sm text-slate-700"
                    >
                      {line}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-xl border border-border-slate bg-white p-5">
            <p className="text-xs text-slate-500">Package price</p>
            <CurrencyPrice
              amountUsd={tour.priceUsd}
              className="text-3xl font-bold text-deep-slate"
            />
            <Link
              href={`/book?type=tour&name=${encodeURIComponent(tour.area)}&price=${tour.priceUsd}`}
              className="btn-primary-orange mt-4 w-full text-sm"
            >
              Book Now
            </Link>
            <Link
              href="/request-quote"
              className="mt-2 inline-flex w-full items-center justify-center rounded-lg border border-border-slate px-4 py-2 text-sm font-semibold text-deep-slate hover:border-brand-cyan"
            >
              Request a Quote
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}