import { SERVICES } from "../lib/content";
import { ArrowRight, MicroLabel, Reveal, Rule, Section, scrollToId } from "./ui";
import { MagneticButton } from "./ui/MagneticButton";

export default function Services() {
  return (
    <Section id="services" className="border-b border-rule">
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <MicroLabel>Services</MicroLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display mt-8 text-[clamp(2.1rem,5vw,3.9rem)]">
                Three disciplines, run as{" "}
                <span className="serif-accent font-normal text-accent">one</span> engagement.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <Reveal delay={0.12}>
              <p className="max-w-[42ch] text-[1rem] leading-[1.75] text-ink/70">
                Most firms buy these separately and discover they contradict one another. We plan
                them together, so design serves search, and search serves conversion.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 md:mt-24">
          <Rule />
          {SERVICES.map((s, i) => (
            <Reveal key={s.n} delay={0.05 * i}>
              <article className="group border-b border-rule">
                <div className="grid grid-cols-1 gap-x-10 gap-y-7 py-12 transition-colors duration-500 md:py-16 lg:grid-cols-12">
                  <div className="lg:col-span-4 lg:pr-8">
                    <div className="flex items-baseline gap-5">
                      <span className="label tnum text-accent">{s.n}</span>
                      <h3 className="text-[clamp(1.6rem,3.4vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
                        {s.title}
                      </h3>
                    </div>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="max-w-[34ch] text-[1.0625rem] font-medium leading-[1.5] text-ink/90">
                      {s.lead}
                    </p>
                    <p className="mt-4 max-w-[42ch] text-[0.9375rem] leading-[1.75] text-ink/62">
                      {s.body}
                    </p>
                    <MagneticButton distance={0.2}>
                    <button
                      onClick={() => scrollToId("enquiry")}
                      className="mt-7 inline-flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-ink/70 transition-colors duration-300 hover:text-accent"
                    >
                      Discuss this service
                      <ArrowRight className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5" />
                    </button>
                  </MagneticButton>
                  </div>

                  <div className="lg:col-span-3 lg:col-start-10">
                    <ul className="border-t border-rule">
                      {s.items.map((it) => (
                        <li
                          key={it}
                          className="flex items-center gap-3 border-b border-rule py-2.5"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 shrink-0 rotate-45 bg-accent/70 transition-colors duration-500 group-hover:bg-accent"
                          />
                          <span className="text-[0.8125rem] leading-snug text-ink/68">{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
