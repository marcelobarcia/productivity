import { NextResponse } from "next/server";
import { summaryToCsv } from "@/lib/utils/csv";

export async function POST(request: Request) {
  const { rows } = (await request.json()) as { rows: any[] };
  return NextResponse.json({ csv: summaryToCsv(rows) });
}
