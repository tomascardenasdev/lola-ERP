"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export interface FieldProps {
  label: string;
  required?: boolean;
  /** Small right-aligned note next to the label, e.g. "AUTO". */
  hint?: string;
  className?: string;
  /** Receives the generated id to wire the label to the control. */
  children: (controlId: string) => ReactNode;
}

/** Label + required marker + optional hint wrapped around a form control. */
export function Field({ label, required, hint, className, children }: FieldProps) {
  const controlId = useId();
  return (
    <div className={cn("flex min-w-0 flex-col gap-[0.4375rem]", className)}>
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={controlId}
          className="inline-flex items-center gap-1.5 text-body font-medium uppercase text-muted"
        >
          {label}
          {required ? (
            <span aria-hidden="true" className="text-foreground">
              •
            </span>
          ) : null}
        </label>
        {hint ? (
          <span className="text-caption font-medium uppercase text-muted-subtle">{hint}</span>
        ) : null}
      </div>
      {children(controlId)}
    </div>
  );
}
