import type { HTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";

/** Dark panel used for toolbars, summaries and list containers. */
export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-xl bg-surface", className)} {...rest} />;
}
