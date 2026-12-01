import { cn } from "@/shared/lib/cn";

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Circular avatar showing the initials of `name`. */
export function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-avatar text-heading font-bold text-muted-subtle",
        className,
      )}
    >
      {getInitials(name)}
    </span>
  );
}
