import { afterEach, describe, expect, it, vi } from "vitest";
import { sendContactMessage } from "@/lib/contact-form";

const valid = { name: "Portfolio test", email: "visitor@example.com", message: "A test portfolio enquiry." };
afterEach(() => vi.unstubAllGlobals());

describe("Contact relay", () => {
  it("sends validated visitor details to the owner's email relay", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: "true" }) });
    vi.stubGlobal("fetch", fetcher);
    await sendContactMessage(valid, "lanradarte@gmail.com");
    expect(fetcher.mock.calls[0]?.[0]).toBe("https://formsubmit.co/ajax/lanradarte%40gmail.com");
    const options = fetcher.mock.calls[0]?.[1];
    expect(JSON.parse(options.body)).toMatchObject(valid);
  });

  it("does not submit invalid visitor inputs", async () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    await expect(sendContactMessage({ ...valid, email: "invalid" }, "lanradarte@gmail.com")).rejects.toThrow();
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("does not report a rejected relay response as successful", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: "false" }) }));
    await expect(sendContactMessage(valid, "lanradarte@gmail.com")).rejects.toThrow();
  });

  it("distinguishes activation pending from delivery", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: "false", message: "This form needs Activation. We've sent you an email containing an 'Activate Form' link." }) }));
    expect(await sendContactMessage(valid, "lanradarte@gmail.com")).toEqual({ activationRequired: true });
  });
});