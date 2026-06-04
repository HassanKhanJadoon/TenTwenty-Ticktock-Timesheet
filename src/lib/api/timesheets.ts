import { apiFetch } from "./client";
import type { Paginated, WeekDetail, WeeklyTimesheet } from "@/types";

export interface TimesheetQuery {
  status?: string;
  from?: string;
  to?: string;
  page?: number;
  perPage?: number;
}

/** Fetch a paginated, filtered list of weekly timesheets. */
export function fetchTimesheets(
  query: TimesheetQuery,
): Promise<Paginated<WeeklyTimesheet>> {
  const params = new URLSearchParams();
  if (query.status) params.set("status", query.status);
  if (query.from) params.set("from", query.from);
  if (query.to) params.set("to", query.to);
  params.set("page", String(query.page ?? 1));
  params.set("perPage", String(query.perPage ?? 5));
  return apiFetch(`/api/timesheets?${params.toString()}`);
}

/** Fetch a single week together with its entries. */
export function fetchWeekDetail(weekId: string): Promise<WeekDetail> {
  return apiFetch(`/api/timesheets/${weekId}`);
}
