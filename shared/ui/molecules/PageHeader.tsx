import type { ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem } from "./Breadcrumb";

export interface PageHeaderProps {
  title: string;
  breadcrumb?: BreadcrumbItem[];
  /** Right-aligned slot (e.g. a status pill). */
  actions?: ReactNode;
}

export function PageHeader({ title, breadcrumb, actions }: PageHeaderProps) {
  return (
    <header className="flex min-h-header flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-4">
      <div className="flex min-w-0 flex-col gap-0.5">
        {breadcrumb ? <Breadcrumb items={breadcrumb} /> : null}
        <h1 className="text-heading font-semibold text-foreground sm:text-title">{title}</h1>
      </div>
      {actions ? <div className="max-w-full shrink-0">{actions}</div> : null}
    </header>
  );
}
