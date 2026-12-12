import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Gallery } from "@/components/Gallery";
import { Lightbox } from "@/components/Lightbox";
import { artworks } from "@/content/artworks";

const noop = () => undefined;

describe("Artwork title placement", () => {
  it("shows every artwork title in the thumbnails", () => {
    const { container } = render(<Gallery items={artworks} onOpen={noop} protectImages />);
    const captions = Array.from(container.querySelectorAll("figcaption"));
    // The gallery renders one mobile column and one desktop two-column grid.
    expect(captions.length).toBe(artworks.length * 2);

    for (const caption of captions) {
      const text = caption.textContent ?? "";
      const title = caption.querySelector("span")?.textContent ?? "";
      const match = artworks.find((art) => art.title === title);
      expect(match).toBeDefined();
      expect(title).not.toContain("Traditional Painting");
      expect(title).not.toContain("Traditional Drawing");
      expect(title).not.toContain("Digital Art");
    }
  });

  it("shows the opened artwork's title in the viewer", () => {
    render(<Lightbox items={artworks} index={0} onClose={noop} onChange={noop} />);
    expect(screen.getByText(artworks[0]!.title!)).toBeInTheDocument();
  });
});
