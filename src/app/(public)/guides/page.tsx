import Link from "next/link";
import { readDB } from "@/lib/db";

export const metadata = {
  title: "Blog & Travel Guides",
  description:
    "Uganda travel guides, safari tips, car hire advice, and travel news from Sea View Tours & Travel.",
};

export default async function GuidesPage() {
  const db = await readDB();
  const blogs = db.blogs
    .filter((b) => b.status === "Published")
    .sort((a, b) => (a.publishDate < b.publishDate ? 1 : -1));

  return (
    <>
      <section className="bg-deep-slate py-16 text-white">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-cyan">
            Blog
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-5xl">
            Travel Guides & Stories
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Practical guides for airport transfers, self-drive rentals, safari
            planning, and travel news in Uganda.
          </p>
        </div>
      </section>

      <section className="section-padding bg-soft-mist">
        <div className="site-container">
          {blogs.length === 0 ? (
            <div className="card-surface p-8 text-center">
              <p className="text-slate-600">
                No published articles yet. Please check back soon.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <article key={blog.id} className="card-surface overflow-hidden">
                  <div className="media-frame">
                    {blog.image ? (
                      <img src={blog.image} alt={blog.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-slate-400">
                        No image
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <span className="rounded bg-brand-cyan/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-brand-cyan">
                      {blog.category}
                    </span>
                    <h2 className="mt-2 text-lg font-bold text-deep-slate">
                      {blog.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm text-slate-600">
                      {blog.excerpt}
                    </p>
                    <p className="mt-3 text-xs text-slate-500">
                      {blog.author} · {blog.publishDate}
                    </p>
                    <Link
                      href={`/guides/${blog.slug}`}
                      className="mt-4 inline-block text-sm font-semibold text-brand-cyan hover:underline"
                    >
                      Read more →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}