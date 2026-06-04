import type { TimesheetStatus } from "@/types";

/** A full timesheet week targets 40 logged hours. */
export const WEEKLY_TARGET_HOURS = 40;

/** Uppercase labels shown on the status badges. */
export const STATUS_LABELS: Record<TimesheetStatus, string> = {
  completed: "COMPLETED",
  incomplete: "INCOMPLETE",
  missing: "MISSING",
};

/** Badge colours per status, taken from the design. */
export const STATUS_BADGE_CLASSES: Record<TimesheetStatus, string> = {
  completed: "bg-[#def7ec] text-[#03543f]",
  incomplete: "bg-[#fdf6b2] text-[#8e4b10]",
  missing: "bg-[#fce8f3] text-[#9d174d]",
};

/** The action link shown in the table depends on the week's status. */
export const STATUS_ACTION_LABELS: Record<TimesheetStatus, string> = {
  completed: "View",
  incomplete: "Update",
  missing: "Create",
};

/** Options for the Status filter dropdown. */
export const STATUS_FILTER_OPTIONS: { label: string; value: string }[] = [
  { label: "Status", value: "" },
  { label: "Completed", value: "completed" },
  { label: "Incomplete", value: "incomplete" },
  { label: "Missing", value: "missing" },
];

/**
 * Options for the Date Range filter. Each preset maps to an inclusive
 * [from, to] ISO range; a range spanning several weeks shows all of them.
 */
export const DATE_RANGE_OPTIONS: {
  label: string;
  value: string;
  from: string;
  to: string;
}[] = [
  { label: "Date Range", value: "", from: "", to: "" },
  { label: "January 2024", value: "jan-2024", from: "2024-01-01", to: "2024-01-31" },
  { label: "February 2024", value: "feb-2024", from: "2024-02-01", to: "2024-02-29" },
  { label: "March 2024", value: "mar-2024", from: "2024-03-01", to: "2024-03-31" },
  { label: "Q1 2024 (Jan–Mar)", value: "q1-2024", from: "2024-01-01", to: "2024-03-31" },
  { label: "H1 2024 (Jan–Jun)", value: "h1-2024", from: "2024-01-01", to: "2024-06-30" },
];

/** Page-size options for the table. */
export const PER_PAGE_OPTIONS = [5, 10, 20];
