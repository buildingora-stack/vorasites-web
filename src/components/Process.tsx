import { PROCESS } from "../lib/content";
import { MicroLabel, Reveal, Section } from "./ui";

export default function Process() {
  return (
    <Section id="process" sheet="Sheet 09 — Process" tone="ink">
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <MicroLabel tone="paper">Process</MicroLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display mt-8 text-[clamp(2.1rem,5vw,3.9rem)] text-paper">
                Discover to{" "}
                <span className="serif-accent font-normal text-accent2">launch</span>.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <Reveal delay={0.12}>
              <p className="max-w-[40ch] text-[1rem] leading-[1.75] text-muteink">
                A fixed sequence with defined outputs at every stage. You always know what is being
                decided, what you are approving, and what comes next.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 md:mt-24">
          {/* continuous rule through the timeline */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-[7px] hidden h-px bg-ruleink lg:block"
            />
            <ol className="grid grid-cols-1 gap-y-0 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-8">
              {PROCESS.map((p, i) => (
                <li
                  key={p.n}
                  className="group relative border-t border-ruleink pt-8 lg:border-t-0 lg:pt-0"
                >
                  {/* node */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-[3.5px] left-0 h-[7px] w-[7px] rotate-45 bg-accent2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-150 lg:top-[3.5px]"
                  />
                  <Reveal delay={0.06 * i} className="pb-10 lg:pr-6 lg:pt-8">
                    <span className="label tnum block text-accent2">Phase {p.n}</span>
                    <h3 className="mt-4 text-[1.5rem] font-extrabold uppercase tracking-[-0.01em] text-paper md:text-[1.75rem]">
                      {p.name}
                    </h3>
                    <p className="mt-4 max-w-[34ch] text-[0.9rem] leading-[1.72] text-muteink">
                      {p.body}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}
