import { useEffect, useRef, useState } from "react";
import type { Artwork } from "@/content/artworks";
import { artist } from "@/content/artist";

type Props = {
  items: Artwork[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
};

export function Lightbox({ items, index, onClose, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const firstItemRef = useRef<HTMLAnchorElement>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && inquiryOpen) {
        setInquiryOpen(false);
        return;
      }
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange(((index ?? 0) + 1) % items.length);
      if (e.key === "ArrowLeft") onChange(((index ?? 0) - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prevFocus?.focus();
    };
  }, [open, index, items.length, onClose, onChange, inquiryOpen]);

  useEffect(() => {
    if (!inquiryOpen) return;
    firstItemRef.current?.focus();
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      setInquiryOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [inquiryOpen]);

  useEffect(() => {
    if (!open) setInquiryOpen(false);
  }, [open]);

  if (index === null) return null;
  const art = items[index];
  if (!art) return null;
  const meta = [art.title, art.technique, art.year].filter(Boolean).join(" · ");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={art.title ?? art.alt}
      className="fade-in fixed inset-0 z-50 flex flex-col bg-ink text-ink-foreground"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <span className="label-caps text-ink-muted">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <button
          ref={closeRef}
          onClick={onClose}
          className="label-caps p-2 text-ink-foreground transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-1"
          aria-label="Close"
        >
          Close ✕
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-36 md:px-20 md:pb-44">
        <img
          key={art.id}
          src={art.src}
          alt={art.alt}
          width={art.width}
          height={art.height}
          onClick={(e) => e.stopPropagation()}
          className="fade-in max-h-full max-w-full object-contain"
        />
        {items.length > 1 && (
          <>
            <button
              aria-label="Previous artwork"
              onClick={(e) => {
                e.stopPropagation();
                onChange((index - 1 + items.length) % items.length);
              }}
              className="absolute left-0 top-1/2 -translate-y-1/2 px-3 py-8 font-display text-4xl text-ink-muted transition-colors hover:text-ink-foreground md:px-6"
            >
              ‹
            </button>
            <button
              aria-label="Next artwork"
              onClick={(e) => {
                e.stopPropagation();
                onChange((index + 1) % items.length);
              }}
              className="absolute right-0 top-1/2 -translate-y-1/2 px-3 py-8 font-display text-4xl text-ink-muted transition-colors hover:text-ink-foreground md:px-6"
            >
              ›
            </button>
          </>
        )}
      </div>
      <div className="flex min-h-10 flex-col items-center gap-3 px-5 pb-5 text-center">
        <span className="label-caps text-ink-muted">{meta || art.categories.join(" · ")}</span>
        <div className="relative">
          <button
            ref={triggerRef}
            type="button"
            aria-haspopup="menu"
            aria-expanded={inquiryOpen}
            onClick={(e) => {
              e.stopPropagation();
              setInquiryOpen((v) => !v);
            }}
            className="label-caps border border-ink-muted/40 px-4 py-2 text-ink-foreground transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-1"
          >
            Purchase Inquire
            <span aria-hidden="true" className="ml-2 text-[0.7em]">
              {inquiryOpen ? "▴" : "▾"}
            </span>
          </button>
          {inquiryOpen && (
            <div
              ref={menuRef}
              role="menu"
              aria-label="Purchase inquiry options"
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-full left-1/2 mb-3 w-max max-w-[80vw] -translate-x-1/2 border border-ink-muted/30 bg-ink px-5 py-3"
            >
              <a
                ref={firstItemRef}
                role="menuitem"
                href={artist.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setInquiryOpen(false)}
                className="label-caps block whitespace-nowrap py-2 text-ink-foreground transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-1"
              >
                WhatsApp
              </a>
              <a
                role="menuitem"
                href={`mailto:${artist.email}`}
                onClick={() => setInquiryOpen(false)}
                className="label-caps block break-all py-2 text-ink-foreground transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-1"
              >
                {artist.email}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
