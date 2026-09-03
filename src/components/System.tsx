import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SYSTEM } from "../lib/content";
import { EASE, MicroLabel, Reveal, Section } from "./ui";

export default function System() {
  const [active, setActive] = useState(0);
  const current = SYSTEM[active];

  return (
    <Section id="system" sheet="Sheet 03 — System" tone="ink">
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:pr-8">
            <Reveal>
              <MicroLabel tone="paper">The VORASITES System</MicroLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display mt-8 text-[clamp(2.1rem,5vw,3.9rem)] text-paper">
                From expertise to digital{" "}
                <span className="serif-accent font-normal text-accent2">authority</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-[42ch] text-[1rem] leading-[1.75] text-muteink">
                Five stages, run in sequence. Each one produces a defined set of decisions and
                documents — nothing moves forward on taste alone.
              </p>
            </Reveal>

            {/* large active stage number */}
            <div className="mt-14 hidden lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.n}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <span aria-hidden="true" className="display block text-[7.5rem] leading-[0.8] text-paper/25 tnum select-none">
                    {current.n}
                  </span>
                  <p className="label mt-6 text-accent2">Stage {current.n} of 05</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* stage list */}
          <div className="lg:col-span-7">
            <div className="border-t border-ruleink">
              {SYSTEM.map((s, i) => {
                const open = i === active;
                return (
                  <Reveal key={s.n} delay={0.05 * i}>
                    <div className="border-b border-ruleink">
                      <h3>
                        <button
                          onClick={() => setActive(open ? active : i)}
                          aria-expanded={open}
                          aria-controls={`stage-panel-${s.n}`}
                          className="group flex w-full items-center gap-5 py-6 text-left md:gap-8 md:py-7"
                        >
                          <span
                            className={`label tnum shrink-0 transition-colors duration-400 ${
                              open ? "text-accent2" : "text-muteink/85 group-hover:text-muteink"
                            }`}
                          >
                            {s.n}
                          </span>
                          <span
                            className={`flex-1 text-[1.35rem] font-extrabold uppercase tracking-[-0.01em] transition-colors duration-400 md:text-[1.85rem] ${
                              open ? "text-paper" : "text-paper/55 group-hover:text-paper/85"
                            }`}
                          >
                            {s.name}
                          </span>
                          <span
                            aria-hidden="true"
                            className="relative h-3 w-3 shrink-0"
                          >
                            <span
                              className={`absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 transition-colors duration-400 ${
                                open ? "bg-accent2" : "bg-muteink"
                              }`}
                            />
                            <span
                              className={`absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 transition-all duration-500 ${
                                open ? "scale-y-0 bg-accent2" : "bg-muteink"
                              }`}
                            />
                          </span>
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            id={`stage-panel-${s.n}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.5, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="grid grid-cols-1 gap-x-8 gap-y-6 pb-9 md:grid-cols-[1fr_15rem] md:pl-[3.6rem]">
                              <div>
                                <p className="max-w-[42ch] text-[1.0625rem] font-medium leading-[1.5] text-paper/90">
                                  {s.lead}
                                </p>
                                <p className="mt-4 max-w-[46ch] text-[0.9375rem] leading-[1.75] text-muteink">
                                  {s.body}
                                </p>
                              </div>
                              <ul className="space-y-0 border-t border-ruleink md:border-l md:border-t-0 md:pl-6">
                                {s.outputs.map((o) => (
                                  <li
                                    key={o}
                                    className="flex items-center gap-3 border-b border-ruleink py-2.5 last:border-b-0"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="h-1 w-1 shrink-0 rotate-45 bg-accent2"
                                    />
                                    <span className="text-[0.8125rem] leading-snug text-muteink">
                                      {o}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
