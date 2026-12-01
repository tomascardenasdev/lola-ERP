import { DashboardShell } from "@/shared/layout/DashboardShell";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return <DashboardShell>{children}</DashboardShell>;
}
