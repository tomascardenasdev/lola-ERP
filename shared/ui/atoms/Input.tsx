import type { InputHTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@/shared/lib/cn";

export type FieldTone = "raised" | "sunken";

export const fieldShellClass =
  "flex items-center gap-3 rounded-lg px-[1.125rem] text-body text-foreground focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring";

export const fieldToneClass: Record<FieldTone, string> = {
  raised: "bg-surface-raised",
  sunken: "bg-surface",
};

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  tone?: FieldTone;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  /** Applied to the outer shell (the visible box). */
  shellClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

/** Text input inside a styled shell that can hold leading/trailing adornments. */
export function Input({
  tone = "sunken",
  startAdornment,
  endAdornment,
  shellClassName,
  className,
  ref,
  ...rest
}: InputProps) {
  return (
    <div className={cn(fieldShellClass, fieldToneClass[tone], "h-[2.875rem]", shellClassName)}>
      {startAdornment ? <span className="shrink-0 text-muted">{startAdornment}</span> : null}
      <input
        ref={ref}
        className={cn(
          "min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-muted-subtle",
          className,
        )}
        {...rest}
      />
      {endAdornment ? <span className="shrink-0 text-muted">{endAdornment}</span> : null}
    </div>
  );
}
