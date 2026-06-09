import { motion } from "motion/react";
import type { Product } from "../../data";

const ease = [0.22, 1, 0.36, 1] as const;

function ProductCard({ p, i }: { p: Product; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease, delay: (i % 3) * 0.08 }}
      className="group relative overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_20px_-8px_rgba(26,20,16,0.12)] transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-18px_rgba(26,20,16,0.28)]"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        {p.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand shadow-sm backdrop-blur">
            {p.badge}
          </span>
        )}
      </div>
      <div className="px-5 pb-5 pt-4">
        <h3 className="font-display text-[21px] font-semibold leading-tight text-ink">
          {p.name}
        </h3>
        <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{p.tagline}</p>
        <span className="mt-3 block h-[2px] w-9 rounded bg-brand transition-all duration-400 group-hover:w-16" />
      </div>
    </motion.div>
  );
}

export function Catalog({
  id,
  eyebrow,
  title,
  subtitle,
  products,
  alt = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  products: Product[];
  alt?: boolean;
}) {
  return (
    <section
      id={id}
      className={`motif relative py-20 sm:py-28 ${alt ? "bg-cream-2" : "bg-cream"}`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-2 text-[12px] font-semibold uppercase tracking-[0.24em] text-brand">
            <span className="h-px w-7 bg-gold" />
            {eyebrow}
            <span className="h-px w-7 bg-gold" />
          </div>
          <h2 className="text-balance font-display text-[38px] font-semibold leading-[1.08] tracking-tight text-ink sm:text-[48px]">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[16px] leading-relaxed text-muted">
            {subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
