import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, invalid, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink shadow-sm transition-colors placeholder:text-faint focus:outline-none focus:ring-2",
        invalid
          ? "border-red-400 focus:border-red-400 focus:ring-red-200"
          : "border-line-strong focus:border-primary focus:ring-primary/20",
        className,
      )}
      {...props}
    />
  );
});
