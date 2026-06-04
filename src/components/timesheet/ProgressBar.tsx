interface ProgressBarProps {
  value: number;
  target: number;
}

/** "20/40 hrs" with an orange fill bar — shown top-right of the week view. */
export function ProgressBar({ value, target }: ProgressBarProps) {
  const pct = target > 0 ? Math.min(100, Math.round((value / target) * 100)) : 0;

  return (
    <div className="w-40 shrink-0 sm:w-44">
      <div className="flex items-end justify-between">
        <span className="text-sm font-semibold text-ink">
          {value}/{target} hrs
        </span>
        <span className="text-xs text-muted">100%</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-line">
        <div
          className="h-full rounded-full bg-progress transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
