import { useState, type FormEvent } from "react";
import { z } from "zod";
import { artist } from "@/content/artist";

/** Visitor messages are relayed to the artist's inbox by FormSubmit (no backend). */
const ENDPOINT = `https://formsubmit.co/ajax/${artist.email}`;

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please write a message").max(2000),
});

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border-0 border-b border-ink-muted bg-transparent px-0 py-2 font-display text-lg text-ink-foreground placeholder:text-ink-muted/70 focus:border-ink-foreground focus:outline-hidden";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("_honey")) return;
    const parsed = schema.safeParse({ name: fd.get("name"), email: fd.get("email"), message: fd.get("message") });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          _subject: `New message from ${parsed.data.name} — ${artist.name} website`,
          _replyto: parsed.data.email,
          _template: "table",
        }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setError("Your message could not be sent. Please try again or write by email.");
      setStatus("error");
    }
  }

  return (
    <section aria-labelledby="direct-message" className="mt-16 border-t border-ink-muted/40 pt-10">
      <h3 id="direct-message" className="label-caps text-ink-muted">Send a message directly to the artist</h3>
      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-6">
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block">
            <span className="label-caps text-ink-muted">Name</span>
            <input name="name" type="text" required maxLength={100} autoComplete="name" className={field} />
          </label>
          <label className="block">
            <span className="label-caps text-ink-muted">Email</span>
            <input name="email" type="email" required maxLength={255} autoComplete="email" className={field} />
          </label>
        </div>
        <label className="block">
          <span className="label-caps text-ink-muted">Message</span>
          <textarea name="message" required maxLength={2000} rows={4} className={`${field} resize-none`} />
        </label>
        <div className="flex flex-wrap items-center gap-6">
          <button
            type="submit"
            disabled={status === "sending"}
            className="label-caps border-b border-ink-muted pb-1 text-ink-foreground transition-colors hover:border-ink-foreground disabled:opacity-50"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" aria-live="polite" className="font-display text-base text-ink-muted">
            {status === "sent" && "Thank you — your message has been sent."}
            {status === "error" && error}
          </p>
        </div>
      </form>
    </section>
  );
}
