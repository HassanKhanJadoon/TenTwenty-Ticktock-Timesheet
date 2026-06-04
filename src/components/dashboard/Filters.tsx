"use client";

import { Select } from "@/components/ui/Select";
import { DATE_RANGE_OPTIONS, STATUS_FILTER_OPTIONS } from "@/constants";

interface FiltersProps {
  status: string;
  dateRange: string;
  onStatusChange: (value: string) => void;
  onDateRangeChange: (value: string) => void;
}

export function Filters({
  status,
  dateRange,
  onStatusChange,
  onDateRangeChange,
}: FiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <div className="w-full sm:w-48">
        <Select
          aria-label="Filter by date range"
          options={DATE_RANGE_OPTIONS.map((o) => ({ label: o.label, value: o.value }))}
          value={dateRange}
          onChange={(event) => onDateRangeChange(event.target.value)}
        />
      </div>
      <div className="w-full sm:w-44">
        <Select
          aria-label="Filter by status"
          options={STATUS_FILTER_OPTIONS}
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
        />
      </div>
    </div>
  );
}
