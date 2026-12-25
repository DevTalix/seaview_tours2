import { NextResponse } from "next/server";
import { pool, slugify } from "@/lib/db";

export async function GET() {
  const r = await pool.query("SELECT * FROM blogs ORDER BY publish_date DESC");
  return NextResponse.json(r.rows.map(row => ({
    id: row.id, slug: row.slug, title: row.title, image: row.image, category: row.category,
    author: row.author, excerpt: row.excerpt, content: row.content,
    seoTitle: row.seo_title, seoMeta: row.seo_meta, status: row.status, publishDate: row.publish_date,
  })));
}

export async function POST(req: Request) {
  const b = await req.json();
  const id = crypto.randomUUID();
  await pool.query(
    `INSERT INTO blogs (id, slug, title, image, category, author, excerpt, content, seo_title, seo_meta, status, publish_date)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
    [id, slugify(b.title || "blog-post"), b.title || "", b.image || "", b.category || "", b.author || "", b.excerpt || "", b.content || "", b.seoTitle || "", b.seoMeta || "", b.status === "Published" ? "Published" : "Draft", b.publishDate || new Date().toISOString().slice(0, 10)]
  );
  return NextResponse.json({ id }, { status: 201 });
}