"use client";

import { cn } from "@/shared/lib/cn";

export interface ChipOption<T extends string> {
  value: T;
  label: string;
}

export interface ChipGroupProps<T extends string> {
  options: ChipOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  "aria-labelledby": string;
}

/** Single-select filter chips (toggle buttons with aria-pressed). */
export function ChipGroup<T extends string>({
  options,
  value,
  onValueChange,
  "aria-labelledby": labelledBy,
}: ChipGroupProps<T>) {
  return (
    <div role="group" aria-labelledby={labelledBy} className="flex flex-wrap gap-2.5">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onValueChange(option.value)}
            className={cn(
              "h-11 rounded-lg border px-4 text-body font-medium transition-colors",
              selected
                ? "border-accent bg-surface-control text-accent"
                : "border-transparent bg-surface-control text-foreground-strong hover:border-border-strong",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
