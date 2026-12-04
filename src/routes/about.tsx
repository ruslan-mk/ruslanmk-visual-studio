import { createFileRoute } from "@tanstack/react-router";
import { GalleryFooter, GalleryNav } from "@/components/GalleryNav";
import { artist } from "@/content/artist";
import portrait from "@/assets/yo_sitio.jpg.asset.json";

const TITLE = "About the Artist — RUSLAN MK";
const DESC = "Discover RUSLAN MK's artistic background and specialties in traditional painting, drawing and digital art.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://ruslanmk-visual-studio.lovable.app/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://ruslanmk-visual-studio.lovable.app/about" }],
  }),
  component: About,
});

function About() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <GalleryNav />
      <main className="flex-1 px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-6xl">
          <p className="label-caps w-fit text-muted-foreground">About the Artist</p>
          <div className="mt-6 min-w-0 max-w-2xl">
            <h1 className="font-display text-4xl font-light md:text-5xl">{artist.name}</h1>
            <p className="mt-6 font-display text-xl leading-relaxed">{artist.bio}</p>
            <img
              src={portrait.url}
              alt="Portrait of the artist"
              width={150}
              height={167}
              loading="lazy"
              className="mt-10 block h-auto w-full max-w-[150px] object-contain"
            />
            <a
              href="https://ruslanmk.crevado.com/about-me"
              target="_blank"
              rel="noopener noreferrer"
              className="label-caps mt-8 inline-flex w-fit items-center border-b border-border pb-1 text-foreground transition-colors hover:border-foreground"
            >
              More info
            </a>
            {artist.software.length > 0 && (
              <div className="mt-10">
                <p className="label-caps text-muted-foreground">Software</p>
                <p className="mt-3 font-display text-lg">{artist.software.join(" · ")}</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <GalleryFooter />
    </div>
  );
}