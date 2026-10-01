import { AUDIENCE_EXTENDED } from "../lib/content";

export default function AudienceBar() {
  const run = [...AUDIENCE_EXTENDED, ...AUDIENCE_EXTENDED];

  return (
    <section
      aria-label="Firms we work with"
      className="marquee-host relative overflow-hidden border-b border-rule bg-paper-2"
    >
      <div className="marquee-track" aria-hidden="true">
        {run.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-8 whitespace-nowrap px-8 py-5 md:py-5"
          >
            <span className="text-[0.82rem] font-semibold uppercase tracking-[0.22em] text-ink/65">
              {item}
            </span>
            <span className="h-1 w-1 rotate-45 bg-accent/70" />
          </span>
        ))}
      </div>

      {/* accessible static list for screen readers */}
      <h2 className="sr-only">Firms we design for</h2>
      <ul className="sr-only">
        {AUDIENCE_EXTENDED.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-paper-2 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-paper-2 to-transparent"
      />
    </section>
  );
}
