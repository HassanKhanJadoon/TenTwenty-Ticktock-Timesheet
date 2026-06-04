"use client";

import { cn } from "@/lib/utils";
import { MinusIcon, PlusIcon } from "@/components/icons";

interface NumberStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  id?: string;
  invalid?: boolean;
}

/** "[ − ] 12 [ + ]" stepper used for the Hours field. */
export function NumberStepper({
  value,
  onChange,
  min = 0,
  max = 24,
  id,
  invalid,
}: NumberStepperProps) {
  const clamp = (next: number) => Math.min(max, Math.max(min, next));

  const stepButton =
    "flex h-9 w-9 items-center justify-center rounded-md border border-line-strong text-muted transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        aria-label="Decrease hours"
        className={stepButton}
        onClick={() => onChange(clamp(value - 1))}
        disabled={value <= min}
      >
        <MinusIcon className="h-4 w-4" />
      </button>

      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={Number.isNaN(value) ? "" : value}
        onChange={(event) => onChange(clamp(Number(event.target.value)))}
        aria-invalid={invalid || undefined}
        className={cn(
          "h-9 w-14 rounded-md border bg-white text-center text-sm text-ink shadow-sm focus:outline-none focus:ring-2 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
          invalid
            ? "border-red-400 focus:ring-red-200"
            : "border-line-strong focus:border-primary focus:ring-primary/20",
        )}
      />

      <button
        type="button"
        aria-label="Increase hours"
        className={stepButton}
        onClick={() => onChange(clamp(value + 1))}
        disabled={value >= max}
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
