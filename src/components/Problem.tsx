import { motion, useReducedMotion } from "framer-motion";
import { PROBLEMS } from "../lib/content";
import { EASE, MicroLabel, Reveal, Rule, Section } from "./ui";

export default function Problem() {
  const reduce = useReducedMotion();

  return (
    <Section id="problem" sheet="Sheet 02 — Diagnosis" className="border-b border-rule">
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-12">
          {/* headline column — left-weighted, asymmetric */}
          <div className="lg:col-span-7 lg:pr-10">
            <Reveal>
              <MicroLabel>The problem</MicroLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display mt-8 text-[clamp(2.1rem,5.2vw,4.1rem)]">
                Your expertise deserves a{" "}
                <span className="serif-accent font-normal text-accent">better</span> digital
                presence.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-9 max-w-[44ch] text-[1.0625rem] leading-[1.7] text-ink/70">
                The same three failures appear across architecture and engineering practices,
                regardless of size, discipline or geography.
              </p>
            </Reveal>

            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
              className="mt-16 border-l-2 border-accent pl-7 md:mt-24"
            >
              <p className="serif-accent text-[clamp(1.9rem,4.4vw,3rem)] leading-[1.1] text-ink">
                We solve all three.
              </p>
              <p className="mt-4 max-w-[40ch] text-[0.95rem] leading-[1.7] text-ink/60">
                One integrated engagement — positioning, design, visibility and conversion
                designed together rather than stitched together.
              </p>
            </motion.div>
          </div>

          {/* fail-state list — right column, offset downward */}
          <div className="lg:col-span-5 lg:pt-40">
            {PROBLEMS.map((p, i) => (
              <Reveal key={p.n} delay={0.06 * i} className="block">
                {i > 0 && <Rule className="bg-rule" />}
                <div className="group grid grid-cols-[3.25rem_1fr] gap-x-4 py-9 transition-colors duration-500">
                  <span className="label tnum pt-1.5 text-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                    {p.n}
                  </span>
                  <div>
                    <h3 className="text-[1.15rem] font-bold leading-[1.35] tracking-[-0.015em] text-ink md:text-[1.25rem]">
                      {p.title}
                    </h3>
                    <p className="mt-3.5 text-[0.9375rem] leading-[1.72] text-ink/62">
                      {p.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
            <Rule />
          </div>
        </div>
      </div>

      {/* full-bleed architectural band */}
      <div className="relative h-[38vh] min-h-[240px] w-full overflow-hidden border-t border-rule md:h-[46vh]">
        <img
          src="/images/band.jpg"
          alt="Long low modernist building in pale stone, seen straight on under overcast light"
          loading="lazy"
          className="plate-img h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0">
          <div className="shell pb-6">
            <p className="label text-paper/75">
              Fig. 02 — The standard your digital presence is measured against
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
