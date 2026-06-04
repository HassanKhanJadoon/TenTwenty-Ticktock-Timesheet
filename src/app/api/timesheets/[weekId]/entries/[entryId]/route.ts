import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { deleteEntry, getWeek, updateEntry } from "@/data/timesheets";
import { hasErrors, validateEntry } from "@/lib/validation";
import type { EntryInput } from "@/types";

type RouteContext = { params: Promise<{ weekId: string; entryId: string }> };

/**
 * PUT /api/timesheets/:weekId/entries/:entryId
 * Updates an existing entry.
 */
export async function PUT(request: Request, { params }: RouteContext) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { weekId, entryId } = await params;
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

  const updated = updateEntry(weekId, entryId, {
    date: body.date,
    project: body.project!,
    typeOfWork: body.typeOfWork!,
    description: body.description!.trim(),
    hours: Number(body.hours),
  });

  if (!updated) {
    return NextResponse.json({ error: "Entry not found" }, { status: 404 });
  }

  return NextResponse.json({ entry: updated });
}

/**
 * DELETE /api/timesheets/:weekId/entries/:entryId
 * Removes an entry.
 */
export async function DELETE(_request: Request, { params }: RouteContext) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { weekId, entryId } = await params;
  const removed = deleteEntry(weekId, entryId);
  if (!removed) {
    return NextResponse.json({ error: "Entry not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
