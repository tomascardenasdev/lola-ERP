import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { fieldToneClass, type FieldTone } from "./Input";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children" | "size"> {
  options: SelectOption[];
  /** Disabled, empty option shown while nothing is selected. */
  placeholder?: string;
  tone?: FieldTone | "control";
  shellClassName?: string;
}

const toneClass = {
  ...fieldToneClass,
  control: "bg-surface-control",
};

/** Native select with the design's chevron. Keeps full keyboard/screen-reader support. */
export function Select({
  options,
  placeholder,
  tone = "sunken",
  shellClassName,
  className,
  ...rest
}: SelectProps) {
  return (
    <div
      className={cn(
        "relative flex h-[2.875rem] items-center rounded-lg text-body text-foreground focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring",
        toneClass[tone],
        shellClassName,
      )}
    >
      <select
        className={cn(
          "h-full w-full cursor-pointer appearance-none rounded-lg bg-transparent py-2 pl-[1.125rem] pr-10 outline-none invalid:text-muted-subtle",
          className,
        )}
        {...rest}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-surface-overlay text-foreground"
          >
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-4 size-[1.125rem] text-muted"
      />
    </div>
  );
}
