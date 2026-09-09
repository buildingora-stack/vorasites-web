import { motion, useReducedMotion } from "framer-motion";
import { BtnGhost, BtnPrimary, EASE, MicroLabel, scrollToId } from "./ui";


export default function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? undefined : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: EASE },
  });

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-rule bg-paper pt-[var(--header-h)]"
    >
      {/* architectural grid lines behind the composition */}
      <div
        aria-hidden="true"
        className="grid-overlay pointer-events-none absolute inset-0 opacity-70 md:pl-[var(--rail)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[var(--rail)] border-r border-rule md:block"
      >
        <span className="absolute bottom-8 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-accent" />
      </div>

      <div className="relative md:pl-[var(--rail)]">
        <div className="shell">
          <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-12">
            {/* ---- content ---- */}
            <div className="order-1 pb-14 pt-4 lg:col-span-8 lg:col-start-3 lg:pb-28 lg:pt-24 xl:col-span-8 xl:col-start-3 xl:pt-32">
              <motion.div {...rise(0.1)}>
                <MicroLabel>Vorasites — Digital for Architecture</MicroLabel>
              </motion.div>

              <motion.h1
                id="hero-title"
                {...rise(0.2)}
                className="display mt-8 max-w-[15ch] text-[clamp(2.6rem,7.6vw,6.1rem)]"
              >
                Digital experiences built for firms that build{" "}
                <span className="serif-accent font-normal tracking-[-0.015em] text-accent">
                  the future
                </span>
                .
              </motion.h1>

              <motion.div
                initial={reduce ? undefined : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
                className="mt-10 h-px w-full max-w-md origin-left bg-rule"
                aria-hidden="true"
              />

              <motion.p
                {...rise(0.42)}
                className="mt-8 max-w-[46ch] text-[1.0625rem] leading-[1.65] text-ink/72 md:text-[1.125rem]"
              >
                Premium websites, search visibility and lead systems designed specifically for
                architects and engineering firms.
              </motion.p>

              <motion.div {...rise(0.54)} className="mt-11 flex flex-wrap items-center gap-4">
                <BtnPrimary onClick={() => scrollToId("enquiry")}>Start a Project</BtnPrimary>
                <BtnGhost onClick={() => scrollToId("work")}>Explore Our Work</BtnGhost>
              </motion.div>

              <motion.p
                {...rise(0.66)}
                className="label mt-12 max-w-[58ch] leading-[1.9] text-mute"
              >
                {["Architecture", "Civil & Structural", "MEP Engineering", "Energy", "Geotechnical", "Surveying", "Hydraulics", "BIM"].map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: 0.66 + i * 0.06, ease: EASE }}
                  >
                    {i > 0 && " · "}
                    {item}
                  </motion.span>
                ))}
              </motion.p>
            </div>
          </div>
        </div>
        </div>
    </section>
  );
}
