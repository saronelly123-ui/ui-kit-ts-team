import { createContext, useContext, useId, useState, type ReactNode } from "react";
import clsx from "clsx";

type TabsContextValue = {
  active: string;
  setActive: (id: string) => void;
  baseId: string;
};

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs(): TabsContextValue {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("Tabs compound components must be rendered inside <Tabs>.");
  }
  return context;
}

export type TabsProps = {
  defaultValue: string;
  children: ReactNode;
  className?: string;
};

export function Tabs({ defaultValue, children, className }: TabsProps) {
  const [active, setActive] = useState(defaultValue);
  const baseId = useId();
  return (
    <TabsContext.Provider value={{ active, setActive, baseId }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
}

export type TabListProps = {
  children: ReactNode;
  label: string;
  className?: string;
};

export function TabList({ children, label, className }: TabListProps) {
  return <div role="tablist" aria-label={label} className={clsx("flex flex-wrap gap-1 border-b border-slate-700", className)}>{children}</div>;
}

export type TabProps = {
  value: string;
  children: ReactNode;
  className?: string;
};

export function Tab({ value, children, className }: TabProps) {
  const { active, setActive, baseId } = useTabs();
  const selected = active === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={selected}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={selected ? 0 : -1}
      onClick={() => setActive(value)}
      className={clsx("rounded-t-lg px-4 py-2 text-sm font-medium transition", selected ? "border-b-2 border-cyan-400 text-cyan-300" : "text-slate-400 hover:text-white", className)}
    >
      {children}
    </button>
  );
}

export type TabPanelProps = {
  value: string;
  children: ReactNode;
  className?: string;
};

export function TabPanel({ value, children, className }: TabPanelProps) {
  const { active, baseId } = useTabs();
  if (active !== value) return null;
  return <div role="tabpanel" id={`${baseId}-panel-${value}`} aria-labelledby={`${baseId}-tab-${value}`} className={clsx("py-4 text-sm leading-6 text-slate-300", className)}>{children}</div>;
}
