import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Lightbox, inquiryEmailUrl, inquiryWhatsAppUrl } from "@/components/Lightbox";
import { artworks } from "@/content/artworks";

const noop = () => undefined;

describe("Artwork lightbox", () => {
  it("increases the zoom in visible steps and resets it to 100%", () => {
    render(<Lightbox items={artworks} index={0} onClose={noop} onChange={noop} />);

    expect(screen.getByLabelText("Zoom level")).toHaveTextContent("100%");
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByLabelText("Zoom level")).toHaveTextContent("150%");
    fireEvent.click(screen.getByRole("button", { name: "Reset zoom" }));
    expect(screen.getByLabelText("Zoom level")).toHaveTextContent("100%");
  });

  it("stops zooming in at 300%", () => {
    render(<Lightbox items={artworks} index={0} onClose={noop} onChange={noop} />);

    const zoomIn = screen.getByRole("button", { name: "Zoom in" });
    for (let step = 0; step < 6; step += 1) fireEvent.click(zoomIn);

    expect(screen.getByLabelText("Zoom level")).toHaveTextContent("300%");
    expect(zoomIn).toBeDisabled();
  });

  it("places Purchase Inquire after the artwork and reveals both contact options", () => {
    render(<Lightbox items={artworks} index={0} onClose={noop} onChange={noop} />);

    const image = screen.getByRole("img", { name: artworks[0]!.alt });
    const inquiry = screen.getByRole("button", { name: /Purchase Inquire/i });
    expect(image.compareDocumentPosition(inquiry) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    fireEvent.click(inquiry);
    expect(screen.getByRole("menuitem", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      "https://wa.me/5511940593016?text=Hello%20Ruslan%2C%20regarding%20the%20art%20piece%3A%20En%20mi%20burbuja%20de%20sabidur%C3%ADa%20(In%20My%20Bubble%20of%20Wisdom)",
    );
    expect(screen.getByRole("menuitem", { name: "lanradarte@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:lanradarte@gmail.com?subject=Hello%20Ruslan%2C%20regarding%20the%20piece%20of%20art%3A%20En%20mi%20burbuja%20de%20sabidur%C3%ADa%20(In%20My%20Bubble%20of%20Wisdom)",
    );
  });

  it("carries the open artwork's own title in both inquiry links", () => {
    const painting = artworks[0]!;
    const digital = artworks.find((a) => a.id === "instrumento")!;
    expect(inquiryWhatsAppUrl(painting)).toContain(encodeURIComponent(painting.title!));
    expect(inquiryEmailUrl(painting)).toContain(encodeURIComponent(painting.title!));
    expect(inquiryWhatsAppUrl(digital)).toContain(encodeURIComponent(digital.title!));
    expect(inquiryEmailUrl(digital)).toContain(encodeURIComponent(digital.title!));
    expect(inquiryWhatsAppUrl(digital)).not.toContain(encodeURIComponent(painting.title!));
    expect(inquiryEmailUrl(digital)).not.toContain(encodeURIComponent(painting.title!));
  });

  it("blocks the browser save menu when the opened artwork is right-clicked", () => {
    render(<Lightbox items={artworks} index={0} onClose={noop} onChange={noop} />);

    const image = screen.getByRole("img", { name: artworks[0]!.alt });
    const event = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });
    image.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
  });

  it("returns to 100% when another artwork opens", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Lightbox items={artworks} index={0} onClose={noop} onChange={onChange} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    rerender(<Lightbox items={artworks} index={1} onClose={noop} onChange={onChange} />);

    expect(screen.getByLabelText("Zoom level")).toHaveTextContent("100%");
  });

  it("shows medium and dimensions, and no dimensions on digital works", () => {
    const { rerender } = render(<Lightbox items={artworks} index={0} onClose={noop} onChange={noop} />);
    expect(screen.getByText("Medium: Acrylic and oil on canvas")).toBeInTheDocument();
    expect(screen.getByText("Dimensions: 80 × 60 cm")).toBeInTheDocument();
    const digital = artworks.findIndex((a) => a.id === "instrumento");
    rerender(<Lightbox items={artworks} index={digital} onClose={noop} onChange={noop} />);
    expect(screen.getByText("Medium: DIGITAL ART")).toBeInTheDocument();
    expect(screen.queryByText(/Dimensions:/)).toBeNull();
  });
});
