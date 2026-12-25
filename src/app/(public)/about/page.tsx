import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/config/brand";
import { ShieldCheck, Heart, Compass } from "lucide-react";

export const metadata = {
  title: "About Us & Policies",
  description:
    "Sea View Tours & Travel — Zainabu Aziiza Building, Entebbe Road, Kampala. ...we care...",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-deep-slate py-16 text-white">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
            About Us
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-5xl">{BRAND.name}</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            {BRAND.tagline} A trusted Uganda tours, car hire, and travel document
            processing company based at {BRAND.address.building},{" "}
            {BRAND.address.street}.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="site-container grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
              Our Story
            </p>
            <h2 className="mt-2 text-3xl font-bold text-deep-slate">
              Built on reliability and genuine care
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Sea View Tours & Travel was founded to offer reliable, transparent
              travel services in Uganda — from car hire and airport transfers to
              safari packages and travel document processing. Our name reflects
              our promise: every journey with us feels like a view worth
              remembering.
            </p>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Whether you are a local traveler, an international visitor, or a
              corporate group, we bring the same commitment to safety, comfort,
              and honest pricing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/fleet" className="btn-primary-orange">Explore Fleet</Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-slate px-5 text-sm font-semibold text-deep-slate hover:border-brand-cyan"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-border-slate">
            <Image
              src="/hero/slide-1.jpg"
              alt="Uganda safari landscape — Sea View Tours"
              width={1200}
              height={900}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-padding bg-soft-mist">
        <div className="site-container grid gap-6 sm:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Licensed & Trusted", desc: "UTB & AUTO licensed tourism operator with a verified physical office on Entebbe Road." },
            { icon: Heart, title: "...we care...", desc: "Genuine hospitality and transparent pricing — no hidden fees, clear policies." },
            { icon: Compass, title: "Local Expertise", desc: "Experienced driver-guides who know Uganda's parks, roads, and hidden gems." },
          ].map((item) => (
            <div key={item.title} className="card-surface p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-cyan/10 text-brand-cyan">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-lg font-bold text-deep-slate">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="site-container grid gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-border-slate">
            <Image
              src="/hero/slide-3.jpg"
              alt="Fleet vehicles — Sea View Tours"
              width={1200}
              height={800}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-deep-slate">Policies & Trust</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>• <strong>Licensing:</strong> UTB & AUTO licensed operator.</li>
              <li>• <strong>Cancellations:</strong> Clear cancellation terms provided before booking confirmation.</li>
              <li>• <strong>Insurance:</strong> Vehicles carry required insurance; self-drive terms explained upfront.</li>
              <li>• <strong>Office:</strong> {BRAND.address.building}, {BRAND.address.street}, {BRAND.address.city}.</li>
              <li>• <strong>Contact:</strong> {BRAND.phones[0].label} / {BRAND.phones[1].label}.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}