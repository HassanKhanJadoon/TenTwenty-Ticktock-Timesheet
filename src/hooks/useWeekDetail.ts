"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchWeekDetail } from "@/lib/api/timesheets";
import type { WeekDetail } from "@/types";

/** Loads a single week's detail (week + entries) and exposes a `reload`. */
export function useWeekDetail(weekId: string) {
  const [detail, setDetail] = useState<WeekDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    fetchWeekDetail(weekId)
      .then(setDetail)
      .catch((err) => setError(err.message ?? "Failed to load this week."))
      .finally(() => setLoading(false));
  }, [weekId]);

  useEffect(() => load(), [load]);

  return { detail, loading, error, reload: load };
}
