import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type ButtonVariant = "primary" | "ghost";
type ButtonSize = "md" | "xl";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  fullWidth?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-subtle text-accent-foreground font-semibold hover:bg-accent disabled:hover:bg-accent-subtle",
  ghost: "text-muted font-medium hover:text-foreground-strong",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-10 px-5 text-body rounded-md gap-2",
  xl: "h-[4.375rem] px-6 text-heading rounded-md gap-3 font-medium",
};

export function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  fullWidth,
  className,
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className,
      )}
      {...rest}
    >
      {leftIcon ? (
        <span aria-hidden="true" className="inline-flex">
          {leftIcon}
        </span>
      ) : null}
      {children}
    </button>
  );
}
