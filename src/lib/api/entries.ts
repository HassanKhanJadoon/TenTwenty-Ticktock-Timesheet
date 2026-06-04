import { apiFetch } from "./client";
import type { EntryInput, TimesheetEntry } from "@/types";

export function createEntry(
  weekId: string,
  input: EntryInput,
): Promise<{ entry: TimesheetEntry }> {
  return apiFetch(`/api/timesheets/${weekId}/entries`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateEntry(
  weekId: string,
  entryId: string,
  input: EntryInput,
): Promise<{ entry: TimesheetEntry }> {
  return apiFetch(`/api/timesheets/${weekId}/entries/${entryId}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export function deleteEntry(
  weekId: string,
  entryId: string,
): Promise<{ ok: boolean }> {
  return apiFetch(`/api/timesheets/${weekId}/entries/${entryId}`, {
    method: "DELETE",
  });
}
