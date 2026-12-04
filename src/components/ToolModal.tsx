"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface ToolModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export default function ToolModal({ title, onClose, children }: ToolModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-white" role="dialog" aria-modal="true" aria-labelledby="tool-modal-title">
      <header className="sticky top-0 z-30 flex shrink-0 items-center justify-between gap-4 border-b border-ivory-300 bg-white px-4 py-3 shadow-sm sm:px-6">
        <h2 id="tool-modal-title" className="text-sm font-bold text-burgundy-900 sm:text-base">
          {title}
        </h2>
        <button
          type="button"
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="Close tool"
          className="inline-flex items-center gap-2 rounded-lg border border-ivory-300 px-3 py-2 text-sm font-semibold text-burgundy-800 hover:bg-ivory-50"
        >
          <X className="h-4 w-4" />
          Close
        </button>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
    </div>
  );
}
