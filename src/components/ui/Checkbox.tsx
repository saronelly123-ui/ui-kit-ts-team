import { forwardRef, useId, type ComponentPropsWithoutRef } from "react";
import clsx from "clsx";

export type CheckboxProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & {
  /** Text label displayed next to the checkbox. */
  label: string;
  hint?: string;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, hint, id, className, ...rest },
  ref,
) {
  const autoId = useId();
  const checkboxId = id ?? autoId;
  return (
    <div className="space-y-1">
      <label htmlFor={checkboxId} className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-200">
        <input
          ref={ref}
          id={checkboxId}
          type="checkbox"
          className={clsx("h-4 w-4 rounded border-slate-500 accent-cyan-400", className)}
          {...rest}
        />
        {label}
      </label>
      {hint && <p className="pl-6 text-xs text-slate-400">{hint}</p>}
    </div>
  );
});
