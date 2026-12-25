import { NextResponse } from "next/server";
import { pool, slugify } from "@/lib/db";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = await req.json();
  await pool.query(
    `UPDATE blogs SET slug=$1, title=$2, image=$3, category=$4, author=$5, excerpt=$6, content=$7, seo_title=$8, seo_meta=$9, status=$10, publish_date=$11 WHERE id=$12`,
    [slugify(b.title || "blog-post"), b.title, b.image, b.category, b.author, b.excerpt, b.content, b.seoTitle, b.seoMeta, b.status === "Published" ? "Published" : "Draft", b.publishDate, id]
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await pool.query("DELETE FROM blogs WHERE id=$1", [id]);
  return NextResponse.json({ ok: true });
}