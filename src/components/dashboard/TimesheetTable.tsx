"use client";

import { useState } from "react";
import { SortIcon } from "@/components/icons";
import { Spinner } from "@/components/ui/Spinner";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ActionLink } from "./ActionLink";
import { formatWeekRange } from "@/lib/date";
import { cn } from "@/lib/utils";
import type { WeeklyTimesheet } from "@/types";

type SortKey = "weekNumber" | "startDate" | "status";

interface TimesheetTableProps {
  weeks: WeeklyTimesheet[];
  loading: boolean;
  error: string | null;
}

export function TimesheetTable({ weeks, loading, error }: TimesheetTableProps) {
  const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" }>({
    key: "weekNumber",
    dir: "asc",
  });

  const sorted = [...weeks].sort((a, b) => {
    const dir = sort.dir === "asc" ? 1 : -1;
    if (sort.key === "weekNumber") return (a.weekNumber - b.weekNumber) * dir;
    if (sort.key === "startDate") return a.startDate.localeCompare(b.startDate) * dir;
    return a.status.localeCompare(b.status) * dir;
  });

  function toggleSort(key: SortKey) {
    setSort((current) =>
      current.key === key
        ? { key, dir: current.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" },
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-line">
      <table className="w-full min-w-[560px] border-collapse text-left">
        <thead className="bg-gray-50">
          <tr>
            <SortableHeader label="WEEK #" active={sort.key === "weekNumber"} dir={sort.dir} onClick={() => toggleSort("weekNumber")} />
            <SortableHeader label="DATE" active={sort.key === "startDate"} dir={sort.dir} onClick={() => toggleSort("startDate")} />
            <SortableHeader label="STATUS" active={sort.key === "status"} dir={sort.dir} onClick={() => toggleSort("status")} />
            <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <StateRow>
              <span className="inline-flex items-center gap-2 text-sm text-muted">
                <Spinner className="h-5 w-5 text-primary" /> Loading timesheets…
              </span>
            </StateRow>
          ) : error ? (
            <StateRow>
              <span className="text-sm text-red-600">{error}</span>
            </StateRow>
          ) : sorted.length === 0 ? (
            <StateRow>
              <span className="text-sm text-muted">No timesheets match your filters.</span>
            </StateRow>
          ) : (
            sorted.map((week) => (
              <tr key={week.id} className="border-t border-line transition-colors hover:bg-gray-50/60">
                <td className="px-6 py-4 text-sm font-medium text-ink">{week.weekNumber}</td>
                <td className="px-6 py-4 text-sm text-body">
                  {formatWeekRange(week.startDate, week.endDate)}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={week.status} />
                </td>
                <td className="px-6 py-4 text-right">
                  <ActionLink weekId={week.id} status={week.status} />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function SortableHeader({
  label,
  active,
  dir,
  onClick,
}: {
  label: string;
  active: boolean;
  dir: "asc" | "desc";
  onClick: () => void;
}) {
  return (
    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-muted">
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
      >
        {label}
        <SortIcon
          className={cn(
            "h-3.5 w-3.5 transition-transform",
            active ? "text-ink" : "text-faint",
            active && dir === "asc" && "rotate-180",
          )}
        />
      </button>
    </th>
  );
}

function StateRow({ children }: { children: React.ReactNode }) {
  return (
    <tr>
      <td colSpan={4} className="px-6 py-14 text-center">
        {children}
      </td>
    </tr>
  );
}
