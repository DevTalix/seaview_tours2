import Link from "next/link";

export const metadata = {
  title: "Travel Document Processing",
  description:
    "Travel document processing support in Kampala with Sea View Tours & Travel.",
};

export default function TravelDocumentsPage() {
  return (
    <>
      <section className="bg-deep-slate py-16 text-white">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
            Service
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-5xl">
            Travel Document Processing
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Sea View Tours & Travel assists clients with travel document
            processing and preparation so your trip is smooth from start to
            finish.
          </p>
        </div>
      </section>

      <section className="section-padding bg-soft-mist">
        <div className="site-container grid gap-8 lg:grid-cols-2">
          <div className="card-surface overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero/slide-4.jpg" alt="Travel document processing" className="h-full w-full object-cover" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-deep-slate">Smooth Travel Preparation</h2>
            <p className="mt-3 text-slate-600">
              We help you prepare and process the documents you need for your journey — so you can focus on the trip.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>• Document review and guidance</li>
              <li>• Application preparation support</li>
              <li>• Travel readiness checklists</li>
              <li>• Friendly, timely communication</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/request-quote" className="btn-primary-orange">Request a Quote</Link>
              <Link href="/contact" className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-slate px-5 text-sm font-semibold text-deep-slate hover:border-brand-cyan">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}