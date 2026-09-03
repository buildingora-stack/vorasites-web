import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/*  Reveal — content settles into register                            */
/* ------------------------------------------------------------------ */
export function Reveal({
  children,
  delay = 0,
  y = 14,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? undefined : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.62, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Rule — a hairline that draws itself left to right                 */
/* ------------------------------------------------------------------ */
export function Rule({
  className = "bg-rule",
  delay = 0,
  duration = 0.9,
}: {
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={`h-px w-full origin-left ${className}`}
      initial={reduce ? undefined : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration, delay, ease: EASE }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  MicroLabel — mono, tracked, sits above every heading              */
/* ------------------------------------------------------------------ */
export function MicroLabel({
  children,
  tone = "ink",
  className = "",
}: {
  children: ReactNode;
  tone?: "ink" | "paper" | "accent";
  className?: string;
}) {
  const color =
    tone === "paper" ? "text-muteink" : tone === "accent" ? "text-accent2" : "text-mute";
  const bar =
    tone === "paper" ? "bg-muteink" : tone === "accent" ? "bg-accent2" : "bg-mute";
  return (
    <span className={`label inline-flex items-center gap-2.5 ${color} ${className}`}>
      <span aria-hidden="true" className={`inline-block h-px w-5 ${bar}`} />
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Section — carries the drawing-sheet annotation rail               */
/* ------------------------------------------------------------------ */
export function Section({
  id,
  sheet,
  tone = "paper",
  className = "",
  children,
  ariaLabelledBy,
}: {
  id: string;
  sheet: string;
  tone?: "paper" | "ink";
  className?: string;
  children: ReactNode;
  ariaLabelledBy?: string;
}) {
  const dark = tone === "ink";
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`relative scroll-mt-[var(--header-h)] ${
        dark ? "bg-ink text-paper" : "bg-paper text-ink"
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 hidden w-[var(--rail)] border-r md:block ${
          dark ? "border-ruleink" : "border-rule"
        }`}
      >
        <span
          className={`label-sm absolute left-1/2 top-24 -translate-x-1/2 rotate-180 whitespace-nowrap [writing-mode:vertical-rl] ${
            dark ? "text-muteink/80" : "text-mute/90"
          }`}
        >
          {sheet}
        </span>
        <span className="absolute bottom-8 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-accent" />
      </div>
      <div className="md:pl-[var(--rail)]">{children}</div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 12"
      aria-hidden="true"
      className={`h-2.5 w-5 overflow-visible ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d="M0 6h22M17 1l5 5-5 5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Buttons                                                            */
/* ------------------------------------------------------------------ */
export function BtnPrimary({
  children,
  href,
  onClick,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  const cls =
    "group relative inline-flex items-center gap-3 overflow-hidden bg-ink px-7 py-4 text-[0.78rem] font-bold uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:text-paper " +
    className;
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />
      <span className="relative z-10">{children}</span>
      <ArrowRight className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5" />
    </>
  );
  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

export function BtnGhost({
  children,
  href,
  onClick,
  tone = "ink",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  tone?: "ink" | "paper";
  className?: string;
}) {
  const base =
    tone === "paper"
      ? "border-paper/35 text-paper hover:border-paper hover:bg-paper hover:text-ink"
      : "border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper";
  const cls = `group inline-flex items-center gap-3 border px-7 py-4 text-[0.78rem] font-bold uppercase tracking-[0.16em] transition-colors duration-300 ${base} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5" />
    </>
  );
  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Scroll helper — used by nav, packages, CTA                         */
/* ------------------------------------------------------------------ */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header =
    parseInt(
      getComputedStyle(document.documentElement).getPropertyValue("--header-h"),
      10,
    ) || 72;
  const top = el.getBoundingClientRect().top + window.scrollY - header + 1;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}
