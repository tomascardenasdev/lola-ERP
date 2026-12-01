import { cn } from "@/shared/lib/cn";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const pageButtonClass =
  "inline-flex h-[2.125rem] min-w-[2.125rem] items-center justify-center rounded-md px-2 text-nav transition-colors disabled:cursor-not-allowed disabled:opacity-40";

/** Anterior / 1 2 3 / Siguiente pager. */
export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: Math.max(totalPages, 1) }, (_, index) => index + 1);
  return (
    <nav aria-label="Paginación" className="flex flex-wrap items-center justify-center gap-2 text-muted">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={cn(pageButtonClass, "hover:text-foreground-strong")}
      >
        Anterior
      </button>
      {pages.map((number) => (
        <button
          key={number}
          type="button"
          aria-current={number === page ? "page" : undefined}
          onClick={() => onPageChange(number)}
          className={cn(
            pageButtonClass,
            number === page
              ? "bg-surface-elevated font-bold text-foreground-strong"
              : "hover:text-foreground-strong",
          )}
        >
          {number}
        </button>
      ))}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className={cn(pageButtonClass, "hover:text-foreground-strong")}
      >
        Siguiente
      </button>
    </nav>
  );
}
