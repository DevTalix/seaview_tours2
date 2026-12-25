import Link from "next/link";
import { BRAND } from "@/config/brand";
import { Phone, MapPin, Mail, Clock } from "lucide-react";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Sea View Tours & Travel — 0701 157 839 / 0777 726 356. Zainabu Aziiza Building, Entebbe Road, Kampala.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-deep-slate py-16 text-white">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
            Contact Us
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-5xl">
            Let's Plan Your Trip
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Call, WhatsApp, or visit our office at {BRAND.address.building},{" "}
            {BRAND.address.street}. We're here to help you every step of the way.
          </p>
        </div>
      </section>

      <section className="section-padding bg-soft-mist">
        <div className="site-container grid gap-6 lg:grid-cols-2">
          <div className="card-surface p-6">
            <h2 className="text-lg font-bold text-deep-slate">Get in Touch</h2>
            <ul className="mt-5 space-y-4 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-brand-cyan" />
                <span>{BRAND.address.building}, {BRAND.address.street}, {BRAND.address.city}</span>
              </li>
              {BRAND.phones.map((phone) => (
                <li key={phone.intl} className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-brand-cyan" />
                  <a href={`tel:${phone.intl}`} className="hover:text-brand-cyan">{phone.label}</a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-brand-cyan" />
                <a href="mailto:info@seaviewtoursug.com" className="hover:text-brand-cyan">info@seaviewtoursug.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-brand-cyan" />
                <span>Mon – Sat: 8:00 AM – 7:00 PM</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${BRAND.phones[0].intl.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-outline"
              >
                WhatsApp Us
              </a>
              <a href={`tel:${BRAND.phones[0].intl}`} className="btn-primary-orange">
                Call Now
              </a>
            </div>
          </div>

          <div className="card-surface overflow-hidden">
            <iframe
              title="Sea View Tours & Travel Location"
              src="https://www.google.com/maps?q=Zainabu+Aziiza+Building,+Entebbe+Road,+Kampala,+Uganda&output=embed"
              loading="lazy"
              className="h-80 w-full"
            />
          </div>
        </div>

        <div className="site-container mt-10">
          <div className="card-surface flex flex-col items-center justify-between gap-4 p-6 text-center md:flex-row md:text-left">
            <div>
              <h2 className="text-xl font-bold text-deep-slate">
                Need a custom trip or group quote?
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Tell us what you need and we will prepare a tailored quotation.
              </p>
            </div>
            <Link href="/request-quote" className="btn-primary-orange">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}