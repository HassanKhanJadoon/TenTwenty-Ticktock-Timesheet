/**
 * Mock timesheet data + a tiny in-memory "repository".
 *
 * The dataset is generated deterministically (no randomness) so the API is
 * stable across reloads. The first five weeks match the Figma exactly.
 *
 * Mutations (add/update/delete) operate on an in-memory store kept on
 * `globalThis` so it survives Next's dev hot-reload. It resets on a full
 * server restart (or serverless cold start) — acceptable for a mock backend.
 */
import { WEEKLY_TARGET_HOURS } from "@/constants";
import { addDays, parseISO, toISO } from "@/lib/date";
import { projects, workTypes } from "@/data/projects";
import type { EntryInput, TimesheetEntry, TimesheetStatus, WeeklyTimesheet } from "@/types";

const TOTAL_WEEKS = 99;
const FIRST_WEEK_START = "2024-01-01"; // a Monday
const HOURS_PER_ENTRY = 4;

const SAMPLE_DESCRIPTIONS = [
  "Homepage Development",
  "Bug fixes on checkout flow",
  "Implemented authentication",
  "Code review and refactoring",
  "Wrote unit tests",
  "Design QA and polish",
];

function statusFromHours(hours: number): TimesheetStatus {
  if (hours >= WEEKLY_TARGET_HOURS) return "completed";
  if (hours <= 0) return "missing";
  return "incomplete";
}

/**
 * Target hours per week. Weeks 1–5 are pinned to match the design table
 * (completed, completed, incomplete, completed, missing); the rest follow a
 * repeating pattern so the list has a realistic mix for filtering.
 */
function targetHoursForWeek(weekNumber: number): number {
  const pinned: Record<number, number> = { 1: 40, 2: 40, 3: 20, 4: 40, 5: 0 };
  if (weekNumber in pinned) return pinned[weekNumber];
  const pattern = [40, 36, 24, 0, 40, 16, 40, 32];
  return pattern[weekNumber % pattern.length];
}

function buildWeeks(): WeeklyTimesheet[] {
  const weeks: WeeklyTimesheet[] = [];
  let start = parseISO(FIRST_WEEK_START);

  for (let n = 1; n <= TOTAL_WEEKS; n += 1) {
    const totalHours = targetHoursForWeek(n);
    weeks.push({
      id: String(n),
      weekNumber: n,
      startDate: toISO(start),
      endDate: toISO(addDays(start, 4)), // Mon–Fri work week
      totalHours,
      status: statusFromHours(totalHours),
    });
    start = addDays(start, 7);
  }
  return weeks;
}

function buildEntriesForWeek(week: WeeklyTimesheet): TimesheetEntry[] {
  const count = Math.round(week.totalHours / HOURS_PER_ENTRY);
  const entries: TimesheetEntry[] = [];

  for (let i = 0; i < count; i += 1) {
    const dayOffset = i % 5; // spread evenly across Mon–Fri
    entries.push({
      id: `w${week.id}-e${i + 1}`,
      weekId: week.id,
      date: toISO(addDays(parseISO(week.startDate), dayOffset)),
      project: projects[i % projects.length],
      typeOfWork: workTypes[i % workTypes.length],
      description: SAMPLE_DESCRIPTIONS[i % SAMPLE_DESCRIPTIONS.length],
      hours: HOURS_PER_ENTRY,
    });
  }
  return entries;
}

interface TimesheetDB {
  weeks: WeeklyTimesheet[];
  entries: Record<string, TimesheetEntry[]>;
}

// Persist the store across hot-reloads in dev.
const globalForDB = globalThis as unknown as { __timesheetDB?: TimesheetDB };

function createDB(): TimesheetDB {
  const weeks = buildWeeks();
  const entries: Record<string, TimesheetEntry[]> = {};
  for (const week of weeks) entries[week.id] = buildEntriesForWeek(week);
  return { weeks, entries };
}

const db: TimesheetDB = (globalForDB.__timesheetDB ??= createDB());

// ---- Read helpers ---------------------------------------------------------

export function getWeeks(): WeeklyTimesheet[] {
  return db.weeks;
}

export function getWeek(weekId: string): WeeklyTimesheet | undefined {
  return db.weeks.find((w) => w.id === weekId);
}

export function getEntries(weekId: string): TimesheetEntry[] {
  return db.entries[weekId] ?? [];
}

// ---- Mutations ------------------------------------------------------------

/** Recompute a week's total hours + status from its entries. */
function recalcWeek(weekId: string): void {
  const week = getWeek(weekId);
  if (!week) return;
  const total = getEntries(weekId).reduce((sum, e) => sum + e.hours, 0);
  week.totalHours = total;
  week.status = statusFromHours(total);
}

export function addEntry(weekId: string, input: EntryInput): TimesheetEntry {
  const entry: TimesheetEntry = {
    id: `w${weekId}-e${Date.now().toString(36)}`,
    weekId,
    ...input,
  };
  (db.entries[weekId] ??= []).push(entry);
  recalcWeek(weekId);
  return entry;
}

export function updateEntry(
  weekId: string,
  entryId: string,
  input: EntryInput,
): TimesheetEntry | null {
  const list = db.entries[weekId];
  if (!list) return null;
  const index = list.findIndex((e) => e.id === entryId);
  if (index === -1) return null;
  list[index] = { ...list[index], ...input };
  recalcWeek(weekId);
  return list[index];
}

export function deleteEntry(weekId: string, entryId: string): boolean {
  const list = db.entries[weekId];
  if (!list) return false;
  const index = list.findIndex((e) => e.id === entryId);
  if (index === -1) return false;
  list.splice(index, 1);
  recalcWeek(weekId);
  return true;
}
