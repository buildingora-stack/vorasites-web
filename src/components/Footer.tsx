import { CONTACT_EMAIL, NAV_LINKS, whatsAppHref } from "../lib/content";
import { MicroLabel, Rule, scrollToId } from "./ui";

const SERVICE_LINKS = ["Digital Experience", "Search Visibility", "Lead Systems"];

const LEGAL = [
  { label: "Privacy", subject: "Privacy enquiry" },
  { label: "Terms", subject: "Terms enquiry" },
  { label: "Cookies", subject: "Cookies enquiry" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-ink text-paper">
      <div className="md:pl-[var(--rail)]">
        {/* annotation rail (continues the sheet) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[var(--rail)] border-r border-ruleink md:block"
        >
          <span className="label-sm absolute left-1/2 top-24 -translate-x-1/2 rotate-180 whitespace-nowrap text-muteink/80 [writing-mode:vertical-rl]">
            Sheet 13 — Colophon
          </span>
        </div>

        <div className="shell py-20 md:py-24">
          {/* big wordmark */}
          <div className="overflow-hidden">
            <p
              aria-hidden="true"
              className="select-none whitespace-nowrap text-[clamp(3rem,13.5vw,13rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.05em] text-paper/95"
            >
              Vorasites
            </p>
          </div>

          <div className="mt-4">
            <Rule className="bg-ruleink" />
          </div>

          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:grid-cols-12">
            {/* sitemap */}
            <nav aria-label="Footer" className="col-span-2 md:col-span-1 lg:col-span-3">
              <MicroLabel tone="paper">Sitemap</MicroLabel>
              <ul className="mt-6 space-y-3.5">
                {NAV_LINKS.map((l) => (
                  <li key={l.id}>
                    <button
                      onClick={() => scrollToId(l.id)}
                      className="text-[0.9rem] font-medium text-paper/70 transition-colors duration-300 hover:text-accent2"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    onClick={() => scrollToId("packages")}
                    className="text-[0.9rem] font-medium text-paper/70 transition-colors duration-300 hover:text-accent2"
                  >
                    Packages
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToId("signature")}
                    className="text-[0.9rem] font-medium text-paper/70 transition-colors duration-300 hover:text-accent2"
                  >
                    Signature
                  </button>
                </li>
              </ul>
            </nav>

            {/* services */}
            <div className="col-span-1 md:col-span-1 lg:col-span-3">
              <MicroLabel tone="paper">Services</MicroLabel>
              <ul className="mt-6 space-y-3.5">
                {SERVICE_LINKS.map((s) => (
                  <li key={s}>
                    <button
                      onClick={() => scrollToId("services")}
                      className="text-left text-[0.9rem] font-medium text-paper/70 transition-colors duration-300 hover:text-accent2"
                    >
                      {s}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    onClick={() => scrollToId("enquiry")}
                    className="text-left text-[0.9rem] font-medium text-paper/70 transition-colors duration-300 hover:text-accent2"
                  >
                    Start a Project
                  </button>
                </li>
              </ul>
            </div>

            {/* disciplines */}
            <div className="col-span-1 md:col-span-1 lg:col-span-3">
              <MicroLabel tone="paper">Disciplines</MicroLabel>
              <ul className="mt-6 space-y-2.5 text-[0.8125rem] leading-[1.6] text-paper/55">
                <li>Architecture studios</li>
                <li>Civil &amp; structural engineering</li>
                <li>Electrical · Mechanical · Energy</li>
                <li>Geotechnical &amp; surveying</li>
                <li>Hydraulic &amp; industrial</li>
                <li>BIM &amp; technical consulting</li>
              </ul>
            </div>

            {/* contact */}
            <div className="col-span-2 md:col-span-1 lg:col-span-3">
              <MicroLabel tone="paper">Contact</MicroLabel>
              <address className="mt-6 space-y-5 not-italic">
                <div>
                  <p className="label-sm text-muteink">Email</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-2 block break-all text-[0.95rem] font-semibold text-paper underline decoration-ruleink underline-offset-4 transition-colors duration-300 hover:text-accent2 hover:decoration-accent2"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <div>
                  <p className="label-sm text-muteink">WhatsApp</p>
                  <a
                    href={whatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2.5 text-[0.95rem] font-semibold text-paper transition-colors duration-300 hover:text-accent2"
                  >
                    Start a conversation
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
                <div>
                  <p className="label-sm text-muteink">Studio</p>
                  <p className="mt-2 text-[0.9rem] leading-[1.6] text-paper/70">
                    Remote studio, working with architecture and engineering firms internationally.
                  </p>
                </div>
              </address>
            </div>
          </div>

          {/* bottom bar */}
          <div className="mt-20 border-t border-ruleink pt-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <p className="label-sm text-muteink">
                © {year} Vorasites — Digital for architecture &amp; engineering
              </p>
              <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
                {LEGAL.map((l) => (
                  <li key={l.label}>
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(l.subject)}`}
                      className="label-sm text-muteink transition-colors duration-300 hover:text-accent2"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    onClick={() => scrollToId("hero")}
                    className="label-sm flex items-center gap-2 text-muteink transition-colors duration-300 hover:text-accent2"
                  >
                    Back to top
                    <span aria-hidden="true">↑</span>
                  </button>
                </li>
              </ul>
            </div>
            <p className="mt-8 max-w-[80ch] text-[0.7rem] leading-[1.8] text-muteink/85">
              This site is a front-end demonstration. All projects shown are concept studies, and
              no client names, performance figures, awards or testimonials are published.
              Enquiry submissions are handled on-device until an endpoint is connected.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
