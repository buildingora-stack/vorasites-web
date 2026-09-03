import { motion, useReducedMotion } from "framer-motion";
import HeroDrawing from "./HeroDrawing";
import { BtnGhost, BtnPrimary, EASE, MicroLabel, Rule, scrollToId } from "./ui";

const TITLE_BLOCK = [
  { k: "Sheet", v: "A-001 / Index" },
  { k: "Scale", v: "1 : 1" },
  { k: "Rev", v: "2025.01" },
  { k: "Practice", v: "Vorasites" },
];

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
        <span className="label-sm absolute left-1/2 top-24 -translate-x-1/2 rotate-180 whitespace-nowrap text-mute/90 [writing-mode:vertical-rl]">
          Sheet 01 — Index
        </span>
        <span className="absolute bottom-8 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-accent" />
      </div>

      <div className="relative md:pl-[var(--rail)]">
        <div className="shell">
          <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-12">
            {/* ---- left: type ---- */}
            <div className="order-1 pb-14 pt-4 lg:col-span-7 lg:pb-28 lg:pt-24 xl:pt-32">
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
                className="label mt-12 max-w-[52ch] leading-[1.9] text-mute"
              >
                Architecture · Civil · Structural · Electrical · Mechanical · Energy ·
                Geotechnical · Surveying · Hydraulic · BIM
              </motion.p>
            </div>

            {/* ---- right: drawing ---- */}
            <div className="relative order-2 lg:col-span-5">
              <div className="relative -mr-5 h-[300px] text-ink sm:h-[400px] lg:absolute lg:inset-y-0 lg:right-[-6rem] lg:h-auto lg:min-h-[620px] xl:right-[-8rem]">
                <HeroDrawing />
              </div>
            </div>
          </div>
        </div>

        {/* ---- title block ---- */}
        <div className="shell pb-0">
          <Rule />
          <dl className="grid grid-cols-2 md:grid-cols-4">
            {TITLE_BLOCK.map((c, i) => (
              <div
                key={c.k}
                className={`py-5 ${
                  i > 0 ? "md:border-l md:border-rule md:pl-6" : ""
                } ${i % 2 === 1 ? "border-l border-rule pl-5 md:pl-6" : ""} ${
                  i < 2 ? "border-b border-rule md:border-b-0" : ""
                }`}
              >
                <dt className="label-sm text-mute">{c.k}</dt>
                <dd className="tnum mt-2 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink/80">
                  {c.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
