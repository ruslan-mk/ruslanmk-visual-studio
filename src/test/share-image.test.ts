import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";
import ogPreview from "@/assets/og-preview.jpg.asset.json";

type MetaEntry = { property?: string; name?: string; content?: string };

/**
 * Link previews (WhatsApp, X, LinkedIn) only render when the share image is a
 * full web address — a CDN path like "/__l5e/..." is invisible to their crawlers.
 */
async function meta(property: string): Promise<string | undefined> {
  const head = await Route.options.head?.({} as never);
  const entries = (head?.meta ?? []) as MetaEntry[];
  return entries.find((m) => m.property === property || m.name === property)?.content;
}

describe("Homepage share image", () => {
  it("publishes an absolute og:image so messaging apps can render the preview", async () => {
    const url = await meta("og:image");
    expect(url).toBeDefined();
    expect(url?.startsWith("https://ruslanmk-visual-studio.lovable.app")).toBe(true);
    expect(url?.endsWith(ogPreview.url)).toBe(true);
  });

  it("shows the same picture to X as to WhatsApp", async () => {
    expect(await meta("twitter:image")).toBe(await meta("og:image"));
  });
});
