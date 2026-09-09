import { motion, useReducedMotion } from "framer-motion";
import { BtnGhost, BtnPrimary, EASE, MicroLabel, scrollToId } from "./ui";
import { ShaderBackground } from "./ui/willzoshader";

export default function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? undefined : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: EASE },
  });

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative border-b border-rule bg-paper">
      <ShaderBackground className="absolute inset-0 pointer-events-none" style={{
        maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.15) 25%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.7) 75%, rgba(0,0,0,0.85) 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.15) 25%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.7) 75%, rgba(0,0,0,0.85) 100%)',
      }} />
      <div className="shell relative py-10 md:py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-12">
          <div className="lg:col-span-7 lg:col-start-1">
            <motion.div {...rise(0.1)}>
              <MicroLabel>Vorasites — Digital for Architecture</MicroLabel>
            </motion.div>

            <motion.h1
              id="hero-title"
              {...rise(0.2)}
              className="display mt-6 max-w-[15ch] text-[clamp(2.6rem,7.6vw,6.1rem)]"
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
              className="mt-8 h-px w-full max-w-md origin-left bg-rule"
              aria-hidden="true"
            />

            <motion.p
              {...rise(0.42)}
              className="mt-6 max-w-[46ch] text-[1.0625rem] leading-[1.65] text-ink/72 md:text-[1.125rem]"
            >
              Premium websites, search visibility and lead systems designed specifically for
              architects and engineering firms.
            </motion.p>

            <motion.div {...rise(0.54)} className="mt-8 flex flex-wrap items-center gap-4">
              <BtnPrimary onClick={() => scrollToId("enquiry")}>Start a Project</BtnPrimary>
              <BtnGhost onClick={() => scrollToId("work")}>Explore Our Work</BtnGhost>
            </motion.div>

            <motion.p
              {...rise(0.66)}
              className="label mt-8 max-w-[58ch] leading-[1.9] text-mute"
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
    </section>
  );
}