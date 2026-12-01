import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Please use no more than 100 characters for your name."),
  email: z.string().trim().email("Please enter a valid email address.").max(254, "Please enter a shorter email address."),
  message: z.string().trim().min(1, "Please enter your message.").max(5000, "Please keep your message under 5,000 characters."),
});

/** FormSubmit validates and delivers the submission; no private credentials are used in the browser. */
export async function sendContactMessage(input: unknown, recipient: string, honey = "") {
  const data = contactSchema.parse(input);
  if (honey) throw new Error("Unable to send this message. Please try again.");

  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...data, _subject: "New message — RUSLAN MK portfolio", _template: "table", _honey: honey }),
    signal: AbortSignal.timeout(30000),
  });
  const result: unknown = await response.json();
  const message = result && typeof result === "object" && "message" in result && typeof result.message === "string" ? result.message : "";
  if (response.ok && /activat|confirm your email/i.test(message)) return { activationRequired: true };
  if (!response.ok || !result || typeof result !== "object" || !("success" in result) ||
    (result.success !== true && result.success !== "true")) {
    throw new Error("Your message could not be submitted. Please try again or use the email link above.");
  }
  return { activationRequired: false };
}