"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchTimesheets, type TimesheetQuery } from "@/lib/api/timesheets";
import type { Paginated, WeeklyTimesheet } from "@/types";

/**
 * Loads the paginated timesheet list and re-fetches whenever the query
 * (filters / page / page size) changes.
 */
export function useTimesheets(query: TimesheetQuery) {
  const [data, setData] = useState<Paginated<WeeklyTimesheet> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { status, from, to, page, perPage } = query;

  const load = useCallback(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchTimesheets({ status, from, to, page, perPage })
      .then((result) => active && setData(result))
      .catch((err) => active && setError(err.message ?? "Failed to load timesheets."))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [status, from, to, page, perPage]);

  useEffect(() => load(), [load]);

  return { data, loading, error, reload: load };
}
