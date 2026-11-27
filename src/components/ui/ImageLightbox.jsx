"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { EASE } from "@/lib/animations";
import { lockScroll, unlockScroll } from "@/lib/scroll";

const controlClass =
  "flex h-12 w-12 items-center justify-center border border-ivory/40 text-ivory transition-colors hover:bg-ivory hover:text-forest";

/** Accessible modal viewer: Esc closes, arrow keys navigate, focus is trapped and restored. */
export default function ImageLightbox({ images, index, onClose, onChange }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const image = images[index];
  const count = images.length;

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    lockScroll();
    closeRef.current?.focus();
    return () => {
      unlockScroll();
      previouslyFocused?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange((index + 1) % count);
      if (event.key === "ArrowLeft") onChange((index - 1 + count) % count);
      if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll("button");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count, onClose, onChange]);

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="on-dark fixed inset-0 z-[60] flex flex-col bg-charcoal/95 text-ivory"
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <p className="eyebrow" aria-live="polite">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(count).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className={controlClass}
        >
          <X size={22} strokeWidth={1.4} aria-hidden="true" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <motion.div
          key={image.src}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="absolute inset-x-5 inset-y-0 sm:inset-x-24"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="100vw"
            className="object-contain"
          />
        </motion.div>
      </div>

      <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <p className="text-sm text-ivory/80">{image.caption}</p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => onChange((index - 1 + count) % count)}
            aria-label="Previous image"
            className={controlClass}
          >
            <ChevronLeft size={22} strokeWidth={1.4} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onChange((index + 1) % count)}
            aria-label="Next image"
            className={controlClass}
          >
            <ChevronRight size={22} strokeWidth={1.4} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
