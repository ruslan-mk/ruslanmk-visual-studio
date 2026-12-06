import { describe, expect, it } from "vitest";
import { artworks, worksIn } from "@/content/artworks";

describe("Artwork categories", () => {
  it("lists Trascender hacia la luz only as Digital Art in every gallery", () => {
    const artwork = artworks.find((item) => item.id === "combinacion");

    expect(artwork?.categories).toEqual(["Digital Art"]);
    expect(worksIn("digital").map((item) => item.id)).toContain("combinacion");
    expect(worksIn("painting").map((item) => item.id)).not.toContain("combinacion");
  });
});
