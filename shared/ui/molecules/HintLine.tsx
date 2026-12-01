import type { ReactNode } from "react";

/** Bulleted one-line description shown under menus and shortcut bars. */
export function HintLine({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <p id={id} className="flex items-center gap-3 text-nav text-muted">
      <span aria-hidden="true">•</span>
      {children}
    </p>
  );
}
