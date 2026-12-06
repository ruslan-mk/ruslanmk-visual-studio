import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useMemo, useState } from "react";
import { closingArtwork, featuredArtworks, filters, heroArtwork, type Artwork } from "@/content/artworks";
import { artist, isPlaceholder } from "@/content/artist";
import { Lightbox } from "@/components/Lightbox";
import { Gallery } from "@/components/Gallery";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { Download, Globe, Instagram, Mail } from "lucide-react";
import portfolioPdf from "@/assets/Coleccion_disponible_arte_ruslan_mk.pdf.asset.json";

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
  { href: "#works", label: "ARTWORKS" },
  { href: "/about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const SECTION_TITLES = [
  "Selected Works",
  "Traditional Painting",
  "Drawing and Illustration",
  "Digital Painting and Digital Art",
];

function Index() {
  const [filter, setFilter] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [lbList, setLbList] = useState<Artwork[]>(featuredArtworks);
  const openAll = (a: Artwork) => { setLbList(featuredArtworks); setOpen(featuredArtworks.indexOf(a)); };
  const visible = useMemo(() => featuredArtworks.filter(filters[filter]!.match), [filter]);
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
                {n.href === "/about" ? (
                  <Link to="/about" className="label-caps text-ink-muted transition-colors hover:text-ink-foreground">
                    {n.label}
                  </Link>
                ) : (
                  <a href={n.href} className="label-caps text-ink-muted transition-colors hover:text-ink-foreground">
                    {n.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div id="top" className="grid flex-1 items-center gap-10 px-6 pb-10 md:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16">
          <div className="fade-in order-2 lg:order-1">
            <h1 className="font-display text-5xl font-light leading-none md:text-7xl">{artist.name}</h1>
            <p className="label-caps mt-6 text-ink-foreground">{artist.role}</p>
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
              className="fade-in h-auto max-h-[78svh] w-auto max-w-full object-contain select-none"
              fetchPriority="high"
              draggable={false}
              onContextMenu={(event) => event.preventDefault()}
            />
          </button>
        </div>
      </header>

      {/* OPENING STATEMENT */}
      <section className="bg-ink px-6 pb-24 pt-16 text-ink-foreground md:px-12 md:pb-32 md:pt-20">
        <div className="mx-auto max-w-3xl">
          <p className="font-display text-base font-light leading-relaxed md:text-lg">
            {artist.statement.join(" ")}
          </p>
        </div>
      </section>

      {/* SELECTED WORKS */}
      <main>
        <section id="works" className="scroll-mt-0 px-6 py-24 md:px-12 md:py-36">
          <div className="mx-auto mb-16 flex max-w-6xl flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
            <h2 className="min-w-0 font-display text-4xl font-light md:text-5xl">{SECTION_TITLES[filter] ?? SECTION_TITLES[0]}</h2>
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

          <Gallery items={visible} protectImages onOpen={(i) => { setLbList(visible); setOpen(i); }} />
          <div className="mx-auto mt-24 max-w-6xl text-center">
            <Link to="/works" className="label-caps border-b border-muted-foreground pb-1 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground">
              View all galleries
            </Link>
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
              <li>
                <ContactLink
                  value={artist.email}
                  href={`mailto:${artist.email}`}
                  icon={<Mail className="h-5 w-5 shrink-0" strokeWidth={1.5} />}
                />
              </li>
              <li>
                <a
                  href={artist.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 border-b border-ink-muted pb-0.5 hover:border-ink-foreground"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Contact on WhatsApp</span>
                </a>
              </li>
              <li>
                <ContactLink
                  value={artist.portfolioUrl}
                  href={artist.portfolioUrl}
                  icon={<Globe className="h-5 w-5 shrink-0" strokeWidth={1.5} />}
                />
              </li>
              <li>
                <ContactLink
                  value={artist.profileLabel}
                  href={artist.profileUrl}
                  icon={<Instagram className="h-5 w-5 shrink-0" strokeWidth={1.5} />}
                />
              </li>
            </ul>
            <Button
              asChild
              variant="link"
              className="label-caps mt-10 h-auto max-w-full rounded-none border-b border-ink-muted px-0 pb-1 text-ink-foreground hover:border-ink-foreground hover:no-underline focus-visible:ring-ink-foreground"
            >
              <a href={portfolioPdf.url} download="Coleccion_disponible_arte_ruslan_mk.pdf">
                <Download aria-hidden="true" />
                Download available catalog
              </a>
            </Button>
            <ContactForm />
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

/** WhatsApp glyph, drawn with currentColor so it follows the section's ink palette. */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function ContactLink({ value, href, icon }: { value: string; href: string; icon?: React.ReactNode }) {
  if (isPlaceholder(value) || !href || isPlaceholder(href.replace("mailto:", ""))) {
    return <span className="text-ink-muted">{value}</span>;
  }
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="inline-flex min-w-0 items-center gap-3 border-b border-ink-muted pb-0.5 hover:border-ink-foreground"
    >
      {icon}
      <span className="min-w-0 break-all">{value}</span>
    </a>
  );
}
