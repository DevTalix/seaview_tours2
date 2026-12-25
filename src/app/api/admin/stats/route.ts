import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET() {
  const r = await pool.query("SELECT * FROM stats WHERE id=1");
  const row = r.rows[0];
  return NextResponse.json({
    clientsServed: row?.clients_served ?? 0,
    yearsOfCare: row?.years_of_care ?? 0,
    destinations: row?.destinations ?? 0,
  });
}

export async function PUT(req: Request) {
  const b = await req.json();
  await pool.query(
    "UPDATE stats SET clients_served=$1, years_of_care=$2, destinations=$3 WHERE id=1",
    [Number(b.clientsServed) || 0, Number(b.yearsOfCare) || 0, Number(b.destinations) || 0]
  );
  return NextResponse.json(b);
}