import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { addEntry, getEntries, getWeek } from "@/data/timesheets";
import { hasErrors, validateEntry } from "@/lib/validation";
import type { EntryInput } from "@/types";

/**
 * GET /api/timesheets/:weekId/entries
 * Returns all entries for a week.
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
  if (!getWeek(weekId)) {
    return NextResponse.json({ error: "Week not found" }, { status: 404 });
  }

  return NextResponse.json({ entries: getEntries(weekId) });
}

/**
 * POST /api/timesheets/:weekId/entries
 * Creates a new entry after validating the payload.
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ weekId: string }> },
) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { weekId } = await params;
  if (!getWeek(weekId)) {
    return NextResponse.json({ error: "Week not found" }, { status: 404 });
  }

  const body = (await request.json().catch(() => null)) as Partial<EntryInput> | null;
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  if (!body.date) {
    return NextResponse.json({ error: "Entry date is required" }, { status: 400 });
  }

  const errors = validateEntry(body);
  if (hasErrors(errors)) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const entry = addEntry(weekId, {
    date: body.date,
    project: body.project!,
    typeOfWork: body.typeOfWork!,
    description: body.description!.trim(),
    hours: Number(body.hours),
  });

  return NextResponse.json({ entry }, { status: 201 });
}
