"use client";

import { getPaginationItems } from "@/lib/pagination";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

const BASE_BUTTON =
  "inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-3 text-sm transition-colors";

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const items = getPaginationItems(page, totalPages);

  return (
    <nav className="flex items-center gap-1.5" aria-label="Pagination">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className={cn(
          BASE_BUTTON,
          "border-line-strong text-body hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white",
        )}
      >
        Previous
      </button>

      {items.map((item, index) =>
        item === "ellipsis" ? (
          <span key={`ellipsis-${index}`} className="px-1.5 text-sm text-muted">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={item === page ? "page" : undefined}
            className={cn(
              BASE_BUTTON,
              item === page
                ? "border-primary bg-primary text-white"
                : "border-line-strong text-body hover:bg-gray-50",
            )}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        className={cn(
          BASE_BUTTON,
          "border-line-strong text-body hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white",
        )}
      >
        Next
      </button>
    </nav>
  );
}
