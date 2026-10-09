import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { galleries, worksIn } from "@/content/artworks";
import { Gallery } from "@/components/Gallery";
import { GalleryFooter, GalleryNav } from "@/components/GalleryNav";
import { Lightbox } from "@/components/Lightbox";

export const Route = createFileRoute("/works/$category")({
  loader: ({ params }) => {
    const g = galleries.find((x) => x.slug === params.category);
    if (!g || worksIn(g.slug).length === 0) throw notFound();
    return { slug: g.slug, label: g.label };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Gallery not found" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.label} — RUSLAN MK`;
    const desc = `${loaderData.label} by visual artist RUSLAN MK. Selected works available to view in full.`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: GalleryNotFound,
  component: CategoryPage,
});

function CategoryPage() {
  const { slug, label } = Route.useLoaderData();
  const items = worksIn(slug);
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  return (
    <div className="min-h-svh bg-background text-foreground">
      <GalleryNav />
      <main className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto mb-16 max-w-6xl md:mb-24">
          <p className="label-caps text-muted-foreground">{items.length} works</p>
          <h1 className="mt-4 font-display text-4xl font-light md:text-6xl">{label}</h1>
        </div>
        <Gallery items={items} onOpen={setOpen} />
      </main>
      <GalleryFooter />
      <Lightbox items={items} index={open} onClose={close} onChange={setOpen} />
    </div>
  );
}

function GalleryNotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background text-foreground">
      <p className="font-display text-3xl">Gallery not found</p>
      <Link to="/works" className="label-caps border-b border-foreground pb-1">View all galleries</Link>
    </div>
  );
}
