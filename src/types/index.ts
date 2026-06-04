/** Domain types shared across the app, API routes and mock data. */

export type TimesheetStatus = "completed" | "incomplete" | "missing";

/** A single week shown in the dashboard table. */
export interface WeeklyTimesheet {
  id: string;
  weekNumber: number;
  /** ISO date (yyyy-mm-dd) of the first day of the week. */
  startDate: string;
  /** ISO date (yyyy-mm-dd) of the last day of the week. */
  endDate: string;
  /** Sum of all entry hours for the week. */
  totalHours: number;
  status: TimesheetStatus;
}

/** A single task logged against a day within a week. */
export interface TimesheetEntry {
  id: string;
  weekId: string;
  /** ISO date (yyyy-mm-dd) of the day the work was done. */
  date: string;
  project: string;
  typeOfWork: string;
  description: string;
  hours: number;
}

/** Payload used to create/update an entry. */
export interface EntryInput {
  date: string;
  project: string;
  typeOfWork: string;
  description: string;
  hours: number;
}

/** Week + its entries, returned by the week-detail endpoint. */
export interface WeekDetail {
  week: WeeklyTimesheet;
  entries: TimesheetEntry[];
}

/** Generic paginated list response. */
export interface Paginated<T> {
  data: T[];
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}
