import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SPY_SECTIONS } from "../lib/content";
import { EASE, scrollToId } from "./ui";
import { MagneticButton } from "./ui/MagneticButton";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = SPY_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => !!el,
    );
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <>
      <a
        href="#main"
        className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
          scrolled ? "border-rule bg-paper/92 backdrop-blur-md" : "border-transparent bg-paper/0"
        }`}
      >
        <div className="shell">
          <div className="flex h-[var(--header-h)] items-center justify-between gap-6">
            {/* Wordmark */}
            <button
              onClick={() => go("hero")}
              className="group flex items-center gap-3"
              aria-label="VORASITES — Home"
            >
              <img
                src="/logo-mark.svg"
                alt="VORASITES logo"
                className="h-5 w-auto text-ink sm:h-6"
              />
              <span className="text-[0.95rem] font-extrabold uppercase tracking-[0.34em] text-ink transition-colors duration-300 group-hover:text-accent">
                Vorasites
              </span>
            </button>

            {/* Desktop nav */}
            <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
              {NAV_LINKS.map((l) => {
                const isActive = active === l.id;
                return (
                  <button
                    key={l.id}
                    onClick={() => go(l.id)}
                    className="group relative py-2 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ink/70 transition-colors duration-300 hover:text-ink"
                    aria-current={isActive ? "true" : undefined}
                  >
                    {l.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <MagneticButton distance={0.25}>
                <button
                  onClick={() => go("enquiry")}
                  className="group relative hidden overflow-hidden bg-ink px-6 py-3 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-paper sm:inline-flex"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                  <span className="relative z-10">Start a Project</span>
                </button>
              </MagneticButton>

              {/* Mobile toggle */}
              <button
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label={open ? "Close menu" : "Open menu"}
                className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] border border-rule md:hidden"
              >
                <span
                  className={`block h-px w-4 bg-ink transition-transform duration-300 ${
                    open ? "translate-y-[3px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-px w-4 bg-ink transition-transform duration-300 ${
                    open ? "-translate-y-[3px] -rotate-45" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-paper pt-[var(--header-h)] md:hidden"
          >
            <div className="grid-overlay absolute inset-0 opacity-60" aria-hidden="true" />
            <nav
              aria-label="Mobile"
              className="relative flex flex-1 flex-col justify-center gap-1 px-5 pb-16"
            >
              {[...NAV_LINKS, { id: "enquiry", label: "Start a Project" }].map((l, i) => (
                <motion.button
                  key={l.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.08, duration: 0.5, ease: EASE }}
                  onClick={() => go(l.id)}
                  className="flex items-baseline gap-4 border-b border-rule py-5 text-left"
                >
                  <span className="label-sm tnum text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`text-[2rem] font-extrabold leading-none tracking-[-0.03em] ${
                      l.id === "enquiry" ? "serif-accent" : ""
                    }`}
                  >
                    {l.label}
                  </span>
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
