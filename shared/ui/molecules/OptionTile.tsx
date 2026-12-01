"use client";

import Link from "next/link";
import { cn } from "@/shared/lib/cn";

export interface OptionTileProps {
  href: string;
  index: number;
  label: string;
  active?: boolean;
  /** Section not available yet: greyed out and not navigable. */
  disabled?: boolean;
  /** Called when the tile is hovered or focused. */
  onHighlight?: () => void;
  className?: string;
}

const TILE_BASE =
  "flex aspect-[136/123] w-full flex-col sm:aspect-auto sm:h-[7.6875rem] sm:w-tile items-center rounded-md border px-2.5 pt-[1.1875rem] text-center transition-colors";

/** Numbered menu tile. The active state is the accent-bordered highlighted look. */
export function OptionTile({
  href,
  index,
  label,
  active,
  disabled,
  onHighlight,
  className,
}: OptionTileProps) {
  const content = (
    <>
      <span className="text-title font-bold sm:text-display">{index}</span>
      <span className="mt-1 text-body font-semibold">{label}</span>
    </>
  );

  if (disabled) {
    return (
      <div
        aria-disabled="true"
        onMouseEnter={onHighlight}
        className={cn(
          TILE_BASE,
          "cursor-not-allowed bg-surface text-muted-subtle",
          active ? "border-border" : "border-transparent",
          className,
        )}
      >
        {content}
        <span className="sr-only">(todavía no disponible)</span>
      </div>
    );
  }

  return (
    <Link
      href={href}
      onMouseEnter={onHighlight}
      onFocus={onHighlight}
      className={cn(
        TILE_BASE,
        "bg-surface-elevated",
        active ? "border-accent text-accent" : "border-transparent text-foreground-strong",
        className,
      )}
    >
      {content}
    </Link>
  );
}
