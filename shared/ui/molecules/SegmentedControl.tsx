"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
}

export interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}

/** Radio group rendered as a segmented control (native radios: arrow keys come for free). */
export function SegmentedControl<T extends string>({
  options,
  value,
  onValueChange,
  ...aria
}: SegmentedControlProps<T>) {
  const name = useId();
  return (
    <div role="radiogroup" className="flex rounded-lg bg-surface p-[0.3125rem]" {...aria}>
      {options.map((option) => (
        <label
          key={option.value}
          className={cn(
            "flex h-[2.4375rem] flex-1 cursor-pointer items-center justify-center gap-2 rounded-md text-body font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-ring",
            value === option.value
              ? "bg-surface-selected text-foreground-strong"
              : "text-muted hover:text-foreground-strong",
          )}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onValueChange(option.value)}
            className="sr-only"
          />
          {option.icon ? (
            <span aria-hidden="true" className="inline-flex">
              {option.icon}
            </span>
          ) : null}
          {option.label}
        </label>
      ))}
    </div>
  );
}
