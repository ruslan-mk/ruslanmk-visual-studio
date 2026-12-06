import { describe, expect, it } from "vitest";
import { artworks, featuredArtworks, worksIn } from "@/content/artworks";

describe("Artwork categories", () => {
  it("keeps Next Level in Drawing without returning it to the homepage", () => {
    const artwork = artworks.find((item) => item.id === "dibujo-retrato");
    expect(artwork?.categories).toEqual(["Traditional Drawing"]);
    expect(worksIn("drawing").map((item) => item.id)).toContain("dibujo-retrato");
    expect(worksIn("digital").map((item) => item.id)).not.toContain("dibujo-retrato");
    expect(featuredArtworks.map((item) => item.id)).not.toContain("dibujo-retrato");
  });

  it.each(["ratio-3x2", "retrato-digital"])("keeps %s in Digital without returning it to the homepage", (id) => {
    expect(worksIn("digital").map((item) => item.id)).toContain(id);
    expect(featuredArtworks.map((item) => item.id)).not.toContain(id);
    expect(artworks.filter((item) => item.id === id)).toHaveLength(1);
  });

  it("restores only the requested graphite drawing and preserves the 12-work sample", () => {
    expect(artworks).toHaveLength(15);
    expect(featuredArtworks).toHaveLength(12);
    expect(artworks.map((item) => item.id)).not.toContain("hiperrealismo");
  });

  it("lists Trascender hacia la luz only as Digital Art in every gallery", () => {
    const artwork = artworks.find((item) => item.id === "combinacion");

    expect(artwork?.categories).toEqual(["Digital Art"]);
    expect(worksIn("digital").map((item) => item.id)).toContain("combinacion");
    expect(worksIn("painting").map((item) => item.id)).not.toContain("combinacion");
  });
});
