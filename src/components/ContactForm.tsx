import { useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { artist } from "@/content/artist";
import { contactSchema, sendContactMessage } from "@/lib/contact-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const fieldClass = "rounded-none border-0 border-b border-ink-muted bg-transparent px-0 text-ink-foreground shadow-none focus-visible:ring-ink-foreground placeholder:text-ink-muted md:text-base";

export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [failed, setFailed] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const parsed = contactSchema.safeParse({ name: fields.get("name"), email: fields.get("email"), message: fields.get("message") });
    setStatus("");
    setFailed(false);
    if (!parsed.success) {
      setFailed(true);
      setStatus(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setSending(true);
    try {
      const result = await sendContactMessage(parsed.data, artist.email, String(fields.get("_honey") ?? ""));
      if (result.activationRequired) {
        setStatus("Email delivery is awaiting activation by the site owner. Please use the email link above for now.");
      } else {
        setStatus("Thank you. Your message has been submitted.");
        form.reset();
      }
    } catch {
      setFailed(true);
      setStatus("Your message could not be submitted. Please try again or use the email link above.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section aria-labelledby="contact-form-title" className="mt-16 border-t border-ink-muted/40 pt-10">
      <h3 id="contact-form-title" className="font-display text-3xl font-light">Tell Me What You Think</h3>
      <form onSubmit={submit} className="mt-8 space-y-6" aria-busy={sending}>
        <fieldset disabled={sending} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="label-caps text-ink-muted">Name</label>
              <Input id="contact-name" name="name" autoComplete="name" required maxLength={100} className={`${fieldClass} mt-2 h-11`} />
            </div>
            <div>
              <label htmlFor="contact-email" className="label-caps text-ink-muted">Email</label>
              <Input id="contact-email" type="email" name="email" autoComplete="email" required maxLength={254} className={`${fieldClass} mt-2 h-11`} />
            </div>
          </div>
          <div>
            <label htmlFor="contact-message" className="label-caps text-ink-muted">Message</label>
            <Textarea id="contact-message" name="message" required maxLength={5000} rows={4} className={`${fieldClass} mt-2 min-h-32 resize-y`} />
          </div>
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        </fieldset>
        <Button type="submit" variant="link" disabled={sending} className="label-caps h-11 rounded-none border-b border-ink-muted px-0 text-ink-foreground hover:border-ink-foreground hover:no-underline focus-visible:ring-ink-foreground">
          {sending ? <LoaderCircle aria-hidden="true" className="animate-spin motion-reduce:animate-none" /> : <ArrowUpRight aria-hidden="true" />}
          {sending ? "Sending…" : "Send Message"}
        </Button>
        <p role={failed ? "alert" : "status"} aria-live="polite" className="min-h-12 text-sm leading-relaxed text-ink-muted">{status}</p>
      </form>
    </section>
  );
}