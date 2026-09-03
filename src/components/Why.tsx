import { WHY } from "../lib/content";
import { MicroLabel, Reveal, Rule, Section } from "./ui";

export default function Why() {
  return (
    <Section id="about" sheet="Sheet 08 — Why Vorasites" className="border-b border-rule">
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-12">
          {/* editorial pull column */}
          <div className="lg:col-span-5 lg:pr-6">
            <Reveal>
              <MicroLabel>Why VORASITES</MicroLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display mt-8 text-[clamp(2.1rem,4.8vw,3.7rem)]">
                We only do{" "}
                <span className="serif-accent font-normal text-accent">this</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-9 max-w-[40ch] text-[1.0625rem] leading-[1.7] text-ink/70">
                Architecture and engineering firms are not generic businesses. The buying decision
                is long, technical and made by principals. A studio that designs for SaaS cannot
                read that process — we spend every working day inside it.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <figure className="mt-14 border-t border-rule pt-9">
                <blockquote className="serif-accent text-[clamp(1.5rem,3vw,2.1rem)] leading-[1.25] text-ink">
                  “Precision is not a style choice. It is the standard your clients already work
                  to.”
                </blockquote>
                <figcaption className="label mt-6 text-mute">
                  VORASITES — Studio principle
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* tenets */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Rule />
            {WHY.map((w, i) => (
              <Reveal key={w.n} delay={0.05 * i}>
                <div className="group grid grid-cols-[3.25rem_1fr] gap-x-4 border-b border-rule py-9 md:grid-cols-[4rem_1fr] md:gap-x-6">
                  <span className="label tnum pt-2 text-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                    {w.n}
                  </span>
                  <div>
                    <h3 className="text-[1.35rem] font-extrabold leading-[1.25] tracking-[-0.02em] md:text-[1.6rem]">
                      {w.title}
                    </h3>
                    <p className="mt-4 max-w-[48ch] text-[0.9375rem] leading-[1.75] text-ink/65">
                      {w.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
