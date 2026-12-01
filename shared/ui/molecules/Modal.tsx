"use client";

import { useEffect, useId, useRef, type FormHTMLAttributes, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/shared/lib/cn";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
}

/**
 * Modal built on the native dialog element: showModal() gives a focus trap,
 * Esc to close, inert background and focus restore. Children are only mounted
 * while open, so form state resets every time it opens.
 */
export function Modal({ open, onClose, title, description, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={onClose}
      onClick={(event) => {
        // Clicks on the backdrop land on the dialog element itself.
        if (event.target === event.currentTarget) onClose();
      }}
      className={cn(
        "m-auto max-h-[calc(100dvh-2rem)] w-modal max-w-[calc(100%-2rem)] overflow-hidden rounded-lg border border-border-strong bg-surface-overlay p-0 text-foreground shadow-modal open:flex open:flex-col",
        "backdrop:bg-overlay backdrop:backdrop-blur-backdrop",
      )}
    >
      {open ? (
        <>
          <div className="relative flex shrink-0 flex-col gap-2 border-b border-border px-5 pb-6 pt-6 sm:px-8 sm:pt-8">
            <h2 id={titleId} className="pr-10 text-heading font-semibold text-foreground sm:text-title">
              {title}
            </h2>
            {description ? (
              <p id={descriptionId} className="max-w-[26rem] text-nav text-muted">
                {description}
              </p>
            ) : null}
            <button
              type="button"
              aria-label="Cerrar"
              onClick={onClose}
              className="absolute right-5 top-6 inline-flex sm:right-8 sm:top-8 size-6 items-center justify-center rounded-sm text-foreground hover:text-foreground-strong"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          {children}
        </>
      ) : null}
    </dialog>
  );
}

export function ModalBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8", className)}>{children}</div>;
}

/** Footer bar: required-fields note on the left, actions on the right. */
export function ModalFooter({ note, children }: { note?: string; children: ReactNode }) {
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-border bg-surface px-5 py-3 sm:px-8">
      {note ? (
        <p className="flex items-center gap-2 text-nav text-muted">
          <span aria-hidden="true">•</span>
          {note}
        </p>
      ) : (
        <span />
      )}
      <div className="ml-auto flex items-center gap-6">{children}</div>
    </div>
  );
}

/** Form wrapper that lets ModalBody scroll while the header and footer stay visible. */
export function ModalForm({ className, ...rest }: FormHTMLAttributes<HTMLFormElement>) {
  return <form className={cn("flex min-h-0 flex-1 flex-col", className)} {...rest} />;
}
