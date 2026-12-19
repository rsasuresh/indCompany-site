"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Pop-up window on the browser's native <dialog>. The browser provides the hard parts:
 * focus stays inside while open, Escape closes it, and focus returns to the button that opened it.
 */
export function Modal({
  open,
  onClose,
  labelledBy,
  children,
}: {
  open: boolean;
  onClose: () => void;
  /** id of the heading inside the modal that names it */
  labelledBy: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    // Keep the page behind from scrolling while the window is open.
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      data-lenis-prevent
      onClose={onClose}
      // A click on the dimmed area lands on the dialog element itself.
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="modal w-[min(44rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-[2rem] border border-line bg-surface p-0 text-fg shadow-[0_50px_120px_-30px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.06)]"
    >
      <div className="relative p-7 sm:p-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-line bg-fg/[0.04] text-muted transition-colors duration-300 hover:border-fg/30 hover:text-fg"
        >
          <X size={20} aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
