import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type IconButtonVariant = "accent" | "ghost" | "control";

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "children"> {
  /** Required: icon-only buttons need an accessible name. */
  "aria-label": string;
  icon: ReactNode;
  variant?: IconButtonVariant;
}

const variants: Record<IconButtonVariant, string> = {
  accent:
    "size-[2.4375rem] rounded-full bg-accent text-accent-foreground hover:bg-accent-subtle",
  ghost: "size-9 rounded-md text-muted hover:text-foreground-strong",
  control:
    "size-12 rounded-lg bg-surface-control text-muted hover:text-foreground-strong",
};

export function IconButton({
  icon,
  variant = "ghost",
  className,
  type = "button",
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center transition-colors disabled:cursor-not-allowed disabled:opacity-40",
        variants[variant],
        className,
      )}
      {...rest}
    >
      <span aria-hidden="true" className="inline-flex">
        {icon}
      </span>
    </button>
  );
}
