import { TourCard } from "@/components/ui/TourCard";
import { readDB } from "@/lib/db";
import Link from "next/link";

export const metadata = {
  title: "Tours & Safaris in Uganda",
  description:
    "Uganda safari packages — Bwindi gorilla trekking, Murchison Falls, Queen Elizabeth. Transparent USD/UGX pricing.",
};

export default async function ToursPage() {
  const db = await readDB();

  return (
    <>
      <section className="bg-deep-slate py-16 text-white">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
            Tours & Travel
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-5xl">
            Uganda Safari Packages
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Handpicked itineraries with clear details. Prices switch instantly
            between USD and UGX.
          </p>
        </div>
      </section>

      <section className="section-padding bg-soft-mist">
        <div className="site-container">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600">
              Showing {db.tours.length} packages
            </p>
            <Link href="/request-quote" className="text-sm font-semibold text-brand-cyan hover:underline">
              Need a custom itinerary? Request a Quote →
            </Link>
          </div>

          {db.tours.length === 0 ? (
            <div className="card-surface mt-8 p-8 text-center">
              <p className="text-slate-600">
                No tour packages have been added yet. Check back soon or request a
                custom quote.
              </p>
              <Link href="/request-quote" className="btn-primary-orange mt-4 inline-flex">
                Request a Quote
              </Link>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {db.tours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}