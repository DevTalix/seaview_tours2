import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = await req.json();
  await pool.query(
    `UPDATE bookings SET status=COALESCE($1,status), amount_usd=COALESCE($2,amount_usd), amount_paid_usd=COALESCE($3,amount_paid_usd), requirements=COALESCE($4,requirements) WHERE id=$5`,
    [b.status, b.amountUsd, b.amountPaidUsd, b.requirements, id]
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await pool.query("DELETE FROM bookings WHERE id=$1", [id]);
  return NextResponse.json({ ok: true });
}