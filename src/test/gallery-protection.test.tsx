import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Gallery } from "@/components/Gallery";
import { artworks } from "@/content/artworks";

describe("Homepage thumbnail protection", () => {
  it("blocks the save menu on every protected thumbnail", () => {
    render(<Gallery items={artworks} onOpen={() => undefined} protectImages />);
    for (const image of screen.getAllByRole("img")) {
      const event = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });
      image.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(true);
    }
  });

  it("prevents dragging every protected thumbnail", () => {
    render(<Gallery items={artworks} onOpen={() => undefined} protectImages />);
    for (const image of screen.getAllByRole("img")) {
      expect((image as HTMLImageElement).draggable).toBe(false);
    }
  });

  it("still opens protected thumbnails", () => {
    const onOpen = vi.fn();
    render(<Gallery items={artworks} onOpen={onOpen} protectImages />);
    const firstButton = screen.getAllByRole("button")[0];
    if (!firstButton) throw new Error("Missing thumbnail");
    fireEvent.click(firstButton);
    expect(onOpen).toHaveBeenCalledWith(0);
  });

  it("leaves other galleries unchanged unless protection is requested", () => {
    render(<Gallery items={artworks} onOpen={() => undefined} />);
    for (const image of screen.getAllByRole("img")) {
      const event = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });
      image.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(false);
      expect((image as HTMLImageElement).draggable).toBe(true);
    }
  });
});