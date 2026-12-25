export type Vehicle = {
  id: string;
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  seats: number;
  transmission: "Automatic" | "Manual";
  fuel: string;
  selfDriveUsdPerDay: number;
  withDriverUsdPerDay: number;
  image: string;
  available: boolean;
  featured?: boolean;
  description: string;
};

export type TourPackage = {
  id: string;
  slug: string;
  title: string;
  destination: string;
  durationDays: number;
  priceUsd: number;
  image: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
};

export const DUMMY_VEHICLES: Vehicle[] = [
  {
    id: "1",
    slug: "toyota-alphard-hire",
    name: "Toyota Alphard",
    category: "executive-van",
    categoryLabel: "Executive Van",
    seats: 7,
    transmission: "Automatic",
    fuel: "Petrol",
    selfDriveUsdPerDay: 150,
    withDriverUsdPerDay: 200,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    available: true,
    featured: true,
    description:
      "Executive luxury van ideal for VIP airport transfers, corporate travel, and bridal events.",
  },
  {
    id: "2",
    slug: "toyota-noah-hire",
    name: "Toyota Noah",
    category: "executive-van",
    categoryLabel: "Executive Van",
    seats: 7,
    transmission: "Automatic",
    fuel: "Petrol",
    selfDriveUsdPerDay: 90,
    withDriverUsdPerDay: 130,
    image:
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&q=80",
    available: true,
    featured: true,
    description:
      "Comfortable and spacious family van for upcountry travel and airport pickups.",
  },
  {
    id: "3",
    slug: "toyota-landcruiser-prado",
    name: "Toyota Landcruiser Prado",
    category: "4x4-suv",
    categoryLabel: "4x4 SUV",
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    selfDriveUsdPerDay: 180,
    withDriverUsdPerDay: 240,
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    available: true,
    featured: true,
    description:
      "Reliable 4x4 SUV built for Uganda roads — ideal for national parks and business travel.",
  },
  {
    id: "4",
    slug: "toyota-landcruiser-79-safari",
    name: "Toyota Landcruiser Safari 4x4",
    category: "4x4-suv",
    categoryLabel: "4x4 SUV",
    seats: 7,
    transmission: "Manual",
    fuel: "Diesel",
    selfDriveUsdPerDay: 220,
    withDriverUsdPerDay: 280,
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
    available: true,
    featured: true,
    description:
      "Heavy-duty safari Landcruiser with pop-up roof, perfect for game drives and remote reserves.",
  },
  {
    id: "5",
    slug: "safari-tour-van-4x4",
    name: "Pop-up Roof Safari Van",
    category: "safari-van",
    categoryLabel: "Safari Van",
    seats: 8,
    transmission: "Manual",
    fuel: "Diesel",
    selfDriveUsdPerDay: 170,
    withDriverUsdPerDay: 230,
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
    available: true,
    featured: true,
    description:
      "Classic 4x4 safari van with pop-up roof for photography and game viewing.",
  },
  {
    id: "6",
    slug: "bridal-luxury-sedan",
    name: "Bridal Luxury Mercedes",
    category: "bridal",
    categoryLabel: "Bridal",
    seats: 4,
    transmission: "Automatic",
    fuel: "Petrol",
    selfDriveUsdPerDay: 0,
    withDriverUsdPerDay: 350,
    image:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
    available: true,
    description:
      "Elegant bridal car with professional chauffeur for weddings and VIP occasions.",
  },
];

export const DUMMY_TOURS: TourPackage[] = [
  {
    id: "t1",
    slug: "3-days-murchison-falls-safari",
    title: "3 Days Murchison Falls Safari",
    destination: "Murchison Falls National Park",
    durationDays: 3,
    priceUsd: 650,
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Game drives, boat cruise to the base of the falls, and top-of-the-falls hike.",
    highlights: [
      "Big Five game drive",
      "Nile boat cruise",
      "Top of the falls hike",
      "4x4 safari vehicle + guide",
    ],
    featured: true,
  },
  {
    id: "t2",
    slug: "4-days-bwindi-gorilla-trekking",
    title: "4 Days Bwindi Gorilla Trekking",
    destination: "Bwindi Impenetrable Forest",
    durationDays: 4,
    priceUsd: 1450,
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Once-in-a-lifetime mountain gorilla trekking with expert guides and permits support.",
    highlights: [
      "Gorilla trekking permit assistance",
      "Batwa community visit",
      "Scenic southwestern route",
      "Full-board lodge accommodation",
    ],
    featured: true,
  },
  {
    id: "t3",
    slug: "5-days-queen-elizabeth-safari",
    title: "5 Days Queen Elizabeth Safari",
    destination: "Queen Elizabeth National Park",
    durationDays: 5,
    priceUsd: 980,
    image:
      "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Tree-climbing lions in Ishasha, Kazinga Channel cruise, and crater lakes.",
    highlights: [
      "Kazinga Channel boat cruise",
      "Ishasha tree-climbing lions",
      "Crater drive",
      "Game drives in Kasenyi",
    ],
    featured: true,
  },
  {
    id: "t4",
    slug: "entebbe-airport-transfer",
    title: "Entebbe Airport Transfer",
    destination: "Entebbe ↔ Kampala",
    durationDays: 1,
    priceUsd: 60,
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    summary:
      "24/7 reliable pick-up or drop-off between Entebbe International Airport and Kampala.",
    highlights: [
      "Meet & greet at arrivals",
      "Flight tracking",
      "Private air-conditioned vehicle",
      "Fixed transparent price",
    ],
  },
];