import type { ComponentPropsWithRef, ElementType, ReactNode } from "react";
import clsx from "clsx";

type CardOwnProps<E extends ElementType> = {
  /** HTML element or React component used as the rendered root. */
  as?: E;
  /** Internal spacing of the card. */
  padding?: "none" | "md" | "lg";
  children: ReactNode;
  className?: string;
};

export type CardProps<E extends ElementType = "div"> = CardOwnProps<E> &
  Omit<ComponentPropsWithRef<E>, keyof CardOwnProps<E>>;

const PADDINGS = {
  none: "",
  md: "p-5",
  lg: "p-8",
} satisfies Record<NonNullable<CardOwnProps<"div">["padding"]>, string>;

/**
 * Polymorphic card. The `as` prop selects the native element and its valid props.
 * React 19 allows `ref` to be passed as a regular component prop.
 */
export function Card<E extends ElementType = "div">({
  as,
  padding = "md",
  children,
  className,
  ...rest
}: CardProps<E>) {
  const Component = as ?? "div";
  return (
    <Component className={clsx("rounded-2xl border border-slate-700 bg-slate-900/80 shadow-xl shadow-black/10", PADDINGS[padding], className)} {...rest}>
      {children}
    </Component>
  );
}
