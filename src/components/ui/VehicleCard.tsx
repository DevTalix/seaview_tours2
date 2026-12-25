import Link from "next/link";
import { CurrencyPrice } from "@/components/ui/CurrencyPrice";

export type CarCardData = {
  id: string;
  slug: string;
  name: string;
  type: string;
  image: string;
  description: string;
  seats: number;
  transmission: string;
  priceUsd: number;
};

export function VehicleCard({ vehicle }: { vehicle: CarCardData }) {
  return (
    <article className="card-surface overflow-hidden">
      <div className="media-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={vehicle.image}
          alt={`${vehicle.name} for hire in Kampala — Sea View Tours`}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-cyan">
          {vehicle.type}
        </p>
        <h3 className="mt-1 text-lg font-bold text-deep-slate">{vehicle.name}</h3>

        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{vehicle.description}</p>

        <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-slate-500">
          <span className="rounded bg-soft-mist px-2 py-1">{vehicle.seats} seats</span>
          <span className="rounded bg-soft-mist px-2 py-1">{vehicle.transmission}</span>
        </div>

        <div className="mt-4">
          <p className="text-[11px] text-slate-500">From</p>
          <CurrencyPrice amountUsd={vehicle.priceUsd} className="text-xl font-bold text-deep-slate" />
          <span className="text-xs text-slate-500"> / day</span>
        </div>

        <div className="mt-4">
          <Link
            href={`/book?type=car&name=${encodeURIComponent(vehicle.name)}&price=${vehicle.priceUsd}`}
            className="btn-primary-orange w-full text-xs"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}