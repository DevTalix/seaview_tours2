import Link from "next/link";

export const metadata = {
  title: "Our Services",
  description:
    "Sea View Tours & Travel services: Car Hire, Tours & Travel, Travel Document Processing, and Airport Transfers in Uganda.",
};

const services = [
  {
    title: "Car Hire",
    href: "/fleet",
    bookHref: "/book?type=car&name=Car%20Hire",
    image: "/hero/slide-2.jpg",
    description:
      "Self-Drive and With-Driver car hire across Kampala and Uganda — executive vans, 4x4 SUVs, and safari vans.",
  },
  {
    title: "Tours & Travel",
    href: "/tours",
    bookHref: "/book?type=tour&name=Tours%20%26%20Travel",
    image: "/hero/slide-1.jpg",
    description:
      "Uganda safari packages including Bwindi gorilla trekking, Murchison Falls, Queen Elizabeth, and custom itineraries.",
  },
  {
    title: "Travel Document Processing",
    href: "/services/travel-documents",
    bookHref: "/book?type=car&name=Travel%20Document%20Processing",
    image: "/hero/slide-4.jpg",
    description:
      "Support with travel document preparation and processing so your journey is smooth from start to finish.",
  },
  {
    title: "Airport Transfers",
    href: "/services/airport-transfers",
    bookHref: "/book?type=car&name=Airport%20Transfers",
    image: "/hero/slide-5.jpg",
    description:
      "Reliable 24/7 airport pick-ups and drop-offs with private air-conditioned vehicles.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-deep-slate py-16 text-white">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
            What We Do
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-5xl">Our Services</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Sea View Tours & Travel — ...we care... From reliable car hire and
            airport transfers to safari packages and travel document processing.
          </p>
        </div>
      </section>

      <section className="section-padding bg-soft-mist">
        <div className="site-container grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div key={service.title} className="card-surface overflow-hidden flex flex-col">
              <div className="media-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold text-deep-slate">
                  {service.title}
                </h2>
                <p className="mt-2 flex-1 text-sm text-slate-600">
                  {service.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link href={service.bookHref} className="btn-primary-orange text-sm">
                    Book Now
                  </Link>
                  <Link
                    href={service.href}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-slate bg-white px-5 text-sm font-semibold text-deep-slate transition-colors hover:border-brand-cyan hover:text-brand-cyan"
                  >
                    View details →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}