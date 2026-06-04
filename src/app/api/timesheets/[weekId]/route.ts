import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getEntries, getWeek } from "@/data/timesheets";

/**
 * GET /api/timesheets/:weekId
 * Returns a single week plus its entries.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ weekId: string }> },
) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { weekId } = await params;
  const week = getWeek(weekId);
  if (!week) {
    return NextResponse.json({ error: "Week not found" }, { status: 404 });
  }

  return NextResponse.json({ week, entries: getEntries(weekId) });
}
