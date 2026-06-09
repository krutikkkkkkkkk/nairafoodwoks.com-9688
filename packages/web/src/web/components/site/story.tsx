import { motion } from "motion/react";
import { Leaf, ShieldCheck, Clock3 } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const pillars = [
  { icon: Leaf, title: "Made with Care", text: "Authentic recipes, real ingredients, vegetarian goodness in every pack." },
  { icon: ShieldCheck, title: "Quality First", text: "No artificial preservatives. Hygienically prepared, sealed for freshness." },
  { icon: Clock3, title: "Ready in Minutes", text: "Just heat and serve — home-style meals without the wait." },
];

export function Story() {
  return (
    <section id="story" className="motif relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="relative"
        >
          <div className="absolute -left-3 -top-3 h-full w-full rounded-3xl border border-gold/40" />
          <div className="relative overflow-hidden rounded-3xl shadow-[0_30px_60px_-25px_rgba(26,20,16,0.4)]">
            <img src="/assets/Trio.png" alt="The Naira Food Works family" className="w-full object-cover" />
          </div>
          <div className="absolute -bottom-5 -right-4 rounded-2xl bg-brand px-6 py-4 text-white shadow-[0_18px_36px_-12px_rgba(216,30,36,0.7)]">
            <div className="font-display text-3xl font-semibold leading-none">15+</div>
            <div className="text-[12px] font-medium uppercase tracking-wide opacity-85">Years of Trust</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease, delay: 0.1 }}
        >
          <div className="mb-4 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.24em] text-brand">
            <span className="h-px w-7 bg-gold" />
            Our Story
          </div>
          <h2 className="text-balance font-display text-[36px] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[46px]">
            From our kitchen in Vadodara, to plates across Gujarat.
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-muted">
            What began as a passion for authentic, home-style Indian food has
            grown into a trusted brand serving thousands of meals every single
            day. At Naira Food Works, tradition meets convenience — every recipe
            is crafted to taste just like home, sealed fresh and ready when you
            are.
          </p>

          <div className="mt-8 space-y-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease, delay: 0.15 + i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <p.icon size={20} />
                </div>
                <div>
                  <div className="font-display text-[18px] font-semibold text-ink">{p.title}</div>
                  <div className="text-[14px] leading-relaxed text-muted">{p.text}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
