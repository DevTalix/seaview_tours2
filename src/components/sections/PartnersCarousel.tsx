import Image from "next/image";

const PARTNERS = [
  { name: "Uganda Tourism Board", logo: "/partners/utb.png" },
  { name: "Uganda Wildlife Authority", logo: "/partners/uwa.png" },
  { name: "AUTO Uganda", logo: "/partners/auto.png" },
];

export function PartnersCarousel() {
  const doubled = [...PARTNERS, ...PARTNERS];

  return (
    <section className="border-y border-border-slate bg-white py-10">
      <div className="site-container">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
          Our Trusted Partners & Affiliations
        </p>
        <div className="mt-6 overflow-hidden">
          <div className="animate-marquee flex w-max items-center gap-10">
            {doubled.map((p, i) => (
              <div
                key={`${p.name}-${i}`}
                className="flex h-20 min-w-[160px] items-center justify-center rounded-lg border border-border-slate bg-soft-mist px-4"
                title={p.name}
              >
                <Image
                  src={p.logo}
                  alt={p.name}
                  width={140}
                  height={60}
                  className="max-h-14 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}