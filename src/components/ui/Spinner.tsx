import type { ComponentPropsWithoutRef } from "react";
import clsx from "clsx";

export type SpinnerProps = Omit<ComponentPropsWithoutRef<"span">, "aria-label"> & {
  /** Accessible name announced by assistive technology. */
  label?: string;
  size?: "sm" | "md" | "lg";
};

const SIZES = {
  sm: "h-4 w-4 border-2",
  md: "h-6 w-6 border-[3px]",
  lg: "h-8 w-8 border-4",
} satisfies Record<NonNullable<SpinnerProps["size"]>, string>;

export function Spinner({ label = "Loading", size = "md", className, ...rest }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={clsx("inline-block animate-spin rounded-full border-current border-r-transparent", SIZES[size], className)}
      {...rest}
    />
  );
}
