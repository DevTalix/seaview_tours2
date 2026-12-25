import { Pool } from "pg";

const globalForPool = globalThis as unknown as { __pool?: Pool };

export const pool =
  globalForPool.__pool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
  });

if (process.env.NODE_ENV !== "production") globalForPool.__pool = pool;

export type Car = {
  id: string;
  slug: string;
  name: string;
  type: string;
  image: string;
  description: string;
  seats: number;
  transmission: "Automatic" | "Manual";
  priceUsd: number;
};

export type Tour = {
  id: string;
  slug: string;
  area: string;
  days: number;
  description: string;
  priceUsd: number;
  image: string;
  itinerary: string;
};

export type Booking = {
  id: string;
  reference: string;
  itemType: "car" | "tour";
  itemName: string;
  fullName: string;
  phone: string;
  email: string;
  travelDate: string;
  travellers: number;
  requirements: string;
  status: "Pending" | "Confirmed" | "Cancelled" | "Completed";
  amountUsd: number;
  amountPaidUsd: number;
  createdAt: string;
};

export type Quote = {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  destination: string;
  duration: string;
  groupSize: string;
  details: string;
  status: "New" | "Sent" | "Accepted";
  createdAt: string;
};

export type Blog = {
  id: string;
  slug: string;
  title: string;
  image: string;
  category: string;
  author: string;
  excerpt: string;
  content: string;
  seoTitle: string;
  seoMeta: string;
  status: "Draft" | "Published";
  publishDate: string;
};

export type Review = {
  id: string;
  name: string;
  image: string;
  rating: number;
  text: string;
  approved: boolean;
};

export type DB = {
  cars: Car[];
  tours: Tour[];
  bookings: Booking[];
  quotes: Quote[];
  blogs: Blog[];
  reviews: Review[];
  stats: { clientsServed: number; yearsOfCare: number; destinations: number };
};

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function readDB(): Promise<DB> {
  const [cars, tours, bookings, quotes, blogs, reviews, stats] =
    await Promise.all([
      pool.query("SELECT * FROM cars ORDER BY name"),
      pool.query("SELECT * FROM tours ORDER BY area"),
      pool.query("SELECT * FROM bookings ORDER BY created_at DESC"),
      pool.query("SELECT * FROM quotes ORDER BY created_at DESC"),
      pool.query("SELECT * FROM blogs ORDER BY publish_date DESC"),
      pool.query("SELECT * FROM reviews"),
      pool.query("SELECT * FROM stats WHERE id = 1"),
    ]);

  return {
    cars: cars.rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      name: r.name,
      type: r.type,
      image: r.image,
      description: r.description,
      seats: r.seats,
      transmission: r.transmission,
      priceUsd: r.price_usd,
    })),
    tours: tours.rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      area: r.area,
      days: r.days,
      description: r.description,
      priceUsd: r.price_usd,
      image: r.image,
      itinerary: r.itinerary,
    })),
    bookings: bookings.rows.map((r) => ({
      id: r.id,
      reference: r.reference,
      itemType: r.item_type,
      itemName: r.item_name,
      fullName: r.full_name,
      phone: r.phone,
      email: r.email,
      travelDate: r.travel_date,
      travellers: r.travellers,
      requirements: r.requirements,
      status: r.status,
      amountUsd: r.amount_usd,
      amountPaidUsd: r.amount_paid_usd,
      createdAt: r.created_at,
    })),
    quotes: quotes.rows.map((r) => ({
      id: r.id,
      fullName: r.full_name,
      phone: r.phone,
      email: r.email,
      destination: r.destination,
      duration: r.duration,
      groupSize: r.group_size,
      details: r.details,
      status: r.status,
      createdAt: r.created_at,
    })),
    blogs: blogs.rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      title: r.title,
      image: r.image,
      category: r.category,
      author: r.author,
      excerpt: r.excerpt,
      content: r.content,
      seoTitle: r.seo_title,
      seoMeta: r.seo_meta,
      status: r.status,
      publishDate: r.publish_date,
    })),
    reviews: reviews.rows.map((r) => ({
      id: r.id,
      name: r.name,
      image: r.image,
      rating: r.rating,
      text: r.text,
      approved: r.approved,
    })),
    stats: stats.rows[0]
      ? {
          clientsServed: stats.rows[0].clients_served,
          yearsOfCare: stats.rows[0].years_of_care,
          destinations: stats.rows[0].destinations,
        }
      : { clientsServed: 1250, yearsOfCare: 15, destinations: 50 },
  };
}