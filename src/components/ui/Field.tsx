import { InfoIcon } from "@/components/icons";

interface FieldProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  /** Tooltip text shown via an info icon next to the label. */
  info?: string;
  /** Helper text shown below the field when there's no error. */
  hint?: string;
  error?: string;
  children: React.ReactNode;
}

/** Label + control + hint/error wrapper used across the forms. */
export function Field({
  label,
  htmlFor,
  required,
  info,
  hint,
  error,
  children,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 flex items-center gap-1 text-sm font-medium text-ink"
      >
        <span>
          {label}
          {required && <span className="text-ink"> *</span>}
        </span>
        {info && (
          <span title={info} className="inline-flex cursor-help text-faint">
            <InfoIcon className="h-3.5 w-3.5" />
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-faint">{hint}</p>}
      {error && (
        <p className="mt-1 text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
