import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { BRAND } from "@/config/brand";
import { SITE_CONFIG } from "@/config/site";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-deep-slate text-slate-300">
      <div className="site-container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div>
            <Logo variant="full" className="bg-white rounded-lg" />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {BRAND.tagline} Reliable car hire, Uganda safaris, airport
              transfers, bridal vehicles, and travel document processing from
              Entebbe Road, Kampala.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded border border-white/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-300">
                UTB Licensed
              </span>
              <span className="rounded border border-white/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-300">
                AUTO Member
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Car Hire", href: "/fleet" },
                { label: "Tours & Travel", href: "/tours" },
                { label: "Our Services", href: "/services" },
                { label: "Our Team", href: "/team" },
                { label: "About Us", href: "/about" },
                { label: "Blog / Guides", href: "/guides" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-brand-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.servicesMenu.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-brand-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact + Map */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                <span>
                  {BRAND.address.building}, {BRAND.address.street},{" "}
                  {BRAND.address.city}
                </span>
              </li>
              {BRAND.phones.map((phone) => (
                <li key={phone.intl} className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-brand-cyan" />
                  <a
                    href={`tel:${phone.intl}`}
                    className="hover:text-brand-cyan"
                  >
                    {phone.label}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-cyan" />
                <a
                  href="mailto:info@seaviewtoursug.com"
                  className="hover:text-brand-cyan"
                >
                  info@seaviewtoursug.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-brand-cyan" />
                <span>Mon – Sat: 8:00 AM – 7:00 PM</span>
              </li>
            </ul>

            {/* Embedded map preview */}
            <div className="mt-4 overflow-hidden rounded-lg border border-white/10">
              <iframe
                title="Sea View Tours & Travel Office Map"
                src="https://www.google.com/maps?q=Zainabu+Aziiza+Building,+Entebbe+Road,+Kampala,+Uganda&output=embed"
                loading="lazy"
                className="h-36 w-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 md:flex-row">
          <p>
            © 2026 {BRAND.name}. All rights reserved.
          </p>
          <p>
            {BRAND.domain.replace("https://", "")} · {BRAND.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}