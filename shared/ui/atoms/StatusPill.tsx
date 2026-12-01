import type { ReactNode } from "react";

export function StatusPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-[2.875rem] items-center gap-3 rounded-full border-2 border-border px-6 text-body font-medium text-foreground">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
      {children}
    </span>
  );
}
