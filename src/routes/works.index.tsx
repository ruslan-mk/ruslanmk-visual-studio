import { createFileRoute, Link } from "@tanstack/react-router";
import { activeGalleries, worksIn } from "@/content/artworks";
import { artist } from "@/content/artist";
import { GalleryFooter, GalleryNav } from "@/components/GalleryNav";

const TITLE = "Galleries — Painting, Drawing & Digital Art | RUSLAN MK";
const DESC = "Browse the portfolio by medium: traditional painting, drawing and illustration, and digital art.";

export const Route = createFileRoute("/works/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorksIndex,
});

function WorksIndex() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <GalleryNav />
      <main className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-6xl">
          <p className="label-caps text-muted-foreground">{artist.name}</p>
          <h1 className="mt-4 font-display text-5xl font-light md:text-6xl">Galleries</h1>
          <div className="mt-20 grid gap-16 md:grid-cols-2">
            {activeGalleries.map((g) => {
              const items = worksIn(g.slug);
              const cover = items[0]!;
              return (
                <Link key={g.slug} to="/works/$category" params={{ category: g.slug }} className="group block">
                  <div className="flex aspect-[4/3] items-center justify-center bg-muted">
                    <img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} loading="lazy" className="max-h-full max-w-full object-contain transition-opacity group-hover:opacity-90" />
                  </div>
                  <div className="mt-4 flex justify-between gap-4">
                    <span className="font-display text-2xl">{g.label}</span>
                    <span className="label-caps text-muted-foreground">{items.length} works</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
      <GalleryFooter />
    </div>
  );
}
