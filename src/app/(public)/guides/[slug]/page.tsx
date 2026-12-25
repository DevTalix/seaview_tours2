import Link from "next/link";
import { notFound } from "next/navigation";
import { readDB } from "@/lib/db";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDB();
  const blog = db.blogs.find((b) => b.slug === slug && b.status === "Published");

  if (!blog) return { title: "Article not found" };

  return {
    title: blog.seoTitle || blog.title,
    description: blog.seoMeta || blog.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDB();
  const blog = db.blogs.find((b) => b.slug === slug && b.status === "Published");

  if (!blog) notFound();

  return (
    <article className="section-padding bg-white">
      <div className="site-container mx-auto max-w-3xl">
        <Link href="/guides" className="text-sm font-semibold text-brand-cyan hover:underline">
          ← Back to Blog
        </Link>

        <span className="mt-4 inline-block rounded bg-brand-cyan/10 px-2.5 py-1 text-[11px] font-semibold uppercase text-brand-cyan">
          {blog.category}
        </span>

        <h1 className="mt-3 text-3xl font-bold leading-tight text-deep-slate md:text-4xl">
          {blog.title}
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          By {blog.author} · {blog.publishDate}
        </p>

        {blog.image && (
          <div className="mt-6 overflow-hidden rounded-xl border border-border-slate">
            <img src={blog.image} alt={blog.title} className="h-full w-full object-cover" />
          </div>
        )}

        <p className="mt-6 text-base leading-relaxed text-slate-700">
          {blog.excerpt}
        </p>

        <div className="mt-6 whitespace-pre-line text-base leading-relaxed text-slate-700">
          {blog.content}
        </div>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-border-slate pt-6">
          <Link href="/request-quote" className="btn-primary-orange">
            Request a Quote
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-slate px-5 text-sm font-semibold text-deep-slate hover:border-brand-cyan"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </article>
  );
}