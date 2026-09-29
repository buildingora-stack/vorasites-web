import { PACKAGES } from "../lib/content";
import { MicroLabel, Reveal, Rule, Section, scrollToId } from "./ui";
import { MagneticButton } from "./ui/MagneticButton";

export default function Packages({
  onSelect,
  selected,
}: {
  onSelect: (id: string) => void;
  selected: string;
}) {
  return (
    <Section id="packages" className="border-b border-rule">
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <MicroLabel>Packages</MicroLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display mt-8 text-[clamp(2.1rem,5vw,3.9rem)]">
                Four levels of{" "}
                <span className="serif-accent font-normal text-accent">engagement</span>.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <Reveal delay={0.12}>
              <p className="max-w-[40ch] text-[0.9375rem] leading-[1.75] text-ink/70">
                Every engagement is scoped after discovery, so we do not publish fixed prices.
                The package describes depth and coverage — the proposal sets the number.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 md:mt-20">
          <Rule />

          <div className="grid grid-cols-1 gap-px bg-rule md:grid-cols-2 xl:grid-cols-4">
            {PACKAGES.map((p, i) => {
              const isSel = selected === p.id;
              return (
                <Reveal
                  key={p.id}
                  delay={0.05 * i}
                  className={p.featured ? "bg-ink" : "bg-paper"}
                >
                  <article
                    className={`group relative flex h-full flex-col p-7 transition-colors duration-500 md:p-8 ${
                      p.featured
                        ? "bg-ink text-paper"
                        : "bg-paper text-ink hover:bg-paper-2"
                    }`}
                  >
                    {p.featured && (
                      <span className="label-sm absolute right-0 top-0 bg-accent px-3.5 py-2 text-paper">
                        {p.tag}
                      </span>
                    )}

                    <div className="flex items-baseline gap-3">
                      <span
                        className={`label tnum ${p.featured ? "text-accent2" : "text-accent"}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3
                      className={`mt-5 text-[1.75rem] font-extrabold uppercase tracking-[-0.02em] md:text-[2rem] ${
                        p.featured ? "serif-accent font-normal normal-case tracking-[-0.01em] text-paper" : ""
                      }`}
                    >
                      {p.name}
                    </h3>

                    <p
                      className={`mt-4 min-h-[3.5rem] max-w-[30ch] text-[0.9375rem] leading-[1.6] ${
                        p.featured ? "text-paper/85" : "text-ink/70"
                      }`}
                    >
                      {p.lead}
                    </p>

                    <p
                      className={`label-sm mt-5 border-y py-3 ${
                        p.featured ? "border-ruleink text-muteink" : "border-rule text-mute"
                      }`}
                    >
                      {p.engagement}
                    </p>

                    <ul className="mt-6 flex-1">
                      {p.features.map((f) => (
                        <li
                          key={f}
                          className={`flex items-start gap-3 border-b py-2.5 ${
                            p.featured ? "border-ruleink/80" : "border-rule/70"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-[7px] h-1 w-1 shrink-0 rotate-45 ${
                              p.featured ? "bg-accent2" : "bg-accent/70"
                            }`}
                          />
                          <span
                            className={`text-[0.8125rem] leading-snug ${
                              p.featured ? "text-paper/78" : "text-ink/68"
                            }`}
                          >
                            {f}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <MagneticButton distance={0.2} fullWidth>
                      <button
                        onClick={() => {
                          onSelect(p.id);
                          scrollToId("enquiry");
                        }}
                        className={`mt-8 flex w-full items-center justify-between gap-3 border px-5 py-3.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] transition-colors duration-300 ${
                          p.featured
                            ? "border-paper/40 text-paper hover:bg-paper hover:text-ink"
                            : isSel
                              ? "border-accent bg-accent text-paper"
                              : "border-ink/25 text-ink hover:bg-ink hover:text-paper"
                        }`}
                      >
                        {isSel ? "Selected" : "Enquire"}
                        <span aria-hidden="true">→</span>
                      </button>
                    </MagneticButton>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[70ch] text-[0.8125rem] leading-[1.7] text-mute">
              Not sure which level fits? Describe the firm and the ambition in the enquiry form —
              we will recommend a scope rather than sell you the largest one.
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
