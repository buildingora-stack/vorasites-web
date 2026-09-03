import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CASE_TABS } from "../lib/content";
import { EASE, MicroLabel, Reveal, Section } from "./ui";

export default function CaseStudy() {
  const [active, setActive] = useState(0);
  const tab = CASE_TABS[active];

  return (
    <Section id="case-study" sheet="Sheet 07 — Case Study" className="border-b border-rule bg-paper-2">
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <MicroLabel>Case Study — Illustrative</MicroLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display mt-8 text-[clamp(2rem,4.6vw,3.5rem)]">
                A full engagement,{" "}
                <span className="serif-accent font-normal text-accent">opened up</span>.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <Reveal delay={0.12}>
              <p className="max-w-[40ch] text-[0.9375rem] leading-[1.75] text-ink/70">
                A composite of how a typical Signature engagement is structured. It is illustrative
                — the seven chapters below describe the work we do, not a published result.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-10 border-t border-rule pt-10 md:mt-20 lg:grid-cols-12">
          {/* tab rail */}
          <div className="lg:col-span-4">
            <div
              role="tablist"
              aria-label="Case study chapters"
              className="flex snap-x gap-px overflow-x-auto border border-rule bg-rule lg:flex-col lg:gap-0 lg:overflow-visible lg:border-0 lg:bg-transparent"
            >
              {CASE_TABS.map((t, i) => {
                const on = i === active;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    id={`tab-${t.id}`}
                    aria-selected={on}
                    aria-controls={`panel-${t.id}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                        e.preventDefault();
                        setActive((i + 1) % CASE_TABS.length);
                      }
                      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                        e.preventDefault();
                        setActive((i - 1 + CASE_TABS.length) % CASE_TABS.length);
                      }
                    }}
                    className={`group flex shrink-0 snap-start items-center gap-4 whitespace-nowrap bg-paper px-5 py-4 text-left transition-colors duration-400 lg:w-full lg:border-b lg:border-rule lg:px-0 ${
                      on ? "text-ink" : "text-ink/60 hover:text-ink"
                    }`}
                  >
                    <span
                      className={`label tnum transition-colors duration-400 ${
                        on ? "text-accent" : "text-ink/55 group-hover:text-ink/80"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.82rem] font-bold uppercase tracking-[0.14em]">
                      {t.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`ml-auto hidden h-px bg-accent transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:block ${
                        on ? "w-8" : "w-0 group-hover:w-5"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab.id}
                role="tabpanel"
                id={`panel-${tab.id}`}
                aria-labelledby={`tab-${tab.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.42, ease: EASE }}
              >
                <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                  <span className="label tnum text-accent">
                    {String(active + 1).padStart(2, "0")} / 07
                  </span>
                  <span className="label-sm text-mute">{tab.label}</span>
                </div>

                <h3 className="mt-6 max-w-[20ch] text-[clamp(1.6rem,3.4vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.03em]">
                  {tab.title}
                </h3>

                <p className="mt-7 max-w-[58ch] text-[1.0625rem] leading-[1.72] text-ink/72">
                  {tab.body}
                </p>

                <ul className="mt-10 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2">
                  {tab.points.map((p, i) => (
                    <li
                      key={p}
                      className="flex items-start gap-4 bg-paper px-6 py-5 text-[0.875rem] leading-[1.6] text-ink/78"
                    >
                      <span className="label-sm tnum pt-0.5 text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                {tab.id === "objectives" && (
                  <p className="mt-8 max-w-[58ch] border-l-2 border-accent pl-5 text-[0.875rem] leading-[1.7] text-ink/60">
                    We publish no fabricated metrics, client logos or awards. On a live engagement
                    this section would carry verified figures, agreed with you before release.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
