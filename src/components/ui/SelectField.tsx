import { forwardRef, useId, type ComponentPropsWithoutRef } from "react";
import clsx from "clsx";

export type SelectFieldProps = ComponentPropsWithoutRef<"select"> & {
  /** Visible label associated with the select. */
  label: string;
  hint?: string;
  error?: string;
};

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(function SelectField(
  { label, hint, error, id, className, children, ...rest },
  ref,
) {
  const autoId = useId();
  const selectId = id ?? autoId;
  const describedBy = clsx(hint && `${selectId}-hint`, error && `${selectId}-error`) || undefined;
  return (
    <div className="space-y-1.5">
      <label htmlFor={selectId} className="block text-sm font-medium text-slate-200">{label}</label>
      <select
        ref={ref}
        id={selectId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={clsx("w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400", className)}
        {...rest}
      >
        {children}
      </select>
      {hint && !error && <p id={`${selectId}-hint`} className="text-xs text-slate-400">{hint}</p>}
      {error && <p id={`${selectId}-error`} className="text-xs text-rose-300">{error}</p>}
    </div>
  );
});
