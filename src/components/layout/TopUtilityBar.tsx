import { BRAND } from "@/config/brand";

export function TopUtilityBar() {
  return (
    <div className="hidden bg-deep-slate text-white md:block">
      <div className="site-container flex h-9 items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <span className="text-slate-300">{BRAND.address.building}, {BRAND.address.street}</span>
        </div>

        <div className="flex items-center gap-4">
          {BRAND.phones.map((phone) => (
            <a
              key={phone.intl}
              href={`tel:${phone.intl}`}
              className="font-medium text-white hover:text-brand-cyan transition-colors"
            >
              {phone.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}