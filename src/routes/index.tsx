import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useMemo, useState } from "react";
import { artworks, closingArtwork, filters, heroArtwork, type Artwork } from "@/content/artworks";
import { artist, isPlaceholder } from "@/content/artist";
import { Lightbox } from "@/components/Lightbox";
import { Gallery } from "@/components/Gallery";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import portfolioPdf from "@/assets/RUSLAN_MK_Artist_Portfolio_v5.pdf.asset.json";

const TITLE = "RUSLAN MK — Painting, Drawing & Digital Art Portfolio";
const DESC =
  "Selected works in traditional painting, drawing and digital art. Available for commissions, freelance and collaborations.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(heroArtwork.src.startsWith("https://") ? [
        { property: "og:image", content: heroArtwork.src },
        { name: "twitter:image", content: heroArtwork.src },
      ] : []),
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#works", label: "Works" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function Index() {
  const [filter, setFilter] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [lbList, setLbList] = useState<Artwork[]>(artworks);
  const openAll = (a: Artwork) => { setLbList(artworks); setOpen(artworks.indexOf(a)); };
  const visible = useMemo(() => artworks.filter(filters[filter]!.match), [filter]);
  const close = useCallback(() => setOpen(null), []);

  return (
    <div className="bg-background text-foreground">
      {/* HERO */}
      <header className="relative flex min-h-svh flex-col bg-ink text-ink-foreground">
        <nav className="flex items-center justify-between px-6 py-6 md:px-12">
          <a href="#top" className="label-caps">{artist.name}</a>
          <ul className="flex gap-6 md:gap-10">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="label-caps text-ink-muted transition-colors hover:text-ink-foreground">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div id="top" className="grid flex-1 items-center gap-10 px-6 pb-10 md:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16">
          <div className="fade-in order-2 lg:order-1">
            <h1 className="font-display text-5xl font-light leading-none md:text-7xl">{artist.name}</h1>
            <p className="label-caps mt-6 text-ink-foreground">{artist.role}</p>
            <p className="label-caps mt-3 text-ink-muted">{artist.disciplines}</p>
            <a href="#works" className="label-caps mt-12 inline-block border-b border-ink-muted pb-1 transition-colors hover:border-ink-foreground">
              View Selected Works
            </a>
          </div>
          <button
            onClick={() => openAll(heroArtwork)}
            className="order-1 flex justify-center lg:order-2"
            aria-label="Open artwork in full view"
          >
            <img
              src={heroArtwork.src}
              alt={heroArtwork.alt}
              width={heroArtwork.width}
              height={heroArtwork.height}
              className="fade-in h-auto max-h-[78svh] w-auto max-w-full object-contain"
              fetchPriority="high"
            />
          </button>
        </div>
      </header>

      {/* SELECTED WORKS */}
      <main>
        <section id="works" className="scroll-mt-0 px-6 py-24 md:px-12 md:py-36">
          <div className="mx-auto mb-16 flex max-w-6xl flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-4xl font-light md:text-5xl">Selected Works</h2>
            <div role="tablist" aria-label="Filter by medium" className="flex flex-wrap gap-x-6 gap-y-2">
              {filters.map((f, i) => (
                <button
                  key={f.label}
                  role="tab"
                  aria-selected={filter === i}
                  onClick={() => setFilter(i)}
                  className={`label-caps pb-1 transition-colors ${
                    filter === i ? "border-b border-foreground text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <Gallery items={visible} onOpen={(i) => { setLbList(visible); setOpen(i); }} />
          <div className="mx-auto mt-24 max-w-6xl text-center">
            <Link to="/works" className="label-caps border-b border-muted-foreground pb-1 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground">
              View all galleries
            </Link>
          </div>
        </section>

        {/* ABOUT + MEDIA */}
        <section id="about" className="border-t border-border px-6 py-24 md:px-12 md:py-32">
          <div className="mx-auto max-w-6xl">
            <p className="label-caps w-fit text-muted-foreground">About the Artist</p>
            <div className="mt-6 min-w-0 max-w-2xl">
              <h2 className="font-display text-4xl font-light md:text-5xl">{artist.name}</h2>
              <p className="mt-6 font-display text-xl leading-relaxed">{artist.bio}</p>
              <p className="label-caps mt-8 leading-loose md:mt-10">{artist.specialties}</p>
              {artist.software.length > 0 && (
                <div className="mt-10">
                  <p className="label-caps text-muted-foreground">Software</p>
                  <p className="mt-3 font-display text-lg">{artist.software.join(" · ")}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* CONTACT */}
      <footer id="contact" className="bg-ink px-6 py-24 text-ink-foreground md:px-12 md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
          <div>
            <p className="label-caps text-ink-muted">Contact</p>
            <h2 className="mt-6 font-display text-4xl font-light md:text-6xl">{artist.name}</h2>
            <p className="label-caps mt-4">{artist.role}</p>
            <ul className="mt-12 space-y-4 font-display text-xl">
              <li><ContactLink value={artist.email} href={`mailto:${artist.email}`} /></li>
              <li><ContactLink value={artist.whatsapp} href={artist.whatsappUrl} /></li>
              <li><ContactLink value={artist.portfolioUrl} href={artist.portfolioUrl} /></li>
              <li><ContactLink value={artist.profileLabel} href={artist.profileUrl} /></li>
            </ul>
            <Button
              asChild
              variant="link"
              className="label-caps mt-10 h-auto max-w-full rounded-none border-b border-ink-muted px-0 pb-1 text-ink-foreground hover:border-ink-foreground hover:no-underline focus-visible:ring-ink-foreground"
            >
              <a href={portfolioPdf.url} download="RUSLAN_MK_Artist_Portfolio.pdf">
                <Download aria-hidden="true" />
                Download Portfolio PDF
              </a>
            </Button>
          </div>
          <button onClick={() => openAll(closingArtwork)} aria-label="Open artwork in full view" className="flex justify-center">
            <img
              src={closingArtwork.src}
              alt={closingArtwork.alt}
              width={closingArtwork.width}
              height={closingArtwork.height}
              loading="lazy"
              className="h-auto max-h-[70svh] w-auto max-w-full object-contain"
            />
          </button>
        </div>
        <p className="label-caps mx-auto mt-24 max-w-6xl text-ink-muted">
          © {new Date().getFullYear()} {artist.name}.
        </p>
      </footer>

      <Lightbox
        items={lbList}
        index={open}
        onClose={close}
        onChange={setOpen}
      />
    </div>
  );
}

function ContactLink({ value, href }: { value: string; href: string }) {
  if (isPlaceholder(value) || !href || isPlaceholder(href.replace("mailto:", ""))) {
    return <span className="text-ink-muted">{value}</span>;
  }
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="border-b border-ink-muted pb-0.5 hover:border-ink-foreground">
      {value}
    </a>
  );
}
