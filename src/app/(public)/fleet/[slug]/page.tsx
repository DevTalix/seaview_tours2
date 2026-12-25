import Link from "next/link";
import { notFound } from "next/navigation";
import { readDB } from "@/lib/db";
import { CurrencyPrice } from "@/components/ui/CurrencyPrice";

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDB();
  const car = db.cars.find((c) => c.slug === slug);

  if (!car) notFound();

  return (
    <section className="section-padding bg-soft-mist">
      <div className="site-container">
        <Link href="/fleet" className="text-sm font-semibold text-brand-cyan hover:underline">
          ← Back to Car Hire
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-border-slate bg-white">
            <div className="aspect-[16/10]">
              <img src={car.image} alt={`${car.name} for hire — Sea View Tours`} className="h-full w-full object-cover" />
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
              {car.type}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-deep-slate md:text-4xl">
              {car.name}
            </h1>

            <div className="mt-4 flex flex-wrap gap-2 text-sm font-medium text-slate-600">
              <span className="rounded bg-white px-3 py-1.5 border border-border-slate">
                {car.seats} seats
              </span>
              <span className="rounded bg-white px-3 py-1.5 border border-border-slate">
                {car.transmission}
              </span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              {car.description}
            </p>

            <div className="mt-6 rounded-xl border border-border-slate bg-white p-5">
              <p className="text-xs text-slate-500">Daily rate</p>
              <CurrencyPrice
                amountUsd={car.priceUsd}
                className="text-3xl font-bold text-deep-slate"
              />
              <Link
                href={`/book?type=car&name=${encodeURIComponent(car.name)}&price=${car.priceUsd}`}
                className="btn-primary-orange mt-4 w-full text-sm"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}