"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Avatar } from "@/shared/ui/atoms/Avatar";
import { cn } from "@/shared/lib/cn";
import { NAV_ITEMS } from "./navigation";
import type { CurrentUser } from "./current-user";

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar({ user }: { user: CurrentUser }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-[7.25rem] flex-col items-center justify-center">
        <Link href="/ventas" className="flex flex-col items-center">
          <p className="font-script text-logo leading-none text-foreground">
            Lola
          </p>
          <p className="-mt-1 text-[.9rem] tracking-wide text-foreground">
            Centro de Estética
          </p>
        </Link>
      </div>

      <nav
        aria-label="Principal"
        className="min-h-0 flex-1 overflow-y-auto p-6"
      >
        <ul className="flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-[2.875rem] items-center rounded-md px-4 text-nav transition-colors",
                    active
                      ? "bg-surface-elevated text-foreground"
                      : "text-muted hover:text-foreground-strong",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex h-[5.9375rem] items-center gap-3 px-6">
        <Avatar name={user.name} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-nav text-foreground">{user.name}</p>
          <p className="truncate text-nav text-muted">{user.roleLabel}</p>
        </div>
        <ChevronRight
          aria-hidden="true"
          className="size-5 shrink-0 text-foreground"
        />
      </div>
    </div>
  );
}
