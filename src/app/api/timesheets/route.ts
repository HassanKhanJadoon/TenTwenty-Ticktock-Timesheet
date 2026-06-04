import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getWeeks } from "@/data/timesheets";
import { rangesOverlap } from "@/lib/date";
import type { TimesheetStatus } from "@/types";

const VALID_STATUSES: TimesheetStatus[] = ["completed", "incomplete", "missing"];

/**
 * GET /api/timesheets
 * Query: status, from, to (ISO dates), page, perPage.
 * Returns a paginated list of weekly timesheets.
 */
export async function GET(request: Request) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") ?? "";
  const from = searchParams.get("from") ?? "";
  const to = searchParams.get("to") ?? "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const perPage = Math.max(1, Number(searchParams.get("perPage")) || 5);

  let weeks = getWeeks();

  if (status && VALID_STATUSES.includes(status as TimesheetStatus)) {
    weeks = weeks.filter((w) => w.status === status);
  }
  if (from && to) {
    weeks = weeks.filter((w) => rangesOverlap(w.startDate, w.endDate, from, to));
  }

  const total = weeks.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * perPage;
  const data = weeks.slice(start, start + perPage);

  return NextResponse.json({ data, page: safePage, perPage, total, totalPages });
}
