import Image from "next/image";
import { BRAND } from "@/config/brand";

export const metadata = {
  title: "Our Team",
  description:
    "Meet the Sea View Tours & Travel team led by CEO Miiro Attanansi — ...we care...",
};

const team = [
  {
    name: "Miiro Attanansi",
    role: "Chief Executive Officer (CEO)",
    image: "/team/ceo.jpg",
    bio: "Leading Sea View Tours & Travel with a commitment to reliability, transparent pricing, and genuine care for every traveler.",
  },
  {
    name: "Operations Manager",
    role: "Operations & Logistics",
    image: "/team/ops.jpg",
    bio: "Coordinating fleet availability, airport transfers, and safari logistics to ensure every journey runs smoothly.",
  },
  {
    name: "Lead Safari Guide",
    role: "Safari Guide & Driver",
    image: "/team/guide.jpg",
    bio: "Experienced driver-guide sharing Uganda's wildlife, landscapes, and culture with every guest.",
  },
];

export default function TeamPage() {
  return (
    <>
      <section className="bg-deep-slate py-16 text-white">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
            Our Team
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-5xl">
            The People Behind {BRAND.name}
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Based at {BRAND.address.building}, {BRAND.address.street} — serving
            travelers across Uganda with care and reliability.
          </p>
        </div>
      </section>

      <section className="section-padding bg-soft-mist">
        <div className="site-container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <div key={member.name} className="card-surface overflow-hidden">
              <div className="aspect-[4/3] bg-soft-mist">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={600}
                  height={450}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <h2 className="text-lg font-bold text-deep-slate">{member.name}</h2>
                <p className="text-sm font-medium text-action-orange">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}