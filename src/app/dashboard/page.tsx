"use client";

import { useMemo, useState } from "react";
import { Filters } from "@/components/dashboard/Filters";
import { Pagination } from "@/components/dashboard/Pagination";
import { PerPageSelect } from "@/components/dashboard/PerPageSelect";
import { TimesheetTable } from "@/components/dashboard/TimesheetTable";
import { DATE_RANGE_OPTIONS } from "@/constants";
import { useTimesheets } from "@/hooks/useTimesheets";

export default function DashboardPage() {
  const [status, setStatus] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);

  // Map the selected preset to an inclusive [from, to] range for the query.
  const range = useMemo(
    () => DATE_RANGE_OPTIONS.find((o) => o.value === dateRange) ?? DATE_RANGE_OPTIONS[0],
    [dateRange],
  );

  const { data, loading, error } = useTimesheets({
    status,
    from: range.from,
    to: range.to,
    page,
    perPage,
  });

  // Filters always reset back to the first page.
  function handleStatusChange(value: string) {
    setStatus(value);
    setPage(1);
  }
  function handleDateRangeChange(value: string) {
    setDateRange(value);
    setPage(1);
  }
  function handlePerPageChange(value: number) {
    setPerPage(value);
    setPage(1);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <section className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6">
        <h1 className="text-xl font-bold text-ink">Your Timesheets</h1>

        <div className="mt-5">
          <Filters
            status={status}
            dateRange={dateRange}
            onStatusChange={handleStatusChange}
            onDateRangeChange={handleDateRangeChange}
          />
        </div>

        <div className="mt-5">
          <TimesheetTable weeks={data?.data ?? []} loading={loading} error={error} />
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <PerPageSelect value={perPage} onChange={handlePerPageChange} />
          <Pagination
            page={data?.page ?? page}
            totalPages={data?.totalPages ?? 1}
            onChange={setPage}
          />
        </div>
      </section>
    </div>
  );
}
