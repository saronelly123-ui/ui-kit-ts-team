import { useId } from "react";

export type SelectProps<T> = {
  /** Accessible label for the native select. */
  label: string;
  options: readonly T[];
  value: T | null;
  onChange: (value: T) => void;
  getLabel: (option: T) => string;
  getKey: (option: T) => string | number;
  className?: string;
};

export function Select<T>({ label, options, value, onChange, getLabel, getKey, className }: SelectProps<T>) {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-200">{label}</label>
      <select
        id={id}
        value={value === null ? "" : String(getKey(value))}
        onChange={(event) => {
          const next = options.find((option) => String(getKey(option)) === event.target.value);
          if (next !== undefined) onChange(next);
        }}
        className={["w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-white", className].filter(Boolean).join(" ")}
      >
        <option value="" disabled>Choose…</option>
        {options.map((option) => (
          <option key={getKey(option)} value={String(getKey(option))}>{getLabel(option)}</option>
        ))}
      </select>
    </div>
  );
}
