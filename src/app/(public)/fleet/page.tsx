import { VehicleCard } from "@/components/ui/VehicleCard";
import { readDB } from "@/lib/db";

export const metadata = {
  title: "Car Hire in Kampala & Entebbe",
  description:
    "Self-drive and with-driver car hire — executive vans, 4x4 SUVs, safari vans. Transparent USD/UGX pricing.",
};

export default async function FleetPage() {
  const db = await readDB();

  return (
    <>
      <section className="bg-deep-slate py-16 text-white">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
            Car Hire
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-5xl">
            Car Hire in Kampala & Entebbe
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Choose Self-Drive or With Driver. Prices update instantly between USD
            and UGX.
          </p>
        </div>
      </section>

      <section className="section-padding bg-soft-mist">
        <div className="site-container">
          {db.cars.length === 0 ? (
            <div className="card-surface p-8 text-center">
              <p className="text-slate-600">
                No vehicles have been added yet. Please check back soon or
                contact us for a custom quote.
              </p>
              <a href="/request-quote" className="btn-primary-orange mt-4 inline-flex">
                Request a Quote
              </a>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {db.cars.map((car) => (
                <VehicleCard key={car.id} vehicle={car} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}