import type { ReactNode } from "react";
import clsx from "clsx";

type AlertBase = {
  title?: string;
  children: ReactNode;
  className?: string;
};

export type AlertProps =
  | (AlertBase & { type: "info" | "success" | "warning"; onClose?: () => void; onRetry?: never })
  | (AlertBase & { type: "error"; onRetry?: () => void; onClose?: () => void });

const STYLES = {
  info: "border-sky-500/40 bg-sky-500/10 text-sky-100",
  success: "border-emerald-500/40 bg-emerald-500/10 text-emerald-100",
  warning: "border-amber-500/40 bg-amber-500/10 text-amber-100",
  error: "border-rose-500/40 bg-rose-500/10 text-rose-100",
} satisfies Record<AlertProps["type"], string>;

export function Alert(props: AlertProps) {
  const { type, title, children, className, onClose } = props;
  return (
    <div role={type === "error" ? "alert" : "status"} className={clsx("flex items-start justify-between gap-4 rounded-xl border p-4", STYLES[type], className)}>
      <div>
        {title && <h3 className="mb-1 font-semibold">{title}</h3>}
        <div className="text-sm leading-6">{children}</div>
        {type === "error" && props.onRetry && (
          <button type="button" onClick={props.onRetry} className="mt-3 text-sm font-semibold underline underline-offset-4">Try again</button>
        )}
      </div>
      {onClose && <button type="button" onClick={onClose} aria-label="Dismiss alert" className="rounded px-2 hover:bg-white/10">×</button>}
    </div>
  );
}
