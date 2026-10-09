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

type Props = { items: Artwork[]; onOpen: (index: number) => void };

export function Gallery({ items, onOpen }: Props) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-20 md:gap-32">
      {toRows(items).map((row) => (
        <div key={row.map((r) => r.id).join("-")} className="flex flex-col items-center gap-20 md:flex-row md:items-end md:gap-12">
          {row.map((art) => {
            const ar = art.width / art.height;
            const idx = items.indexOf(art);
            const sub = [art.media, art.year].filter(Boolean).join(" · ");
            return (
              <figure
                key={art.id}
                className="fade-in w-full"
                style={row.length === 1 ? { maxWidth: `min(100%, calc(80svh * ${ar}))` } : { flex: `${ar} 1 0%` }}
              >
                <button onClick={() => onOpen(idx)} className="group block w-full" aria-label={`View ${art.title ?? art.alt} full size`}>
                  <img
                    src={art.src}
                    alt={art.alt}
                    width={art.width}
                    height={art.height}
                    loading="lazy"
                    style={{ aspectRatio: `${art.width} / ${art.height}` }}
                    className="h-auto w-full bg-muted object-contain transition-opacity duration-500 group-hover:opacity-90"
                  />
                </button>
                <figcaption className="mt-4 text-muted-foreground">
                  <div className="label-caps flex justify-between gap-4">
                    <span>{art.title ?? ""}</span>
                    <span>{art.categories.join(" · ")}</span>
                  </div>
                  {sub && <p className="label-caps mt-2">{sub}</p>}
                  {art.description && <p className="mt-2 max-w-xl font-display text-lg">{art.description}</p>}
                </figcaption>
              </figure>
            );
          })}
        </div>
      ))}
    </div>
  );
}
