"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { HintLine } from "./HintLine";
import { OptionTile } from "./OptionTile";

export interface TileMenuItem {
  href: string;
  label: string;
  /** Shown under the tiles while this tile is highlighted. */
  description?: string;
  /** Section not available yet: rendered greyed out and skipped by shortcuts. */
  disabled?: boolean;
}

const UNAVAILABLE_HINT = "Esta sección todavía no está disponible.";

/**
 * Row of numbered tiles. Hovering or focusing a tile highlights it; pressing
 * its number navigates to it (the numbers are the keyboard shortcuts).
 */
export function TileMenu({ items }: { items: TileMenuItem[] }) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      const index = Number(event.key) - 1;
      if (Number.isInteger(index) && index >= 0 && index < items.length && !items[index].disabled) {
        router.push(items[index].href);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [items, router]);

  const activeItem = items[activeIndex];
  const description = activeItem?.disabled ? UNAVAILABLE_HINT : activeItem?.description;

  return (
    <div className="flex flex-col gap-9">
      <nav aria-label="Opciones">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-[repeat(auto-fill,8.5rem)]">
          {items.map((item, index) => (
            <li key={item.href}>
              <OptionTile
                href={item.href}
                index={index + 1}
                label={item.label}
                active={index === activeIndex}
                disabled={item.disabled}
                onHighlight={() => setActiveIndex(index)}
              />
            </li>
          ))}
        </ul>
      </nav>
      {description ? (
        <div className="px-3">
          <HintLine>{description}</HintLine>
        </div>
      ) : null}
    </div>
  );
}
