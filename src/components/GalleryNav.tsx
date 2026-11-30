import { Link } from "@tanstack/react-router";
import { activeGalleries } from "@/content/artworks";
import { artist } from "@/content/artist";

export function GalleryNav() {
  return (
    <header className="border-b border-border px-6 py-6 md:px-12">
      <nav className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Link to="/" className="label-caps">{artist.name}</Link>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <Link to="/works" activeOptions={{ exact: true }} className="label-caps pb-1 text-muted-foreground hover:text-foreground" activeProps={{ className: "border-b border-foreground text-foreground" }}>
              All Galleries
            </Link>
          </li>
          {activeGalleries.map((g) => (
            <li key={g.slug}>
              <Link to="/works/$category" params={{ category: g.slug }} className="label-caps pb-1 text-muted-foreground hover:text-foreground" activeProps={{ className: "border-b border-foreground text-foreground" }}>
                {g.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/about" className="label-caps pb-1 text-muted-foreground hover:text-foreground" activeProps={{ className: "border-b border-foreground text-foreground" }}>
              About
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export function GalleryFooter() {
  return (
    <footer className="border-t border-border px-6 py-12 md:px-12">
      <div className="mx-auto flex max-w-6xl justify-between">
        <Link to="/" className="label-caps text-muted-foreground hover:text-foreground">← Back to Home</Link>
        <Link to="/" hash="contact" className="label-caps text-muted-foreground hover:text-foreground">Contact</Link>
      </div>
    </footer>
  );
}
