import { readDB } from "@/lib/db";

export default async function AdminDashboard() {
  const db = await readDB();

  const cards = [
    { label: "Cars", value: db.cars.length, href: "/admin/cars" },
    { label: "Tours", value: db.tours.length, href: "/admin/tours" },
    { label: "Bookings", value: db.bookings.length, href: "/admin/bookings" },
    { label: "Quotes", value: db.quotes.length, href: "/admin/quotes" },
    { label: "Blogs", value: db.blogs.length, href: "/admin/blogs" },
    { label: "Reviews", value: db.reviews.length, href: "/admin/reviews" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-deep-slate">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-500">
        Manage Sea View Tours & Travel content and bookings.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <a
            key={c.href}
            href={c.href}
            className="card-surface block p-5 hover:border-brand-cyan"
          >
            <p className="text-sm text-slate-500">{c.label}</p>
            <p className="mt-1 text-3xl font-bold text-deep-slate">{c.value}</p>
          </a>
        ))}
      </div>
    </div>
  );
}