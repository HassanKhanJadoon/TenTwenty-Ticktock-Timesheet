"use client";

import { Select } from "@/components/ui/Select";
import { PER_PAGE_OPTIONS } from "@/constants";

interface PerPageSelectProps {
  value: number;
  onChange: (value: number) => void;
}

export function PerPageSelect({ value, onChange }: PerPageSelectProps) {
  const options = PER_PAGE_OPTIONS.map((n) => ({
    label: `${n} per page`,
    value: String(n),
  }));

  return (
    <div className="w-36">
      <Select
        aria-label="Rows per page"
        options={options}
        value={String(value)}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}
