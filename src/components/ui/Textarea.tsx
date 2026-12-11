import { forwardRef, useId, type ComponentPropsWithoutRef } from "react";
import clsx from "clsx";

export type TextareaProps = ComponentPropsWithoutRef<"textarea"> & {
  /** Visible label associated with the textarea. */
  label: string;
  hint?: string;
  error?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, id, className, ...rest },
  ref,
) {
  const autoId = useId();
  const textareaId = id ?? autoId;
  const describedBy = clsx(hint && `${textareaId}-hint`, error && `${textareaId}-error`) || undefined;
  return (
    <div className="space-y-1.5">
      <label htmlFor={textareaId} className="block text-sm font-medium text-slate-200">{label}</label>
      <textarea
        ref={ref}
        id={textareaId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={clsx("w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400", className)}
        {...rest}
      />
      {hint && !error && <p id={`${textareaId}-hint`} className="text-xs text-slate-400">{hint}</p>}
      {error && <p id={`${textareaId}-error`} className="text-xs text-rose-300">{error}</p>}
    </div>
  );
});
