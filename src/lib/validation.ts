import type { EntryInput } from "@/types";

/** Field-keyed validation errors for the entry form. */
export type EntryErrors = Partial<Record<keyof EntryInput, string>>;

/**
 * Validates a timesheet entry. Shared by the modal form (client-side, for
 * instant feedback) and the API route (server-side, as the source of truth).
 */
export function validateEntry(input: Partial<EntryInput>): EntryErrors {
  const errors: EntryErrors = {};

  if (!input.project) {
    errors.project = "Please select a project.";
  }
  if (!input.typeOfWork) {
    errors.typeOfWork = "Please select a type of work.";
  }
  if (!input.description || !input.description.trim()) {
    errors.description = "Task description is required.";
  }

  if (input.hours === undefined || input.hours === null || Number.isNaN(input.hours)) {
    errors.hours = "Hours are required.";
  } else if (input.hours <= 0) {
    errors.hours = "Hours must be greater than 0.";
  } else if (input.hours > 24) {
    errors.hours = "Hours can't exceed 24 in a single day.";
  }

  return errors;
}

export function hasErrors(errors: EntryErrors): boolean {
  return Object.keys(errors).length > 0;
}
