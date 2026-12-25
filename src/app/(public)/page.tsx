import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { PartnersCarousel } from "@/components/sections/PartnersCarousel";
import { VehicleCard } from "@/components/ui/VehicleCard";
import { TourCard } from "@/components/ui/TourCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { readDB } from "@/lib/db";
import { BRAND } from "@/config/brand";
import { ShieldCheck, Star, Clock, MapPin } from "lucide-react";

export default async function HomePage() {
  const db = await readDB();
  const cars = db.cars.slice(0, 6);
  const tours = db.tours.slice(0, 6);
  const reviews = db.reviews.filter((r) => r.approved).slice(0, 3);

  return (
    <>
      <Hero />

      <section className="border-b border-border-slate bg-white">
        <div className="site-container grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, title: "UTB & AUTO Licensed", desc: "Verified tourism operator" },
            { icon: Star, title: `${db.stats.clientsServed}+ Clients Served`, desc: "Trusted by travelers" },
            { icon: Clock, title: "24/7 Airport Support", desc: "Pick-ups & drop-offs" },
            { icon: MapPin, title: "Entebbe Road Office", desc: BRAND.address.building },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-cyan/10 text-brand-cyan">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-deep-slate">{item.title}</p>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding bg-soft-mist">
        <div className="site-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">Our Fleet</p>
              <h2 className="mt-2 text-3xl font-bold text-deep-slate md:text-4xl">Featured Vehicles for Hire</h2>
              <p className="mt-3 max-w-2xl text-slate-600">
                Self-Drive or With Driver — transparent USD/UGX pricing.
              </p>
            </div>
            <Link href="/fleet" className="text-sm font-semibold text-brand-cyan hover:underline">
              View all vehicles →
            </Link>
          </div>

          {cars.length === 0 ? (
            <p className="mt-10 text-sm text-slate-500">Cars will appear here once added in the admin dashboard.</p>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cars.map((car) => (
                <VehicleCard key={car.id} vehicle={car} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="site-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">Tours & Travel</p>
              <h2 className="mt-2 text-3xl font-bold text-deep-slate md:text-4xl">Featured Safari Packages</h2>
              <p className="mt-3 max-w-2xl text-slate-600">
                View the full itinerary or book directly.
              </p>
            </div>
            <Link href="/tours" className="text-sm font-semibold text-brand-cyan hover:underline">
              View all tours →
            </Link>
          </div>

          {tours.length === 0 ? (
            <p className="mt-10 text-sm text-slate-500">Tour packages will appear here once added in the admin dashboard.</p>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Animated Counter Band */}
      <section className="bg-brand-cyan py-10 text-white">
        <div className="site-container flex flex-wrap items-center justify-center gap-10 text-center">
          <div>
            <AnimatedCounter
              value={db.stats.clientsServed}
              className="block text-4xl font-extrabold tabular-nums"
            />
            <p className="mt-1 text-sm text-white/90">Clients Served</p>
          </div>
          <div>
            <AnimatedCounter
              value={db.stats.yearsOfCare}
              className="block text-4xl font-extrabold tabular-nums"
            />
            <p className="mt-1 text-sm text-white/90">Years of Care</p>
          </div>
          <div>
            <AnimatedCounter
              value={db.stats.destinations}
              className="block text-4xl font-extrabold tabular-nums"
            />
            <p className="mt-1 text-sm text-white/90">Destinations</p>
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="section-padding bg-soft-mist">
          <div className="site-container">
            <h2 className="text-3xl font-bold text-deep-slate">What Our Clients Say</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r) => (
                <div key={r.id} className="card-surface p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-cyan/10 font-bold text-brand-cyan">
                      {r.name.slice(0, 1).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-deep-slate">{r.name}</p>
                      <p className="text-xs text-action-orange">{"★".repeat(r.rating)}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-deep-slate py-14">
        <div className="site-container flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold text-white md:text-3xl">Need a custom trip or group quote?</h2>
            <p className="mt-2 text-slate-300">Tell us what you need and we will prepare a tailored quotation.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/request-quote" className="btn-primary-orange">Request a Quote</Link>
            <Link href="/contact" className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/30 px-5 text-sm font-semibold text-white hover:bg-white/10">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <PartnersCarousel />
    </>
  );
}