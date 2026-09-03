import { SIGNATURE_CONCEPTS } from "../lib/content";
import { MicroLabel, Reveal, Section, scrollToId } from "./ui";

/* --- bespoke linework placeholders (no stock imagery) --- */
function PortfolioPlate() {
  return (
    <svg viewBox="0 0 300 200" className="h-full w-full" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="299" height="199" stroke="currentColor" strokeOpacity="0.14" />
      {[
        [24, 22],
        [24, 76],
        [24, 130],
      ].map(([x, y], i) => (
        <g key={i} stroke="currentColor" strokeOpacity="0.45">
          <rect x={x} y={y} width={62} height={38} />
          <path
            d={`M${x} ${y + 27} L${x + 31} ${y + 10} L${x + 62} ${y + 27}`}
            strokeOpacity="0.26"
          />
          <path d={`M${x + 76} ${y + 10} h96`} strokeOpacity="0.3" />
          <path d={`M${x + 76} ${y + 22} h64`} strokeOpacity="0.2" />
          <path d={`M${x + 76} ${y + 33} h40`} strokeOpacity="0.16" />
          <circle cx={x + 192} cy={y + 18} r="5" stroke="var(--color-accent2)" strokeOpacity="0.85" />
        </g>
      ))}
      <path d="M24 182h252" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="6 4" />
    </svg>
  );
}

function ShowcaseLayers() {
  return (
    <svg viewBox="0 0 300 200" className="h-full w-full" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="299" height="199" stroke="currentColor" strokeOpacity="0.14" />
      <g stroke="currentColor" strokeOpacity="0.34">
        <rect x="30" y="28" width="150" height="122" />
        <path d="M30 89h150M105 28v122" strokeOpacity="0.15" />
        <path d="M52 130 L52 76 L96 56 L96 110 Z" />
        <path d="M96 56 L140 73 L140 127 L96 110" strokeOpacity="0.22" />
        <path d="M118 100h44v36h-44z" strokeOpacity="0.2" />
      </g>
      <g>
        <circle cx="72" cy="88" r="7" stroke="var(--color-accent2)" strokeWidth="1.2" />
        <circle cx="72" cy="88" r="2" fill="var(--color-accent2)" />
        <path
          d="M79 84 L120 60 h56"
          stroke="var(--color-accent2)"
          strokeOpacity="0.7"
          strokeWidth="1"
        />
        <circle cx="128" cy="118" r="7" stroke="var(--color-accent2)" strokeWidth="1.2" />
        <circle cx="128" cy="118" r="2" fill="var(--color-accent2)" />
      </g>
      <g stroke="currentColor" strokeOpacity="0.4">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect
              x="206"
              y={44 + i * 38}
              width="20"
              height="26"
              strokeOpacity={i === 1 ? 0.62 : 0.22}
            />
            <path d={`M236 ${51 + i * 38} h40`} strokeOpacity={i === 1 ? 0.5 : 0.2} />
            <path d={`M236 ${61 + i * 38} h26`} strokeOpacity="0.16" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function ImmersiveVolume() {
  return (
    <svg viewBox="0 0 300 200" className="h-full w-full" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="299" height="199" stroke="currentColor" strokeOpacity="0.14" />
      <g stroke="currentColor" strokeOpacity="0.3">
        <path d="M150 42 L228 82 L228 146 L150 186 L72 146 L72 82 Z" />
        <path d="M150 42 L150 106 M150 106 L228 146 M150 106 L72 146" strokeOpacity="0.2" />
        <path d="M72 82 L150 122 L228 82" strokeOpacity="0.16" strokeDasharray="5 4" />
      </g>
      <g stroke="var(--color-accent2)" strokeOpacity="0.55">
        <path d="M150 42 L228 82 M150 42 L72 82" />
        <circle cx="150" cy="42" r="3" fill="var(--color-accent2)" stroke="none" />
        <circle cx="228" cy="82" r="2.4" fill="var(--color-accent2)" strokeOpacity="0.85" />
        <circle cx="72" cy="82" r="2.4" fill="var(--color-accent2)" strokeOpacity="0.85" />
      </g>
      <g stroke="currentColor" strokeOpacity="0.14">
        <path d="M20 18h260" strokeDasharray="3 5" />
      </g>
      <text
        x="20"
        y="196"
        fill="currentColor"
        fillOpacity="0.42"
        style={{ fontFamily: "var(--font-mono)", fontSize: 8, letterSpacing: "0.18em" }}
      >
        ISO 30° — EXTENDABLE TO WEBGL
      </text>
    </svg>
  );
}

const PLATES = [PortfolioPlate, ShowcaseLayers, ImmersiveVolume];

export default function Signature() {
  return (
    <Section id="signature" sheet="Sheet 05 — Signature" tone="ink">
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <MicroLabel tone="paper">Signature Experience</MicroLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display mt-8 text-[clamp(2.1rem,5.4vw,4.2rem)] text-paper">
                When a website becomes an{" "}
                <span className="serif-accent font-normal text-accent2">experience</span>.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <Reveal delay={0.12}>
              <p className="max-w-[38ch] text-[1rem] leading-[1.75] text-muteink">
                For firms wanting more than a conventional website. Three directions, each built on
                an architecture that can carry real-time 3D when the practice is ready.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px border border-ruleink bg-ruleink md:mt-20 md:grid-cols-3">
          {SIGNATURE_CONCEPTS.map((c, i) => {
            const Plate = PLATES[i];
            return (
              <Reveal key={c.n} delay={0.07 * i} className="bg-ink">
                <article className="group flex h-full flex-col p-7 transition-colors duration-500 hover:bg-plate md:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="label tnum text-accent2">{c.n}</span>
                    <span className="label-sm text-right text-muteink/85">{c.meta}</span>
                  </div>
                  <div className="mt-7 aspect-[3/2] w-full overflow-hidden text-paper">
                    <div className="h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                      <Plate />
                    </div>
                  </div>
                  <h3 className="mt-8 text-[1.3rem] font-extrabold leading-[1.2] tracking-[-0.02em] text-paper md:text-[1.45rem]">
                    {c.title}
                  </h3>
                  <p className="mt-3.5 text-[0.9rem] leading-[1.72] text-muteink">{c.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-14">
          <div className="flex flex-col items-start justify-between gap-6 border-t border-ruleink pt-9 md:flex-row md:items-center">
            <p className="max-w-[52ch] text-[0.9rem] leading-[1.7] text-muteink">
              Every concept above is illustrative. On a Signature engagement the direction is drawn
              from your own projects, drawing set and way of working.
            </p>
            <button
              onClick={() => scrollToId("enquiry")}
              className="group inline-flex shrink-0 items-center gap-3 border border-paper/35 px-7 py-4 text-[0.78rem] font-bold uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-paper hover:text-ink"
            >
              Enquire about Signature
              <span
                aria-hidden="true"
                className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
              >
                →
              </span>
            </button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
