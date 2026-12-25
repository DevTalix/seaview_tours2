export const SITE_CONFIG = {
  defaultUsdToUgxRate: 3700,

  navLinks: [
    { label: "Home", href: "/" },
    { label: "Our Services", href: "/services" },
    { label: "Our Team", href: "/team" },
  ],

  secondaryNavLinks: [
    { label: "About Us", href: "/about" },
    { label: "Bookings", href: "/bookings" },
    { label: "Blog", href: "/guides" },
    { label: "Contact Us", href: "/contact" },
  ],

  servicesMenu: [
    { label: "Car Hire", href: "/fleet" },
    { label: "Tours & Travel", href: "/tours" },
    { label: "Travel Document Processing", href: "/services/travel-documents" },
    { label: "Airport Transfers", href: "/services/airport-transfers" },
  ],

  serviceTypes: [
    { value: "car-hire", label: "Car Hire" },
    { value: "safari", label: "Safari" },
    { value: "airport-transfer", label: "Airport Transfer" },
  ],

  fleetCategories: [
    { value: "executive", label: "Executive" },
    { value: "4x4-suv", label: "4x4 SUV" },
    { value: "safari-van", label: "Safari Van" },
  ],

  driveModes: [
    { value: "self-drive", label: "Self-Drive" },
    { value: "with-driver", label: "With Driver" },
  ],

  team: {
    ceo: {
      name: "Miiro Attanansi",
      role: "Chief Executive Officer (CEO)",
    },
  },
} as const;

export type CurrencyCode = "USD" | "UGX";