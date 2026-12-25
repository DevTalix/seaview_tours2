import Link from "next/link";

export const metadata = {
  title: "Airport Transfers",
  description:
    "Reliable 24/7 airport pick-ups and drop-offs with Sea View Tours & Travel.",
};

export default function AirportTransfersPage() {
  return (
    <>
      <section className="bg-deep-slate py-16 text-white">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
            Service
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-5xl">
            Airport Transfers
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Reliable 24/7 airport pick-ups and drop-offs with private
            air-conditioned vehicles and professional drivers.
          </p>
        </div>
      </section>

      <section className="section-padding bg-soft-mist">
        <div className="site-container grid gap-8 lg:grid-cols-2">
          <div className="card-surface overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero/slide-5.jpg"
              alt="Airport transfer vehicle"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-deep-slate">
              Comfortable, On-Time Airport Transfers
            </h2>
            <p className="mt-3 text-slate-600">
              We track your flight, meet you at arrivals, and drive you to your
              destination in a clean, air-conditioned vehicle.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>• Meet & greet at arrivals</li>
              <li>• Flight tracking for delays</li>
              <li>• Private air-conditioned vehicles</li>
              <li>• Fixed transparent pricing</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/book?type=car&name=Airport%20Transfer" className="btn-primary-orange">
                Book Transfer
              </Link>
              <Link
                href="/request-quote"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-slate px-5 text-sm font-semibold text-deep-slate hover:border-brand-cyan"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}