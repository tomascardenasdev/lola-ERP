import type { ReactNode } from "react";
import { MobileNav } from "./MobileNav";
import { Sidebar } from "./Sidebar";
import { MOCK_CURRENT_USER } from "./current-user";

/**
 * From lg: fixed sidebar (271px) + body. Below lg: top bar + off-canvas drawer.
 * Pages render their own PageHeader.
 */
export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen lg:flex">
      <MobileNav user={MOCK_CURRENT_USER} />
      <aside className="sticky top-0 hidden h-screen w-sidebar shrink-0 lg:block">
        <Sidebar user={MOCK_CURRENT_USER} />
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
