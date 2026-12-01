import type {
  HTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/shared/lib/cn";

type Align = "left" | "center" | "right";

const alignClass: Record<Align, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

/** Rounded bordered frame holding a table and an optional footer. */
export function TableFrame({
  children,
  footer,
}: {
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div tabIndex={0} className="overflow-x-auto">
        {children}
      </div>
      {footer ? <div className="px-4 py-5 sm:px-8">{footer}</div> : null}
    </div>
  );
}

export function Table({ className, ...rest }: HTMLAttributes<HTMLTableElement>) {
  return <table className={cn("w-full table-fixed border-collapse", className)} {...rest} />;
}

export function TableHead({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={cn("bg-surface", className)} {...rest} />;
}

export function TableBody({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={className} {...rest} />;
}

export function TableRow({ className, ...rest }: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn("border-b border-border/40 odd:bg-surface-raised even:bg-surface-raised/80", className)}
      {...rest}
    />
  );
}

export function TableHeaderCell({
  align = "left",
  className,
  ...rest
}: ThHTMLAttributes<HTMLTableCellElement> & { align?: Align }) {
  return (
    <th
      scope="col"
      className={cn(
        "h-12 px-2.5 text-small font-medium uppercase text-muted-subtle",
        alignClass[align],
        className,
      )}
      {...rest}
    />
  );
}

export function TableCell({
  align = "left",
  className,
  ...rest
}: TdHTMLAttributes<HTMLTableCellElement> & { align?: Align }) {
  return (
    <td
      className={cn("h-[4.375rem] px-2.5 text-body text-foreground", alignClass[align], className)}
      {...rest}
    />
  );
}

/** Footer content: result summary on the left, pager centered (stacked on small screens). */
export function TableFooter({ summary, pagination }: { summary: ReactNode; pagination: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
      <p className="text-nav font-semibold text-muted-subtle">{summary}</p>
      {pagination}
      <span className="hidden sm:block" />
    </div>
  );
}
