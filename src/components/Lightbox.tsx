import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
import type { Artwork } from "@/content/artworks";
import { artist } from "@/content/artist";

type Props = {
  items: Artwork[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

/**
 * Inquiry message templates shown in the Purchase Inquire menu.
 * `[TITULO]` is replaced with the artwork title currently open in the viewer.
 */
const WHATSAPP_TEMPLATE = "Hello Ruslan, regarding the art piece: [TITULO]";
const EMAIL_SUBJECT_TEMPLATE = "Hello Ruslan, regarding the piece of art: [TITULO]";

function fillTemplate(template: string, art: Artwork) {
  return template.replace("[TITULO]", art.title ?? art.categories.join(" · "));
}

export function inquiryWhatsAppUrl(art: Artwork) {
  return `${artist.whatsappUrl}?text=${encodeURIComponent(fillTemplate(WHATSAPP_TEMPLATE, art))}`;
}

export function inquiryEmailUrl(art: Artwork) {
  return `mailto:${artist.email}?subject=${encodeURIComponent(fillTemplate(EMAIL_SUBJECT_TEMPLATE, art))}`;
}

export function Lightbox({ items, index, onClose, onChange }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const firstItemRef = useRef<HTMLAnchorElement>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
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
      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        setZoom((value) => Math.min(MAX_ZOOM, value + ZOOM_STEP));
      }
      if (e.key === "-") {
        e.preventDefault();
        setZoom((value) => Math.max(MIN_ZOOM, value - ZOOM_STEP));
      }
      if (e.key === "0") setZoom(MIN_ZOOM);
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
    setInquiryOpen(false);
    setZoom(MIN_ZOOM);
    dialogRef.current?.scrollTo?.({ top: 0 });
    stageRef.current?.scrollTo?.({ top: 0, left: 0 });
  }, [index]);

  useLayoutEffect(() => {
    if (!open) return;
    const stage = stageRef.current;
    if (!stage) return;
    const updateSize = () => {
      setStageSize({ width: stage.clientWidth, height: stage.clientHeight });
    };
    updateSize();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateSize);
      return () => window.removeEventListener("resize", updateSize);
    }
    const observer = new ResizeObserver(updateSize);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [open, index]);

  if (index === null) return null;
  const art = items[index];
  if (!art) return null;
  const meta = [art.title, art.year].filter(Boolean).join(" · ");

  const horizontalSpace = stageSize.width >= 768 ? 128 : 32;
  const availableWidth = Math.max(0, stageSize.width - horizontalSpace);
  const availableHeight = Math.max(0, stageSize.height - 32);
  const ratio = art.width / art.height;
  const fittedWidth = Math.min(availableWidth, availableHeight * ratio);
  const fittedHeight = fittedWidth / ratio;
  const displayWidth = fittedWidth * zoom;
  const displayHeight = fittedHeight * zoom;
  const hasDimensions = displayWidth > 0 && displayHeight > 0;

  const changeZoom = (next: number) => {
    setZoom(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, next)));
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={art.title ?? art.alt}
      className="fixed inset-0 z-50 overflow-y-auto bg-ink text-ink-foreground"
      onClick={onClose}
    >
      <div
        className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 bg-ink px-3 md:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="label-caps shrink-0 text-ink-muted">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-1" aria-label="Artwork zoom controls">
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom <= MIN_ZOOM}
            onClick={() => changeZoom(zoom - ZOOM_STEP)}
            className="p-2 text-ink-foreground transition-opacity hover:opacity-60 disabled:cursor-default disabled:opacity-25 focus-visible:outline focus-visible:outline-1"
          >
            <Minus aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </button>
          <output aria-live="polite" aria-label="Zoom level" className="label-caps w-14 text-center">
            {Math.round(zoom * 100)}%
          </output>
          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom >= MAX_ZOOM}
            onClick={() => changeZoom(zoom + ZOOM_STEP)}
            className="p-2 text-ink-foreground transition-opacity hover:opacity-60 disabled:cursor-default disabled:opacity-25 focus-visible:outline focus-visible:outline-1"
          >
            <Plus aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Reset zoom"
            disabled={zoom === MIN_ZOOM}
            onClick={() => changeZoom(MIN_ZOOM)}
            className="p-2 text-ink-foreground transition-opacity hover:opacity-60 disabled:cursor-default disabled:opacity-25 focus-visible:outline focus-visible:outline-1"
          >
            <RotateCcw aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </button>
        </div>
        <button
          ref={closeRef}
          onClick={onClose}
          className="label-caps shrink-0 p-2 text-ink-foreground transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-1"
          aria-label="Close"
        >
          Close ✕
        </button>
      </div>

      <div className="relative h-[calc(100dvh-3.5rem)] min-h-[360px] w-full" onClick={(e) => e.stopPropagation()}>
        <div
          ref={stageRef}
          className={`h-full w-full ${zoom === MIN_ZOOM ? "overflow-hidden" : "overflow-auto"}`}
        >
          <div className="flex min-h-full w-max min-w-full items-center justify-center px-4 py-4 md:px-16">
            <img
              key={art.id}
              src={art.src}
              alt={art.alt}
              width={art.width}
              height={art.height}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              onDoubleClick={() => changeZoom(zoom === MIN_ZOOM ? 2 : MIN_ZOOM)}
              title={zoom === MIN_ZOOM ? "Double-click to zoom in" : "Double-click to reset zoom"}
              style={
                hasDimensions
                  ? { width: `${displayWidth}px`, height: `${displayHeight}px` }
                  : { width: "100%", height: "auto" }
              }
              className={`fade-in m-auto max-w-none shrink-0 select-none object-contain ${
                zoom === MIN_ZOOM ? "cursor-zoom-in" : "cursor-zoom-out"
              }`}
            />
          </div>
        </div>
        {items.length > 1 && (
          <>
            <button
              aria-label="Previous artwork"
              onClick={(e) => {
                e.stopPropagation();
                onChange((index - 1 + items.length) % items.length);
              }}
              className="absolute left-0 top-1/2 z-10 -translate-y-1/2 bg-ink/70 px-3 py-8 font-display text-4xl text-ink-muted transition-colors hover:text-ink-foreground md:px-6"
            >
              ‹
            </button>
            <button
              aria-label="Next artwork"
              onClick={(e) => {
                e.stopPropagation();
                onChange((index + 1) % items.length);
              }}
              className="absolute right-0 top-1/2 z-10 -translate-y-1/2 bg-ink/70 px-3 py-8 font-display text-4xl text-ink-muted transition-colors hover:text-ink-foreground md:px-6"
            >
              ›
            </button>
          </>
        )}
      </div>

      <div
        className="relative z-20 flex flex-col items-center gap-4 bg-ink px-5 py-8 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center gap-1">
          <span className="label-caps text-ink-muted">{meta || art.categories.join(" · ")}</span>
          {art.technique && (
            <span className="label-caps text-ink-muted/80">Medium: {art.technique}</span>
          )}
          {art.dimensions && (
            <span className="label-caps text-ink-muted/80">Dimensions: {art.dimensions}</span>
          )}
        </div>
        <div className="flex flex-col items-center">
          <button
            ref={triggerRef}
            type="button"
            aria-haspopup="menu"
            aria-expanded={inquiryOpen}
            onClick={() => setInquiryOpen((value) => !value)}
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
              className="mt-3 w-max max-w-[calc(100vw-2.5rem)] border border-ink-muted/30 bg-ink px-5 py-3"
            >
              <a
                ref={firstItemRef}
                role="menuitem"
                href={inquiryWhatsAppUrl(art)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setInquiryOpen(false)}
                className="label-caps block whitespace-nowrap py-2 text-ink-foreground transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-1"
              >
                WhatsApp
              </a>
              <a
                role="menuitem"
                href={inquiryEmailUrl(art)}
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
