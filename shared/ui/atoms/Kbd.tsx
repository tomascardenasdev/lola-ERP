import type { ReactNode } from "react";

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="hidden h-6 min-w-10 items-center justify-center rounded-sm md:inline-flex border border-border-strong px-2 font-sans text-caption text-muted">
      {children}
    </kbd>
  );
}
