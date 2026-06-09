import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { reviews } from "../../data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reviews() {
  const [active, setActive] = useState(0);
  const go = (dir: number) =>
    setActive((a) => (a + dir + reviews.length) % reviews.length);

  const r = reviews[active];

  return (
    <section id="reviews" className="relative overflow-hidden bg-cream-2 py-20 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-brand/5 blur-3xl" />
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="mb-12 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-2 text-[12px] font-semibold uppercase tracking-[0.24em] text-brand">
            <span className="h-px w-7 bg-gold" />
            Reviews
            <span className="h-px w-7 bg-gold" />
          </div>
          <h2 className="text-balance font-display text-[38px] font-semibold leading-tight tracking-tight text-ink sm:text-[48px]">
            What our customers say
          </h2>
        </motion.div>

        <div className="relative mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease }}
              className="relative rounded-3xl border border-line bg-white px-7 py-10 text-center shadow-[0_24px_60px_-30px_rgba(26,20,16,0.35)] sm:px-12 sm:py-12"
            >
              <Quote className="mx-auto mb-5 text-brand/25" size={46} />
              <div className="mb-5 flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-balance font-display text-[20px] italic leading-relaxed text-ink sm:text-[24px]">
                “{r.quote}”
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <img
                  src={r.img}
                  alt={r.name}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-brand/20"
                />
                <div className="text-left">
                  <div className="font-display text-[18px] font-semibold text-ink">{r.name}</div>
                  <div className="text-[13px] font-medium text-muted">{r.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-all hover:border-brand hover:bg-brand hover:text-white"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Review ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === active ? "w-7 bg-brand" : "w-2 bg-ink/20 hover:bg-ink/40"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-all hover:border-brand hover:bg-brand hover:text-white"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
