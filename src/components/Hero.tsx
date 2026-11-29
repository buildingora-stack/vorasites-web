import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BtnGhost, BtnPrimary, EASE, MicroLabel, scrollToId } from "./ui";
import { ShaderBackground } from "./ui/willzoshader";
import { MagneticButton } from "./ui/MagneticButton";

const Tesseract = lazy(() => import("./ui/tesseract"));

export default function Hero() {
  const reduce = useReducedMotion();
  const [show3D, setShow3D] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handler = (e: MediaQueryListEvent) => setShow3D(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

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
      <div className="shell relative py-8 md:py-10 lg:py-12">
        <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-12">
          <div className="lg:col-span-7 lg:col-start-1">
            <motion.div {...rise(0.1)} className="mt-12 md:mt-10">
              <MicroLabel>Vorasites — Digital for Architecture</MicroLabel>
            </motion.div>

              <motion.h1
              id="hero-title"
              {...rise(0.2)}
              className="display mt-6 max-w-[28ch] text-[clamp(2.25rem,6.5vw,3.6rem)] leading-[1.15] md:mt-8 md:text-[clamp(2.5rem,5vw,3.6rem)]"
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
              className="mt-5 h-px w-full max-w-md origin-left bg-rule"
              aria-hidden="true"
            />

            <motion.p
              {...rise(0.42)}
              className="mt-6 max-w-[46ch] text-[1rem] leading-[1.6] text-ink/72 md:mt-5 md:text-[1.0625rem]"
            >
              Premium websites, search visibility and lead systems designed specifically for
              architects and engineering firms.
            </motion.p>

            <motion.div {...rise(0.54)} className="mt-6 flex flex-wrap items-center gap-4">
              <MagneticButton distance={0.25}>
                <BtnPrimary onClick={() => scrollToId("enquiry")}>Start a Project</BtnPrimary>
              </MagneticButton>
              <MagneticButton distance={0.25}>
                <BtnGhost onClick={() => scrollToId("work")}>Explore Our Work</BtnGhost>
              </MagneticButton>
            </motion.div>

            <motion.p
              {...rise(0.66)}
              className="label mt-6 flex flex-wrap gap-x-1.5 gap-y-1.5 max-w-[58ch] pr-28 leading-[1.35] tracking-[0.22em] text-mute text-[0.72rem] uppercase md:pr-0 md:mt-5"
            >
              {["Architecture", "Civil & Structural", "MEP Engineering", "Energy", "Geotechnical", "Surveying", "Hydraulics", "BIM"].map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: 0.66 + i * 0.06, ease: EASE }}
                  className="text-ink/60"
                >
                  {i > 0 && <span className="text-[#4e6e68] mx-1.5">·</span>}
                  {item}
                </motion.span>
              ))}
            </motion.p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-center hidden lg:block">
            <div className="h-[380px] w-full rounded-2xl overflow-hidden border border-rule/50 shadow-sm">
              {show3D ? (
                <Suspense fallback={<div className="w-full h-full bg-paper" />}>
                  <Tesseract />
                </Suspense>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}