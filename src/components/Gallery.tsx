import { useEffect, useRef, useState } from "react";
import type { Artwork } from "@/content/artworks";

/** Groups artworks into rows: landscapes stand alone, portraits pair with the next work. */
export function toRows(items: Artwork[]) {
  const rows: Artwork[][] = [];
  for (let i = 0; i < items.length; i++) {
    const a = items[i]!;
    const next = items[i + 1];
    if (a.height > a.width && next) {
      rows.push([a, next]);
      i++;
    } else rows.push([a]);
  }
  return rows;
}

type Props = { items: Artwork[]; onOpen: (index: number) => void; protectImages?: boolean };

function Tile({ art, idx, onOpen, protectImages }: { art: Artwork; idx: number; onOpen: (i: number) => void; protectImages: boolean }) {
  return (
    <figure className="fade-in w-full">
      <button onClick={() => onOpen(idx)} className="group block w-full overflow-hidden" aria-label={`View ${art.alt} full size`}>
        <img
          src={art.src}
          alt={art.alt}
          width={art.width}
          height={art.height}
          loading="lazy"
          draggable={protectImages ? false : undefined}
          onContextMenu={protectImages ? (event) => event.preventDefault() : undefined}
          className={`aspect-square w-full bg-muted object-cover transition-transform duration-700 group-hover:scale-[1.03]${protectImages ? " select-none" : ""}`}
        />
      </button>
      <figcaption className="label-caps mt-3 flex justify-between gap-4 text-muted-foreground">
        {/* Titles belong to the opened artwork only; thumbnails keep showing just the medium. */}
        <span aria-hidden="true" />
        <span>{art.categories.join(" · ")}</span>
      </figcaption>
    </figure>
  );
}

export function Gallery({ items, onOpen, protectImages = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el || window.innerWidth < 768) return setOffset(0);
      const r = el.getBoundingClientRect();
      // 0 while the gallery top is at/below the viewport top, so first images start aligned.
      const progress = -r.top / Math.max(1, r.height - window.innerHeight);
      setOffset(Math.max(0, Math.min(1, progress)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const left = items.filter((_, i) => i % 2 === 0);
  const right = items.filter((_, i) => i % 2 === 1);
  // Columns start aligned; the right column then rises faster than the left as you scroll down,
  // with double the previous 432px travel difference.
  const shift = -offset * 864;

  return (
    <div ref={ref} className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-16 md:hidden">
        {items.map((art, i) => (
          <Tile key={art.id} art={art} idx={i} onOpen={onOpen} protectImages={protectImages} />
        ))}
      </div>
      <div className="hidden grid-cols-2 gap-12 md:grid lg:gap-20">
        <div className="flex flex-col gap-20 lg:gap-28">
          {left.map((art) => (
            <Tile key={art.id} art={art} idx={items.indexOf(art)} onOpen={onOpen} protectImages={protectImages} />
          ))}
        </div>
        <div className="flex flex-col gap-20 will-change-transform lg:gap-28" style={{ transform: `translate3d(0, ${shift}px, 0)` }}>
          {right.map((art) => (
            <Tile key={art.id} art={art} idx={items.indexOf(art)} onOpen={onOpen} protectImages={protectImages} />
          ))}
        </div>
      </div>
    </div>
  );
}
