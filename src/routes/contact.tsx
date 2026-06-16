import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — EduVerse Academy" },
      { name: "description", content: "Get in touch with EduVerse. We respond within 24 hours." },
      { property: "og:title", content: "Contact — EduVerse Academy" },
      { property: "og:description", content: "Questions about a course? Talk to our team." },
    ],
  }),
  component: ContactPage,
});

type Errors = { name?: string; email?: string; phone?: string; message?: string };

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e: Errors = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone)) e.phone = "Enter a valid phone number";
    if (!form.message.trim() || form.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSent(true);
    setForm({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const upd = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  return (
    <SiteLayout>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-16">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">Contact</span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">We'd love to hear from you</h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Whether you have a question about a course, need career advice or want to partner with us — drop us a line.
          </p>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* Info */}
          <div className="space-y-4">
            {[
              { icon: MapPin, title: "Visit", line: "14 Innovation Park, Bengaluru 560001, India" },
              { icon: Phone, title: "Call", line: "+91 98765 43210 · Mon–Sat, 9am – 7pm IST" },
              { icon: Mail, title: "Email", line: "hello@eduverse.academy" },
            ].map((c) => (
              <div key={c.title} className="card-elevated flex items-start gap-4 p-6">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold">{c.title}</h3>
                  <p className="text-sm text-muted-foreground">{c.line}</p>
                </div>
              </div>
            ))}

            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="EduVerse location"
                src="https://maps.google.com/maps?q=Bengaluru&t=&z=12&ie=UTF8&iwloc=&output=embed"
                className="h-72 w-full grayscale-[20%]"
                loading="lazy"
              />
            </div>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} noValidate className="card-elevated p-8">
            <h2 className="font-display text-2xl font-bold">Send us a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">We typically reply within 24 hours.</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errors.name}>
                <input value={form.name} onChange={upd("name")} type="text" className="input" placeholder="Jane Doe" />
              </Field>
              <Field label="Email" error={errors.email}>
                <input value={form.email} onChange={upd("email")} type="email" className="input" placeholder="jane@email.com" />
              </Field>
              <Field label="Phone" error={errors.phone} full>
                <input value={form.phone} onChange={upd("phone")} type="tel" className="input" placeholder="+91 98765 43210" />
              </Field>
              <Field label="Message" error={errors.message} full>
                <textarea value={form.message} onChange={upd("message")} rows={5} className="input resize-none" placeholder="Tell us how we can help…" />
              </Field>
            </div>

            <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-primary)] px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-elegant)]">
              <Send className="h-4 w-4" /> Send Message
            </button>

            {sent && (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" /> Message sent — we'll be in touch shortly.
              </div>
            )}
          </form>
        </div>
      </section>

      <style>{`.input{width:100%;border-radius:.75rem;border:1px solid var(--color-border);background:var(--color-background);padding:.75rem 1rem;font-size:.875rem;outline:none;transition:border-color .2s}.input:focus{border-color:var(--color-primary)}`}</style>
    </SiteLayout>
  );
}

function Field({ label, error, full, children }: { label: string; error?: string; full?: boolean; children: React.ReactNode }) {
  return (
    <label className={`block text-sm ${full ? "sm:col-span-2" : ""}`}>
      <span className="mb-1.5 block font-medium text-foreground/80">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
