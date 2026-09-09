import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BUDGETS,
  CONTACT_EMAIL,
  DISCIPLINES,
  GOALS,
  PACKAGES,
  ROLES,
  SERVICE_OPTIONS,
  TEAM_SIZES,
  TIMELINES,
  whatsAppHref,
} from "../lib/content";
import { EASE, MicroLabel, Reveal, Section } from "./ui";
import { WhatsAppGlyph } from "./CTA";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  firmName: string;
  website: string;
  discipline: string;
  teamSize: string;
  location: string;
  services: string[];
  pkg: string;
  budget: string;
  timeline: string;
  details: string;
  goal: string;
  notes: string;
  consent: boolean;
};

const EMPTY: FormState = {
  fullName: "",
  email: "",
  phone: "",
  role: "",
  firmName: "",
  website: "",
  discipline: "",
  teamSize: "",
  location: "",
  services: [],
  pkg: "",
  budget: "",
  timeline: "",
  details: "",
  goal: "",
  notes: "",
  consent: false,
};

const STEPS = [
  { n: "01", label: "About you", hint: "Who we will reply to" },
  { n: "02", label: "Your firm", hint: "Discipline, size, location" },
  { n: "03", label: "The project", hint: "Scope, budget, programme" },
  { n: "04", label: "Goals & review", hint: "Outcome, then confirm" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

/* ------------------------------------------------------------------ */
/*  Field primitives                                                   */
/* ------------------------------------------------------------------ */
function Field({
  id,
  label,
  required,
  error,
  children,
  className = "",
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="label-sm flex items-baseline justify-between gap-3 text-mute"
      >
        <span>
          {label}
          {required && <span className="ml-1 text-accent">*</span>}
        </span>
        {error && (
          <span role="alert" className="text-alert normal-case tracking-normal">
            {error}
          </span>
        )}
      </label>
      <div className="mt-1">{children}</div>
    </div>
  );
}

function TextInput({
  id,
  value,
  onChange,
  placeholder,
  required,
  error,
  type = "text",
  autoComplete,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <input
      id={id}
      name={id}
      type={type}
      value={value}
      required={required}
      autoComplete={autoComplete}
      placeholder={placeholder}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-err` : undefined}
      onChange={(e) => onChange(e.target.value)}
      className="field"
    />
  );
}

function SelectInput({
  id,
  value,
  onChange,
  options,
  placeholder,
  error,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
  error?: string;
}) {
  return (
    <select
      id={id}
      name={id}
      value={value}
      aria-invalid={!!error}
      onChange={(e) => onChange(e.target.value)}
      className="field"
    >
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

/* ------------------------------------------------------------------ */
/*  Form                                                               */
/* ------------------------------------------------------------------ */
export default function EnquiryForm({ selectedPkg }: { selectedPkg: string }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedPkg) {
      const pkg = PACKAGES.find((p) => p.id === selectedPkg);
      if (pkg) setData((d) => ({ ...d, pkg: pkg.name }));
    }
  }, [selectedPkg]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => {
      if (!e[k]) return e;
      const next = { ...e };
      delete next[k];
      return next;
    });
  };

  const toggleService = (s: string) => {
    setData((d) => ({
      ...d,
      services: d.services.includes(s)
        ? d.services.filter((x) => x !== s)
        : [...d.services, s],
    }));
    setErrors((e) => {
      if (!e.services) return e;
      const next = { ...e };
      delete next.services;
      return next;
    });
  };

  const validate = (s: number) => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (s === 0) {
      if (data.fullName.trim().length < 2) e.fullName = "Please enter your name";
      if (!EMAIL_RE.test(data.email.trim())) e.email = "Enter a valid email address";
    }
    if (s === 1) {
      if (data.firmName.trim().length < 2) e.firmName = "Please enter your firm's name";
      if (!data.discipline) e.discipline = "Select a discipline";
      if (data.location.trim().length < 2) e.location = "City or region, please";
    }
    if (s === 2) {
      if (data.services.length === 0) e.services = "Select at least one";
      if (data.details.trim().length < 20)
        e.details = "A little more detail helps — 20 characters minimum";
    }
    if (s === 3) {
      if (!data.goal) e.goal = "Select a primary goal";
      if (!data.consent) e.consent = "Please confirm before sending";
    }
    return e;
  };

  const next = () => {
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => {
        const first = document.querySelector<HTMLElement>('[aria-invalid="true"]');
        first?.focus();
      });
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
  };

  const back = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate(3);
    setErrors(e);
    if (Object.keys(e).length) return;
    setSending(true);
    setError(false);
    fetch("https://hook.eu1.make.com/domp64xrya7au6l1ks4zr0hotpu1vphj", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        "Full Name": data.fullName,
        "Work Email": data.email,
        "Phone / WhatsApp": data.phone,
        "Role": data.role,
        "Firm Name": data.firmName,
        "Current Website": data.website,
        "Primary Discipline": data.discipline,
        "Team Size": data.teamSize,
        "City / Region": data.location,
        "Interested In": data.services.join(", "),
        "Package of Interest": data.pkg,
        "Investment Band": data.budget,
        "Ideal Start": data.timeline,
        "Project Details": data.details,
        "Primary Goal": data.goal,
        "Anything Else": data.notes,
        "Consent": data.consent,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        setDone(true);
        requestAnimationFrame(() =>
          topRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }),
        );
      })
      .catch(() => {
        setError(true);
      })
      .finally(() => {
        setSending(false);
      });
  };

  const summary = useMemo(() => {
    const rows: Array<[string, string]> = [
      ["Name", data.fullName],
      ["Email", data.email],
      ["Phone / WhatsApp", data.phone || "—"],
      ["Role", data.role || "—"],
      ["Firm", data.firmName],
      ["Website", data.website || "—"],
      ["Discipline", data.discipline],
      ["Team size", data.teamSize || "—"],
      ["Location", data.location],
      ["Interested in", data.services.join(", ")],
      ["Package", data.pkg || "Not sure yet"],
      ["Budget band", data.budget || "Not yet defined"],
      ["Timeline", data.timeline || "—"],
      ["Primary goal", data.goal],
    ];
    return rows;
  }, [data]);

  return (
    <Section id="enquiry" className="border-b border-rule">
      <div className="shell py-24 md:py-32 lg:py-40">
        <div ref={topRef} className="scroll-mt-[var(--header-h)]" />

        <div className="grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-12">
          {/* ---------------- form column ---------------- */}
          <div className="lg:col-span-7">
            <Reveal>
              <MicroLabel>Project Enquiry</MicroLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                ref={headingRef}
                className="display mt-8 text-[clamp(2rem,4.6vw,3.4rem)]"
              >
                Tell us about{" "}
                <span className="serif-accent font-normal text-accent">the work</span>.
              </h2>
            </Reveal>

            <AnimatePresence mode="wait">
              {done ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="mt-12 border border-rule bg-paper-2 p-8 md:p-12"
                  role="status"
                >
                  <svg viewBox="0 0 48 48" className="h-12 w-12" fill="none" aria-hidden="true">
                    <motion.circle
                      cx="24"
                      cy="24"
                      r="22"
                      stroke="var(--color-accent)"
                      strokeWidth="1.2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, ease: EASE }}
                    />
                    <motion.path
                      d="M14 24.5 L21 31.5 L34 17"
                      stroke="var(--color-accent)"
                      strokeWidth="1.6"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
                    />
                  </svg>
                  <h3 className="mt-8 text-[1.75rem] font-extrabold tracking-[-0.03em] md:text-[2.25rem]">
                    Thank you, {data.fullName.split(" ")[0]}.
                  </h3>
                  <p className="mt-5 max-w-[46ch] text-[1rem] leading-[1.7] text-ink/70">
                    Your enquiry for <strong className="font-bold">{data.firmName}</strong> has
                    been prepared. On a live deployment this is the point where it reaches our
                    studio and you receive a written response within one business day.
                  </p>

                  <dl className="mt-9 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2">
                    {summary
                      .filter(([, v]) => v && v !== "—")
                      .slice(0, 6)
                      .map(([k, v]) => (
                        <div key={k} className="bg-paper px-5 py-4">
                          <dt className="label-sm text-mute">{k}</dt>
                          <dd className="mt-2 text-[0.875rem] font-semibold leading-snug text-ink/85">
                            {v}
                          </dd>
                        </div>
                      ))}
                  </dl>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <a
                      href={whatsAppHref(
                        `Hello VORASITES — ${data.fullName} from ${data.firmName}. ${data.details.slice(0, 120)}`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 bg-ink px-7 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-accent"
                    >
                      <WhatsAppGlyph className="h-4 w-4" />
                      Send it on WhatsApp instead
                    </a>
                    <button
                      onClick={() => {
                        setDone(false);
                        setStep(0);
                        setData(EMPTY);
                      }}
                      className="text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ink/60 underline underline-offset-4 transition-colors duration-300 hover:text-accent"
                    >
                      Start another enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  noValidate
                  initial={false}
                  className="mt-12"
                >
                  {/* progress */}
                  <div className="border-t border-rule">
                    <ol className="grid grid-cols-2 gap-px bg-rule sm:grid-cols-4">
                      {STEPS.map((s, i) => {
                        const state = i === step ? "on" : i < step ? "done" : "off";
                        return (
                          <li key={s.n} className="bg-paper">
                            <button
                              type="button"
                              disabled={i > step}
                              onClick={() => i <= step && setStep(i)}
                              aria-current={i === step ? "step" : undefined}
                              className={`flex h-full w-full flex-col items-start gap-2 px-4 py-4 text-left transition-colors duration-400 ${
                                state === "on"
                                  ? "bg-ink text-paper"
                                  : state === "done"
                                    ? "text-ink hover:bg-paper-2"
                                    : "text-ink/35"
                              }`}
                            >
                              <span
                                className={`label tnum ${
                                  state === "on" ? "text-accent2" : "text-accent"
                                }`}
                              >
                                {state === "done" ? "✓" : s.n}
                              </span>
                              <span className="text-[0.72rem] font-bold uppercase tracking-[0.12em] leading-tight">
                                {s.label}
                              </span>
                              <span
                                className={`hidden text-[0.68rem] leading-tight sm:block ${
                                  state === "on" ? "text-paper/65" : "text-mute"
                                }`}
                              >
                                {s.hint}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </div>

                  {/* fields */}
                  <div className={`pt-11 ${step === 0 ? "md:pb-2" : "min-h-[26rem]"}`}>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.36, ease: EASE }}
                      >
                        {step === 0 && (
                          <fieldset className="m-0 border-0 p-0">
                            <legend className="label-sm mb-2 text-mute">
                              Step 01 — About you
                            </legend>
                            <div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2">
                            <Field id="fullName" label="Full name" required error={errors.fullName}>
                              <TextInput
                                id="fullName"
                                value={data.fullName}
                                onChange={(v) => set("fullName", v)}
                                placeholder="Camille Moreau"
                                required
                                error={errors.fullName}
                                autoComplete="name"
                              />
                            </Field>
                            <Field id="email" label="Work email" required error={errors.email}>
                              <TextInput
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(v) => set("email", v)}
                                placeholder="name@firm.com"
                                required
                                error={errors.email}
                                autoComplete="email"
                              />
                            </Field>
                            <Field id="phone" label="Phone / WhatsApp" className="sm:col-span-1">
                              <TextInput
                                id="phone"
                                type="tel"
                                value={data.phone}
                                onChange={(v) => set("phone", v)}
                                placeholder="+212 …"
                                autoComplete="tel"
                              />
                            </Field>
                            <Field id="role" label="Your role">
                              <SelectInput
                                id="role"
                                value={data.role}
                                onChange={(v) => set("role", v)}
                                options={ROLES}
                                placeholder="Select a role"
                              />
                            </Field>
                            </div>
                          </fieldset>
                        )}

                        {step === 1 && (
                          <fieldset className="m-0 border-0 p-0">
                            <legend className="label-sm mb-2 text-mute">
                              Step 02 — Your firm
                            </legend>
                            <div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2">
                            <Field id="firmName" label="Firm name" required error={errors.firmName}>
                              <TextInput
                                id="firmName"
                                value={data.firmName}
                                onChange={(v) => set("firmName", v)}
                                placeholder="Atelier / Bureau / Group"
                                required
                                error={errors.firmName}
                                autoComplete="organization"
                              />
                            </Field>
                            <Field id="website" label="Current website">
                              <TextInput
                                id="website"
                                type="url"
                                value={data.website}
                                onChange={(v) => set("website", v)}
                                placeholder="https://"
                              />
                            </Field>
                            <Field
                              id="discipline"
                              label="Primary discipline"
                              required
                              error={errors.discipline}
                              className="sm:col-span-2"
                            >
                              <SelectInput
                                id="discipline"
                                value={data.discipline}
                                onChange={(v) => set("discipline", v)}
                                options={DISCIPLINES}
                                placeholder="Select a discipline"
                                error={errors.discipline}
                              />
                            </Field>
                            <Field id="teamSize" label="Team size">
                              <SelectInput
                                id="teamSize"
                                value={data.teamSize}
                                onChange={(v) => set("teamSize", v)}
                                options={TEAM_SIZES}
                                placeholder="Select a size"
                              />
                            </Field>
                            <Field
                              id="location"
                              label="City / region"
                              required
                              error={errors.location}
                            >
                              <TextInput
                                id="location"
                                value={data.location}
                                onChange={(v) => set("location", v)}
                                required
                                error={errors.location}
                                autoComplete="address-level2"
                              />
                            </Field>
                            </div>
                          </fieldset>
                        )}

                        {step === 2 && (
                          <fieldset className="m-0 border-0 p-0">
                            <legend className="label-sm mb-2 text-mute">
                              Step 03 — The project
                            </legend>
                            <div className="grid grid-cols-1 gap-y-9">

                            <div>
                              <span
                                id="services-label"
                                className="label-sm flex items-baseline justify-between gap-3 text-mute"
                              >
                                <span>
                                  What are you interested in?
                                  <span className="ml-1 text-accent">*</span>
                                </span>
                                {errors.services && (
                                  <span role="alert" className="text-alert normal-case">
                                    {errors.services}
                                  </span>
                                )}
                              </span>
                              <div
                                role="group"
                                aria-labelledby="services-label"
                                className="mt-4 flex flex-wrap gap-2"
                              >
                                {SERVICE_OPTIONS.map((s) => {
                                  const on = data.services.includes(s);
                                  return (
                                    <button
                                      key={s}
                                      type="button"
                                      aria-pressed={on}
                                      onClick={() => toggleService(s)}
                                      className={`border px-4 py-2.5 text-[0.78rem] font-semibold tracking-[0.02em] transition-colors duration-300 ${
                                        on
                                          ? "border-accent bg-accent text-paper"
                                          : "border-rule text-ink/70 hover:border-ink/45 hover:text-ink"
                                      }`}
                                    >
                                      {s}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            <div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2">
                              <Field id="pkg" label="Package of interest">
                                <SelectInput
                                  id="pkg"
                                  value={data.pkg}
                                  onChange={(v) => set("pkg", v)}
                                  options={PACKAGES.map((p) => p.name)}
                                  placeholder="Not sure yet"
                                />
                              </Field>
                              <Field id="budget" label="Investment band">
                                <SelectInput
                                  id="budget"
                                  value={data.budget}
                                  onChange={(v) => set("budget", v)}
                                  options={BUDGETS}
                                  placeholder="Select a band"
                                />
                              </Field>
                              <Field id="timeline" label="Ideal start" className="sm:col-span-2">
                                <SelectInput
                                  id="timeline"
                                  value={data.timeline}
                                  onChange={(v) => set("timeline", v)}
                                  options={TIMELINES}
                                  placeholder="Select a timeframe"
                                />
                              </Field>
                            </div>

                            <Field
                              id="details"
                              label="Project details"
                              required
                              error={errors.details}
                            >
                              <textarea
                                id="details"
                                value={data.details}
                                required
                                aria-invalid={!!errors.details}
                                onChange={(e) => set("details", e.target.value)}
                                placeholder="What exists today, what is not working, what the firm wants to be known for, and any deadlines we should know about."
                                className="field"
                              />
                            </Field>
                            </div>
                          </fieldset>
                        )}

                        {step === 3 && (
                          <fieldset className="m-0 border-0 p-0">
                            <legend className="label-sm mb-2 text-mute">
                              Step 04 — Goals &amp; review
                            </legend>
                            <div className="grid grid-cols-1 gap-y-9">

                            <div>
                              <span
                                id="goal-label"
                                className="label-sm flex items-baseline justify-between gap-3 text-mute"
                              >
                                <span>
                                  Primary goal
                                  <span className="ml-1 text-accent">*</span>
                                </span>
                                {errors.goal && (
                                  <span role="alert" className="text-alert normal-case">
                                    {errors.goal}
                                  </span>
                                )}
                              </span>
                              <div
                                role="radiogroup"
                                aria-labelledby="goal-label"
                                className="mt-4 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2"
                              >
                                {GOALS.map((g) => {
                                  const on = data.goal === g;
                                  return (
                                    <button
                                      key={g}
                                      type="button"
                                      role="radio"
                                      aria-checked={on}
                                      onClick={() => set("goal", g)}
                                      className={`flex items-center gap-3 px-5 py-4 text-left text-[0.85rem] font-medium transition-colors duration-300 ${
                                        on
                                          ? "bg-ink text-paper"
                                          : "bg-paper text-ink/70 hover:bg-paper-2"
                                      }`}
                                    >
                                      <span
                                        aria-hidden="true"
                                        className={`h-2.5 w-2.5 shrink-0 rotate-45 border ${
                                          on ? "border-accent2 bg-accent2" : "border-rule"
                                        }`}
                                      />
                                      {g}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            <Field id="notes" label="Anything else">
                              <textarea
                                id="notes"
                                value={data.notes}
                                onChange={(e) => set("notes", e.target.value)}
                                placeholder="Links to work you admire, internal stakeholders, procurement constraints…"
                                className="field"
                              />
                            </Field>

                            {/* review */}
                            <div>
                              <p className="label-sm text-mute">Review</p>
                              <dl className="mt-4 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2">
                                {summary.map(([k, v]) => (
                                  <div key={k} className="bg-paper px-5 py-3.5">
                                    <dt className="label-sm text-mute">{k}</dt>
                                    <dd className="mt-1.5 break-words text-[0.85rem] font-semibold leading-snug text-ink/85">
                                      {v || "—"}
                                    </dd>
                                  </div>
                                ))}
                              </dl>
                              {data.details && (
                                <div className="border-x border-b border-rule bg-paper px-5 py-4">
                                  <p className="label-sm text-mute/80">Project details</p>
                                  <p className="mt-2 whitespace-pre-line text-[0.85rem] leading-[1.7] text-ink/75">
                                    {data.details}
                                  </p>
                                </div>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="consent"
                                className="flex cursor-pointer items-start gap-4 border border-rule bg-paper-2 px-5 py-4"
                              >
                                <input
                                  id="consent"
                                  type="checkbox"
                                  checked={data.consent}
                                  onChange={(e) => set("consent", e.target.checked)}
                                  aria-invalid={!!errors.consent}
                                  className="mt-1 h-4 w-4 shrink-0 accent-[#4E6E68]"
                                />
                                <span className="text-[0.85rem] leading-[1.65] text-ink/75">
                                  I agree that VORASITES may use these details to respond to this
                                  enquiry. Nothing is shared with third parties.
                                  <span className="text-accent"> *</span>
                                </span>
                              </label>
                              {errors.consent && (
                                <p role="alert" className="label-sm mt-3 text-alert normal-case">
                                  {errors.consent}
                                </p>
                              )}
                            </div>
                            </div>
                          </fieldset>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* controls */}
                  <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-rule pt-8">
                    <button
                      type="button"
                      onClick={back}
                      disabled={step === 0}
                      className="text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ink/60 transition-colors duration-300 hover:text-ink disabled:cursor-not-allowed disabled:opacity-25"
                    >
                      ← Back
                    </button>

                    {step < STEPS.length - 1 ? (
                      <button
                        type="button"
                        onClick={next}
                        className="group relative inline-flex items-center gap-3 overflow-hidden bg-ink px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-paper"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                        />
                        <span className="relative z-10">Continue</span>
                        <span
                          aria-hidden="true"
                          className="relative z-10 transition-transform duration-500 group-hover:translate-x-1.5"
                        >
                          →
                        </span>
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={sending}
                        className="group relative inline-flex items-center gap-3 overflow-hidden bg-ink px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-paper disabled:opacity-70"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                        />
                        <span className="relative z-10">
                          {sending ? "Sending…" : "Send enquiry"}
                        </span>
                        {!sending && (
                          <span
                            aria-hidden="true"
                            className="relative z-10 transition-transform duration-500 group-hover:translate-x-1.5"
                          >
                            →
                          </span>
                        )}
                      </button>
                    )}
                    {error && (
                      <p role="alert" className="label-sm mt-3 text-alert">
                        Something went wrong. Please try again.
                      </p>
                    )}
                  </div>

                  <p className="label-sm mt-6 text-mute">
                    Fields marked <span className="text-accent">*</span> are required
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* ---------------- aside ---------------- */}
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <aside className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
              <div className="border-t border-rule pt-8">
                <p className="label-sm text-accent">What happens next</p>
                <ol className="mt-6 space-y-6">
                  {[
                    ["01", "We read it properly", "A studio lead reviews the enquiry — not a sales queue."],
                    ["02", "We reply in writing", "Within one business day, with initial observations."],
                    ["03", "We talk for 30 minutes", "A strategy call, no deck, no pressure."],
                    ["04", "You get a scoped proposal", "Scope, sequence, investment and timeline."],
                  ].map(([n, t, b]) => (
                    <li key={n} className="grid grid-cols-[2.25rem_1fr] gap-x-3">
                      <span className="label tnum pt-0.5 text-accent">{n}</span>
                      <div>
                        <p className="text-[0.9rem] font-bold leading-snug text-ink">{t}</p>
                        <p className="mt-1.5 text-[0.8125rem] leading-[1.65] text-ink/60">{b}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-10 border-t border-rule pt-8">
                <p className="label-sm text-mute">Prefer to write directly?</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-3 inline-block text-[1.0625rem] font-bold text-ink underline decoration-rule underline-offset-[6px] transition-colors duration-300 hover:text-accent hover:decoration-accent"
                >
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={whatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center gap-3 border border-rule px-5 py-3.5 text-[0.75rem] font-bold uppercase tracking-[0.14em] text-ink/80 transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  <WhatsAppGlyph className="h-4 w-4" />
                  Talk on WhatsApp
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
