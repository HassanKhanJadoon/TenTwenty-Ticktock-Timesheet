import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { projects, workTypes } from "@/data/projects";

/**
 * GET /api/projects
 * Lookup data for the entry modal's Project / Type of Work dropdowns.
 */
export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ projects, workTypes });
}
