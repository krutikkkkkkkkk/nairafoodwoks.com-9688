import { useState } from "react";
import { motion } from "motion/react";
import { useMutation } from "@tanstack/react-query";
import { MapPin, Mail, Phone, Send, CheckCircle2, Loader2 } from "lucide-react";
import { api } from "../../lib/api";
import { contact } from "../../data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: async (data: typeof form) => {
      const res = await api.contact.$post({ json: data });
      const body = await res.json();
      if (!res.ok || !("success" in body) || !body.success) {
        throw new Error(("error" in body && body.error) || "Something went wrong.");
      }
      return body;
    },
    onError: (e: Error) => setError(e.message),
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    mutation.mutate(form);
  };

  const info = [
    { icon: MapPin, label: "Visit Us", value: contact.address },
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: "Call", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
  ];

  return (
    <section id="contact" className="motif relative bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* left: info */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="mb-4 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.24em] text-brand">
              <span className="h-px w-7 bg-gold" />
              Contact Us
            </div>
            <h2 className="text-balance font-display text-[36px] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[46px]">
              Have a question? We'd love to hear from you.
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted">
              Stockist enquiries, bulk orders, or just a hello — send us a
              message and we'll respond as soon as possible.
            </p>

            <div className="mt-9 space-y-5">
              {info.map((it) => (
                <div key={it.label} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <it.icon size={19} />
                  </div>
                  <div>
                    <div className="text-[12px] font-semibold uppercase tracking-wide text-muted">{it.label}</div>
                    {it.href ? (
                      <a href={it.href} className="text-[15px] font-medium text-ink transition-colors hover:text-brand">
                        {it.value}
                      </a>
                    ) : (
                      <div className="max-w-sm text-[15px] font-medium leading-relaxed text-ink">{it.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* right: form */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="rounded-3xl border border-line bg-white p-7 shadow-[0_24px_60px_-30px_rgba(26,20,16,0.3)] sm:p-9"
          >
            {mutation.isSuccess ? (
              <div className="flex flex-col items-center justify-center py-14 text-center">
                <CheckCircle2 size={56} className="mb-4 text-leaf" />
                <h3 className="font-display text-2xl font-semibold text-ink">Message sent!</h3>
                <p className="mt-2 max-w-xs text-[15px] text-muted">
                  Thank you for reaching out. The Naira Food Works team will get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    mutation.reset();
                    setForm({ name: "", email: "", message: "" });
                  }}
                  className="mt-6 rounded-full border border-ink/15 px-6 py-2.5 text-[14px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <Field label="Full Name">
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-[15px] text-ink outline-none transition-all placeholder:text-muted/60 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15"
                  />
                </Field>
                <Field label="Email Address">
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-[15px] text-ink outline-none transition-all placeholder:text-muted/60 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15"
                  />
                </Field>
                <Field label="Message">
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us how we can help…"
                    className="w-full resize-none rounded-xl border border-line bg-cream/50 px-4 py-3 text-[15px] text-ink outline-none transition-all placeholder:text-muted/60 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15"
                  />
                </Field>

                {error && (
                  <p className="rounded-lg bg-brand/8 px-4 py-2.5 text-[14px] font-medium text-brand">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_34px_-12px_rgba(216,30,36,0.7)] transition-all hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={17} className="transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-semibold text-ink">{label}</span>
      {children}
    </label>
  );
}
