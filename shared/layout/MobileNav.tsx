"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { IconButton } from "@/shared/ui/atoms/IconButton";
import { Sidebar } from "./Sidebar";
import type { CurrentUser } from "./current-user";

const DESKTOP_QUERY = "(min-width: 64rem)"; // Tailwind lg

/**
 * Below lg: top bar (hamburger + logo) and the Sidebar inside an off-canvas drawer.
 * Built on the native dialog element: showModal() gives the focus trap, Esc to
 * close, inert background and focus return to the trigger.
 */
export function MobileNav({ user }: { user: CurrentUser }) {
  const pathname = usePathname();
  const drawerId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Close on route change (derived state, adjusted during render).
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [isOpen]);

  // The drawer makes no sense on desktop: close it if the viewport grows to lg.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    function handleChange(event: MediaQueryListEvent) {
      if (event.matches) setIsOpen(false);
    }
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  return (
    <div className="lg:hidden">
      <div className="sticky top-0 z-10 flex min-h-14 items-center gap-3 bg-background pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[env(safe-area-inset-top)]">
        <IconButton
          aria-label="Abrir menú"
          aria-expanded={isOpen}
          aria-controls={drawerId}
          aria-haspopup="dialog"
          icon={<Menu className="size-6" />}
          onClick={() => setIsOpen(true)}
        />
        <p className="font-script text-display leading-none text-foreground">Lola</p>
      </div>

      <dialog
        ref={dialogRef}
        id={drawerId}
        aria-label="Menú principal"
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          // Clicks on the backdrop land on the dialog element itself.
          if (event.target === event.currentTarget) setIsOpen(false);
        }}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-sidebar max-w-[85vw] overflow-hidden border-r border-border bg-background p-0 text-foreground backdrop:bg-overlay"
      >
        {isOpen ? (
          <div className="h-full pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pt-[env(safe-area-inset-top)]">
            <Sidebar user={user} />
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
