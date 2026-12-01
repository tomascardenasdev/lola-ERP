"use client";

import { cn } from "@/shared/lib/cn";

export interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "aria-label"?: string;
}

export function Switch({ checked, onCheckedChange, ...aria }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "relative inline-flex h-7 w-[3.0625rem] shrink-0 items-center rounded-full transition-colors",
        checked ? "bg-switch-track" : "bg-surface-selected",
      )}
      {...aria}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute size-[1.375rem] rounded-full bg-switch-thumb transition-transform",
          checked ? "translate-x-[1.5625rem]" : "translate-x-1",
        )}
      />
    </button>
  );
}
