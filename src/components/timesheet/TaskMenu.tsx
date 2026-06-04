"use client";

import { useRef, useState } from "react";
import { EllipsisIcon } from "@/components/icons";
import { useClickOutside } from "@/hooks/useClickOutside";

interface TaskMenuProps {
  onEdit: () => void;
  onDelete: () => void;
}

/** The "⋯" overflow menu on a task row → Edit / Delete. */
export function TaskMenu({ onEdit, onDelete }: TaskMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false), open);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-label="Task actions"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="rounded-md p-1.5 text-muted transition-colors hover:bg-gray-100 hover:text-ink"
      >
        <EllipsisIcon className="h-4 w-4" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-20 mt-1 w-32 overflow-hidden rounded-lg border border-line bg-white py-1 shadow-lg"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onEdit();
            }}
            className="block w-full px-4 py-2 text-left text-sm text-body transition-colors hover:bg-gray-50"
          >
            Edit
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
            className="block w-full px-4 py-2 text-left text-sm text-red-600 transition-colors hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
