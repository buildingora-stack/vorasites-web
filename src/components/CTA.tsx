import { CONTACT_EMAIL, whatsAppHref } from "../lib/content";
import { MicroLabel, Reveal, Section, scrollToId } from "./ui";
import { MagneticButton } from "./ui/MagneticButton";

export default function CTA() {
  return (
    <Section id="cta" tone="ink">
      <div className="relative overflow-hidden">
        <img
          src="/images/facade.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.16] [filter:saturate(0.35)_contrast(1.05)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/55"
        />
        <div
          aria-hidden="true"
          className="grid-overlay-ink pointer-events-none absolute inset-0 opacity-80"
        />
        <div className="shell relative py-24 md:py-32 lg:py-40">
          <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal>
                <MicroLabel tone="paper">Next step</MicroLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="display mt-9 text-[clamp(2.4rem,6.4vw,5.2rem)] text-paper">
                  Ready to build your{" "}
                  <span className="serif-accent font-normal text-accent2">digital presence</span>?
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="mt-9 max-w-[46ch] text-[1.0625rem] leading-[1.7] text-muteink md:text-[1.125rem]">
                  Tell us about your firm, your projects and where you want to go next.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-12 flex flex-wrap items-center gap-4">
                  <MagneticButton distance={0.25}>
                    <button
                      onClick={() => scrollToId("enquiry")}
                      className="group relative inline-flex items-center gap-3 overflow-hidden bg-paper px-8 py-4 text-[0.78rem] font-bold uppercase tracking-[0.16em] text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 origin-left scale-x-0 bg-accent2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                      />
                      <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
                        Start Your Project
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
                      >
                        →
                      </span>
                    </button>
                  </MagneticButton>

                  <MagneticButton distance={0.25}>
                    <a
                      href={whatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 border border-paper/35 px-8 py-4 text-[0.78rem] font-bold uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-paper hover:text-ink"
                    >
                      <WhatsAppGlyph className="h-4 w-4" />
                      Talk on WhatsApp
                    </a>
                  </MagneticButton>
                </div>
              </Reveal>
            </div>

            {/* contact block — annotation style */}
            <Reveal delay={0.24} className="lg:col-span-3 lg:col-start-10">
              <div className="border-t border-ruleink pt-8">
                <dl className="space-y-7">
                  <div>
                    <dt className="label-sm text-muteink">Email</dt>
                    <dd className="mt-2.5">
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="break-all text-[0.9375rem] font-semibold text-paper underline decoration-ruleink underline-offset-4 transition-colors duration-300 hover:text-accent2 hover:decoration-accent2"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="label-sm text-muteink">Response</dt>
                    <dd className="mt-2.5 text-[0.9375rem] leading-[1.6] text-paper/80">
                      Within one business day, from a person who will actually work on the project.
                    </dd>
                  </div>
                  <div>
                    <dt className="label-sm text-muteink">Working with</dt>
                    <dd className="mt-2.5 text-[0.9375rem] leading-[1.6] text-paper/80">
                      Architecture, engineering and technical consulting firms — internationally.
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function WhatsAppGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12.04 2C6.6 2 2.18 6.42 2.18 11.86c0 1.74.46 3.44 1.32 4.94L2 22l5.34-1.4a9.83 9.83 0 0 0 4.7 1.2h.01c5.43 0 9.85-4.42 9.85-9.86A9.79 9.79 0 0 0 12.04 2Zm0 17.94a8.13 8.13 0 0 1-4.15-1.14l-.3-.18-3.17.83.85-3.09-.2-.32a8.15 8.15 0 0 1-1.25-4.36c0-4.52 3.68-8.19 8.21-8.19a8.16 8.16 0 0 1 8.2 8.2c0 4.52-3.68 8.25-8.19 8.25Zm4.5-6.13c-.25-.13-1.46-.72-1.68-.8-.23-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.53.06-.25-.13-1.04-.38-1.98-1.22a7.42 7.42 0 0 1-1.37-1.7c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.09-.16.04-.31-.02-.44-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.17 1.7 2.6 4.13 3.64.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.46-.6 1.66-1.18.21-.57.21-1.06.15-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}
