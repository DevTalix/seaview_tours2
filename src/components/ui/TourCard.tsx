import Link from "next/link";
import { CurrencyPrice } from "@/components/ui/CurrencyPrice";

export type TourCardData = {
  id: string;
  slug: string;
  area: string;
  days: number;
  description: string;
  priceUsd: number;
  image: string;
};

export function TourCard({ tour }: { tour: TourCardData }) {
  return (
    <article className="card-surface overflow-hidden">
      <div className="media-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={tour.image}
          alt={`${tour.area} safari — Sea View Tours`}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-cyan">
          {tour.area}
        </p>
        <p className="mt-1 text-sm text-slate-500">
          {tour.days} {tour.days === 1 ? "Day" : "Days"}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{tour.description}</p>

        <div className="mt-4">
          <p className="text-[11px] text-slate-500">From</p>
          <CurrencyPrice amountUsd={tour.priceUsd} className="text-xl font-bold text-deep-slate" />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link
            href={`/tours/${tour.slug}`}
            className="rounded-lg border border-border-slate px-3 py-2 text-center text-xs font-semibold text-deep-slate hover:border-brand-cyan"
          >
            View Itinerary
          </Link>
          <Link
            href={`/book?type=tour&name=${encodeURIComponent(tour.area)}&price=${tour.priceUsd}`}
            className="btn-primary-orange text-xs"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}