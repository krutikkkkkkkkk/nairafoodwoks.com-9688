import { MapPin, Mail, Phone } from "lucide-react";
import { contact } from "../../data";

const links = [
  { label: "Home", href: "#home" },
  { label: "Ready to Eat", href: "#ready-to-eat" },
  { label: "Frozen", href: "#frozen" },
  { label: "Our Story", href: "#story" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="relative mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.3fr]">
          <div>
            <img src="/assets/Logo.png" alt="Naira Food Works" className="h-16 w-auto rounded-xl bg-white/95 p-2" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-cream/65">
              Authentic Indian ready-to-eat and frozen food — crafted with care,
              made the way home tastes. Feel the Tradition.
            </p>
            <div className="ribbon mt-6 inline-block px-5 py-1.5">
              <span className="font-script text-xl">Feel the Tradition</span>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-gold">Explore</h4>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[15px] text-cream/70 transition-colors hover:text-cream">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-gold">Get in Touch</h4>
            <div className="space-y-4 text-[15px] text-cream/70">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand" />
                <span className="leading-relaxed">{contact.company}, {contact.address}</span>
              </div>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 transition-colors hover:text-cream">
                <Mail size={18} className="shrink-0 text-brand" />
                {contact.email}
              </a>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 transition-colors hover:text-cream">
                <Phone size={18} className="shrink-0 text-brand" />
                {contact.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-7 text-[13px] text-cream/50 sm:flex-row">
          <span>© {new Date().getFullYear()} Naira Food Works. All rights reserved.</span>
          <span>Made fresh in Vadodara, Gujarat · 365 days a year</span>
        </div>
      </div>
    </footer>
  );
}
