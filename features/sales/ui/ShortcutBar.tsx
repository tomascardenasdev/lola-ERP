"use client";

import { cn } from "@/shared/lib/cn";

export interface ShortcutItem {
  key: string;
  label: string;
  onActivate: () => void;
  disabled?: boolean;
}

export interface ShortcutBarProps {
  items: ShortcutItem[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  describedById?: string;
}

/** Function-key action bar (F2 Buscar / F4 Confirmar / F12 Descartar). */
export function ShortcutBar({
  items,
  activeIndex,
  onActiveIndexChange,
  describedById,
}: ShortcutBarProps) {
  return (
    <div role="toolbar" aria-label="Atajos de teclado" className="flex justify-around rounded-xl bg-surface">
      {items.map((item, index) => {
        const active = index === activeIndex;
        return (
          <button
            key={item.key}
            type="button"
            disabled={item.disabled}
            aria-keyshortcuts={item.key}
            aria-describedby={active ? describedById : undefined}
            onClick={item.onActivate}
            onMouseEnter={() => onActiveIndexChange(index)}
            onFocus={() => onActiveIndexChange(index)}
            className={cn(
              "flex h-[3.5625rem] items-center gap-3 border-b-2 px-3 text-nav md:px-8 transition-colors disabled:cursor-not-allowed disabled:opacity-50",
              active ? "border-accent text-accent" : "border-transparent text-foreground",
            )}
          >
            <span className="hidden md:inline">{item.key}</span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
