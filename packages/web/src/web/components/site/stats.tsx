import { motion } from "motion/react";
import { stats } from "../../data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-cream sm:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-brand/30 blur-[90px]" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-gold/20 blur-[90px]" />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="mb-12 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-2 text-[12px] font-semibold uppercase tracking-[0.24em] text-gold">
            <span className="h-px w-7 bg-gold/60" />
            Crafting Culinary Excellence
            <span className="h-px w-7 bg-gold/60" />
          </div>
          <h2 className="text-balance mx-auto max-w-2xl font-display text-[34px] font-semibold leading-tight text-cream sm:text-[44px]">
            A legacy of taste, quality &amp; innovation.
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease, delay: i * 0.1 }}
              className={`flex flex-col items-center text-center ${
                i < stats.length - 1 ? "lg:border-r lg:border-cream/15" : ""
              }`}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cream/8 ring-1 ring-cream/15">
                <img src={s.icon} alt="" className="h-7 w-7 [filter:invert(1)_sepia(1)_saturate(0)_brightness(1.6)]" />
              </div>
              <div className="font-display text-[42px] font-semibold leading-none text-cream sm:text-[52px]">
                {s.value}
              </div>
              <div className="mt-2 text-[14px] font-medium uppercase tracking-wide text-cream/65">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
          className="mx-auto mt-16 max-w-3xl text-balance text-center font-display text-[20px] italic leading-relaxed text-cream/80 sm:text-[24px]"
        >
          “Our commitment to serving food knows no bounds — we're here 365 out of
          365 days, ensuring that even when the world stops turning, your
          satisfaction never will.”
        </motion.p>
      </div>
    </section>
  );
}
