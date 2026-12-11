import { forwardRef, useId, type ComponentPropsWithoutRef } from "react";
import clsx from "clsx";

export type InputProps = Omit<ComponentPropsWithoutRef<"input">, "size"> & {
  /** Visible label associated with the input. Required for accessibility. */
  label: string;
  hint?: string;
  error?: string;
  hideLabel?: boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, hideLabel = false, id, className, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = clsx(hint && `${inputId}-hint`, error && `${inputId}-error`) || undefined;

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className={clsx("block text-sm font-medium text-slate-200", hideLabel && "sr-only")}>{label}</label>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={clsx("w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20", className)}
        {...rest}
      />
      {hint && !error && <p id={`${inputId}-hint`} className="text-xs text-slate-400">{hint}</p>}
      {error && <p id={`${inputId}-error`} className="text-xs text-rose-300">{error}</p>}
    </div>
  );
});
