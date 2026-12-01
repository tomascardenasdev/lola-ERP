"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/shared/lib/cn";

export interface TabItem<T extends string> {
  value: T;
  label: string;
  count?: number;
}

export interface TabsProps<T extends string> {
  items: TabItem<T>[];
  value: T;
  onValueChange: (value: T) => void;
  /** id of the element (tabpanel) controlled by the selected tab. */
  panelId: string;
  "aria-label": string;
}

/** Accessible tab list (roving tabindex, arrow keys, Home/End). */
export function Tabs<T extends string>({
  items,
  value,
  onValueChange,
  panelId,
  "aria-label": ariaLabel,
}: TabsProps<T>) {
  const listRef = useRef<HTMLDivElement>(null);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = items.findIndex((item) => item.value === value);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % items.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else return;
    event.preventDefault();
    onValueChange(items[next].value);
    listRef.current?.querySelectorAll<HTMLElement>("[role=tab]")[next]?.focus();
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className="inline-flex max-w-full gap-1 rounded-xl bg-surface p-[0.3125rem]"
    >
      {items.map((item) => {
        const selected = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={panelId}
            tabIndex={selected ? 0 : -1}
            onClick={() => onValueChange(item.value)}
            className={cn(
              "inline-flex h-[1.9375rem] items-center gap-1 rounded-md px-3 text-small font-semibold transition-colors sm:px-[1.125rem]",
              selected
                ? "bg-surface-control text-foreground-strong"
                : "text-muted hover:text-foreground-strong",
            )}
          >
            {item.label}
            {item.count !== undefined ? (
              <span className="text-[0.625rem] font-medium text-accent">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
