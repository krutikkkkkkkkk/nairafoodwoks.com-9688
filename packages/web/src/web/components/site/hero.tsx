import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="home" className="motif grain relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      {/* warm glow */}
      <div className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(216,30,36,0.10),transparent_70%)] blur-2xl" />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-white/60 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.22em] text-brand backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          Quality · Innovation · Satisfaction
        </motion.div>

        {/* ribbon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease, delay: 0.1 }}
          className="mx-auto mb-8 w-fit"
        >
          <div className="ribbon px-9 py-3 shadow-[0_12px_30px_-10px_rgba(216,30,36,0.6)]">
            <span className="font-display text-2xl font-medium tracking-wide sm:text-3xl">
              Feel the Tradition
            </span>
          </div>
        </motion.div>

        {/* headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
          className="text-balance mx-auto max-w-4xl text-center font-display text-[44px] font-semibold leading-[1.04] tracking-tight text-ink sm:text-[68px]"
        >
          Authentic Indian flavours,{" "}
          <span className="relative whitespace-nowrap text-brand">
            ready in minutes
            <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none">
              <path d="M2 9C60 3 120 3 180 6C220 8 260 8 298 4" stroke="#C9A227" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.32 }}
          className="mx-auto mt-7 max-w-xl text-center text-[17px] leading-relaxed text-muted"
        >
          Elevate your taste buds with our wide range of ready-to-eat meals and
          frozen delights — crafted with care, made the way home tastes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.42 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#ready-to-eat"
            className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_34px_-12px_rgba(216,30,36,0.7)] transition-all hover:bg-brand-deep"
          >
            Explore the Catalog
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/50 px-7 py-3.5 text-[15px] font-semibold text-ink backdrop-blur transition-all hover:border-ink/40"
          >
            Become a Stockist
          </a>
        </motion.div>

        {/* product collage */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.5 }}
          className="relative mx-auto mt-14 max-w-4xl"
        >
          <img
            src="/assets/allproducts.png"
            alt="The full Naira Food Works range"
            className="mx-auto w-full max-w-3xl drop-shadow-[0_30px_50px_rgba(26,20,16,0.18)]"
          />
        </motion.div>
      </div>

      {/* marquee strip */}
      <div className="relative mt-12 overflow-hidden border-y border-line bg-white/50 py-3">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex gap-10">
              {["365 Days a Year", "Made Fresh in Vadodara", "100% Vegetarian", "No Artificial Preservatives", "Restaurant-Style Taste", "Just Heat & Serve"].map(
                (t, i) => (
                  <span key={`${dup}-${i}`} className="flex items-center gap-10 text-[13px] font-semibold uppercase tracking-[0.2em] text-ink/55">
                    {t}
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
