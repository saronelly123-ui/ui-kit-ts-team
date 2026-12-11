import type { ReactNode } from "react";

export type ListProps<T> = {
  /** Collection of values to render. */
  items: readonly T[];
  /** Stable unique key for each item. */
  getKey: (item: T) => string | number;
  /** Render function receives a correctly inferred item type. */
  renderItem: (item: T, index: number) => ReactNode;
  emptyMessage?: string;
  className?: string;
};

export function List<T>({ items, getKey, renderItem, emptyMessage = "No items to display.", className }: ListProps<T>) {
  if (items.length === 0) {
    return <p className="text-sm text-slate-400">{emptyMessage}</p>;
  }
  return (
    <ul className={className ?? "space-y-2"}>
      {items.map((item, index) => <li key={getKey(item)}>{renderItem(item, index)}</li>)}
    </ul>
  );
}
