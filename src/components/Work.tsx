import { WORK } from "../lib/content";
import { MicroLabel, Reveal, Rule, Section } from "./ui";

export default function Work() {
  return (
    <Section id="work" sheet="Sheet 06 — Selected Work" className="border-b border-rule">
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <MicroLabel>Selected Work</MicroLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display mt-8 text-[clamp(2.1rem,5vw,3.9rem)]">
                Directions we would build{" "}
                <span className="serif-accent font-normal text-accent">for you</span>.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <Reveal delay={0.12}>
              <div className="border border-rule bg-paper-2 p-6">
                <p className="label-sm text-accent">Notice</p>
                <p className="mt-3 text-[0.875rem] leading-[1.7] text-ink/70">
                  The projects below are <strong className="font-bold">concept studies</strong>{" "}
                  produced to demonstrate direction, structure and craft. They are not client
                  work, and no performance claims are attached to them.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <Rule />

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:mt-20 lg:grid-cols-12 lg:gap-y-24">
            {WORK.map((w, i) => {
              const flipped = i % 2 === 1;
              return (
                <Reveal
                  key={w.n}
                  delay={0.04 * i}
                  className={
                    flipped ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-7 lg:col-start-1"
                  }
                >
                  <article className="group">
                    {/* plate */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-3">
                      <img
                        src={w.image}
                        alt={w.alt}
                        loading="lazy"
                        decoding="async"
                        className="plate-img h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 border border-ink/10"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-95"
                      />
                      {/* concept badge */}
                      <span className="label-sm absolute left-0 top-0 bg-ink px-3.5 py-2 text-paper">
                        {w.type}
                      </span>
                      {/* sheet index */}
                      <span className="label-sm tnum absolute bottom-4 left-4 text-paper/80">
                        Fig. 06.{w.n}
                      </span>
                      {/* corner ticks on hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      >
                        <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-paper/60" />
                        <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-paper/60" />
                        <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-paper/60" />
                        <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-paper/60" />
                      </span>
                    </div>

                    {/* meta */}
                    <div
                      className={`mt-7 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-[1fr_auto] ${
                        flipped ? "lg:pr-6" : "lg:pl-0"
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline gap-4">
                          <span className="label tnum text-accent">{w.n}</span>
                          <h3 className="text-[clamp(1.5rem,2.8vw,2.1rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
                            {w.title}
                          </h3>
                        </div>
                        <p className="mt-1.5 pl-[3.1rem] text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-accent">
                          {w.scope} / {w.type}
                        </p>
                        <p className="mt-5 max-w-[52ch] pl-[3.1rem] text-[0.9375rem] leading-[1.75] text-ink/65">
                          {w.note}
                        </p>
                      </div>
                      <ul className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
                        {w.tags.map((t) => (
                          <li
                            key={t}
                            className="label-sm whitespace-nowrap border border-rule px-3 py-1.5 text-ink/60 transition-colors duration-500 group-hover:border-accent/50 group-hover:text-ink/80"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
