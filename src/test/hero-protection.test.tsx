import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";

async function renderHome() {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ["/"] }),
    context: { queryClient: new QueryClient() },
  });
  await router.load();
  render(<RouterProvider router={router} />);
}

function heroImage() {
  const [button] = screen.getAllByRole("button", { name: "Open artwork in full view" });
  if (!button) throw new Error("Missing hero artwork trigger");
  const image = button.querySelector("img");
  if (!image) throw new Error("Missing hero image");
  return image;
}

describe("Homepage hero artwork protection", () => {
  it("blocks the save menu on the hero artwork", async () => {
    await renderHome();
    const event = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });
    heroImage().dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });

  it("prevents dragging the hero artwork", async () => {
    await renderHome();
    expect((heroImage() as HTMLImageElement).draggable).toBe(false);
  });

  it("still opens the hero artwork in the viewer", async () => {
    await renderHome();
    const [button] = screen.getAllByRole("button", { name: "Open artwork in full view" });
    if (!button) throw new Error("Missing hero artwork trigger");
    fireEvent.click(button);
    expect(screen.getByRole("dialog")).toBeTruthy();
  });
});
