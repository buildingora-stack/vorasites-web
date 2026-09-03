export const WHATSAPP_NUMBER = ""; // Intentionally empty: add the firm's number to enable direct routing.

export const WHATSAPP_MESSAGE =
  "Hello VORASITES — I'd like to discuss a digital project for our firm.";

export function whatsAppHref(message = WHATSAPP_MESSAGE) {
  const text = encodeURIComponent(message);
  return WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
    : `https://api.whatsapp.com/send?text=${text}`;
}

export const CONTACT_EMAIL = "hello@vorasites.com";

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */
export const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "about", label: "About" },
];

export const SPY_SECTIONS = ["hero", "work", "services", "process", "about", "enquiry"];

/* ------------------------------------------------------------------ */
/*  Audience                                                           */
/* ------------------------------------------------------------------ */
export const AUDIENCE = ["Architects", "Engineering Firms", "Design Studios", "Technical Consultants"];

export const AUDIENCE_EXTENDED = [
  "Architects",
  "Architecture Studios",
  "Bureaux d'Études",
  "Civil Engineering",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Energy Engineering",
  "Geotechnical Offices",
  "Surveying Offices",
  "Hydraulic Engineering",
  "Industrial Engineering",
  "BIM Consultancies",
  "Technical Consulting",
  "Design Studios",
];

/* ------------------------------------------------------------------ */
/*  Problem — three fail states                                        */
/* ------------------------------------------------------------------ */
export const PROBLEMS = [
  {
    n: "01",
    title: "The work is exceptional. The presentation is not.",
    body: "Years of technical rigour, complex projects, demanding clients — presented through a site that was assembled rather than designed. The first impression contradicts everything the portfolio proves.",
  },
  {
    n: "02",
    title: "You are known locally. You are not findable.",
    body: "Clients and partners search by discipline, by sector, by typology. If those pages do not exist on your site, a less qualified firm answers the search instead of you.",
  },
  {
    n: "03",
    title: "Enquiries arrive. They rarely convert.",
    body: "Unstructured emails, missing scope, no drawings, no timeline — and no follow-up system behind them. The opportunity ages quietly in an inbox while someone else responds first.",
  },
];

/* ------------------------------------------------------------------ */
/*  The VORASITES System — five stages                                 */
/* ------------------------------------------------------------------ */
export const SYSTEM = [
  {
    n: "01",
    name: "Position",
    lead: "Where your firm sits, who it must reach, and what it should be known for.",
    body: "Before anything is drawn we settle the commercial question: which disciplines, which sectors, which clients. Everything downstream — the grid, the copy, the search terms — is decided here.",
    outputs: [
      "Discipline & sector audit",
      "Positioning statement",
      "Message architecture",
      "Competitive review",
    ],
  },
  {
    n: "02",
    name: "Design",
    lead: "A visual language drawn from your own work — grid, type, imagery, motion.",
    body: "We build an art direction that reads as an extension of your practice: measured, technical, editorial. Every rule, margin and transition is specified before build begins.",
    outputs: ["Art direction", "Wireframes & flows", "Component system", "Interaction prototypes"],
  },
  {
    n: "03",
    name: "Visibility",
    lead: "Technical SEO and discipline-specific search, so the right firms find you.",
    body: "Structure, schema and content built around how decision-makers actually search for architecture and engineering services — region by region, discipline by discipline.",
    outputs: [
      "Technical SEO foundation",
      "Information architecture",
      "Discipline landing pages",
      "Editorial content system",
    ],
  },
  {
    n: "04",
    name: "Conversion",
    lead: "Enquiry flows designed around how a project is genuinely briefed.",
    body: "A qualified enquiry carries scope, sector, budget band and timeline. We design the intake so that information is captured at the right moment, without friction.",
    outputs: [
      "Enquiry architecture",
      "Project intake forms",
      "Case-study structure",
      "Call-to-action strategy",
    ],
  },
  {
    n: "05",
    name: "Automation",
    lead: "Routing, follow-up and reporting, so nothing is left behind.",
    body: "Every enquiry is acknowledged, routed to the right person, and nurtured. Performance is instrumented from day one and reviewed on a fixed cycle.",
    outputs: [
      "Lead routing rules",
      "Follow-up sequences",
      "Analytics & event tracking",
      "Quarterly performance review",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */
export const SERVICES = [
  {
    n: "01",
    title: "Digital Experience",
    lead: "Websites that carry the weight of the work behind them.",
    body: "Editorial structure, project archives, sector pages and a component system your team can operate without us. Built on modern front-end architecture and prepared for 3D and BIM content.",
    items: [
      "Practice & studio websites",
      "Project archives",
      "Sector and discipline pages",
      "Multilingual architecture",
      "3D / BIM-ready structures",
      "CMS setup & team training",
    ],
  },
  {
    n: "02",
    title: "Search Visibility",
    lead: "Be found for the work you actually want to be commissioned for.",
    body: "Technical health, structured data and content mapped to real search intent across the disciplines, sectors and regions your firm operates in. No vanity keywords — only queries that indicate a brief.",
    items: [
      "Technical SEO audit & fixes",
      "Schema & structured data",
      "Discipline keyword mapping",
      "Local & regional search",
      "Editorial planning",
      "Reporting dashboards",
    ],
  },
  {
    n: "03",
    title: "Lead Systems",
    lead: "A structured path from first visit to signed engagement.",
    body: "Intake forms that qualify, routing that reaches the right director, follow-up that keeps the conversation alive, and measurement that tells you which work came from where.",
    items: [
      "Qualifying intake forms",
      "CRM & email integration",
      "Automated follow-up",
      "Proposal & briefing templates",
      "Conversion tracking",
      "Ongoing optimisation",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Signature Experience concepts                                      */
/* ------------------------------------------------------------------ */
export const SIGNATURE_CONCEPTS = [
  {
    n: "01",
    title: "Architectural Portfolio",
    body: "A project index built like a drawing set — sheets, revisions, filters by sector, structure and status. Every project earns its own composed page.",
    meta: "Concept / Interactive index",
  },
  {
    n: "02",
    title: "Interactive Project Showcase",
    body: "Plans, sections and photography layered in a single viewer. Hotspots, drawing toggles and scroll-linked storytelling for one flagship scheme.",
    meta: "Concept / Layered viewer",
  },
  {
    n: "03",
    title: "Immersive Brand Experience",
    body: "A spatial opening for the practice — model geometry, material studies and a navigable environment. The architecture for 3D is already in place.",
    meta: "Concept / 3D-ready",
  },
];

/* ------------------------------------------------------------------ */
/*  Selected work — all explicitly concept / demo                      */
/* ------------------------------------------------------------------ */
export const WORK = [
  {
    n: "01",
    title: "Architecture Studio",
    scope: "Digital Experience",
    type: "Concept",
    image: "/images/work-studio.jpg",
    alt: "Exterior of a contemporary architecture studio in pale stone and dark metal",
    tags: ["Practice site", "Project archive", "Sector pages"],
    note: "An editorial site for a mid-size practice: a filterable archive, typology-led navigation and case studies structured around process rather than photography alone.",
  },
  {
    n: "02",
    title: "Engineering Bureau",
    scope: "Lead Generation",
    type: "Concept",
    image: "/images/work-engineering.jpg",
    alt: "Segmental concrete bridge piers under construction with surveying equipment",
    tags: ["Intake system", "Discipline SEO", "Lead routing"],
    note: "A bureau d'études site engineered around enquiries: discipline landing pages, a qualifying intake form and automated routing to the relevant technical director.",
  },
  {
    n: "03",
    title: "Geotechnical & Survey Office",
    scope: "Search Visibility",
    type: "Concept",
    image: "/images/work-survey.jpg",
    alt: "Topographic survey drawing on warm drafting paper with scale ruler and pencil",
    tags: ["Technical SEO", "Regional search", "Content system"],
    note: "A search-led rebuild for a surveying office: service and region pages, structured data for technical services, and an editorial cadence the team maintains in-house.",
  },
  {
    n: "04",
    title: "Technical Consulting Group",
    scope: "Brand & Web System",
    type: "Concept",
    image: "/images/work-model.jpg",
    alt: "White cardboard architectural study model under soft directional light",
    tags: ["Identity system", "Multi-office CMS", "Design system"],
    note: "A group-wide system: one design language, office and discipline directories, governance documentation and a component library shared across five teams.",
  },
];

/* ------------------------------------------------------------------ */
/*  Case study preview — concept / illustrative                        */
/* ------------------------------------------------------------------ */
export const CASE_TABS = [
  {
    id: "challenge",
    label: "Challenge",
    title: "A respected bureau with an invisible website",
    body: "Forty engineers across three offices. Strong repeat clients, almost no inbound work. The existing site listed services with no sector structure, no project data and no way for a prospect to brief a project.",
    points: [
      "No discipline or sector landing pages",
      "Forty projects, none of them indexable",
      "Enquiries arriving as unstructured email",
    ],
  },
  {
    id: "strategy",
    label: "Strategy",
    title: "Sell the discipline, then prove it with the work",
    body: "Position the firm by discipline and sector rather than by company history. Every service becomes a landing page with its own intent, proof and intake. The portfolio becomes evidence, not the navigation.",
    points: [
      "Discipline-first information architecture",
      "Sector pages for the four highest-value markets",
      "One qualifying intake for every enquiry",
    ],
  },
  {
    id: "design",
    label: "Design",
    title: "A technical, editorial system",
    body: "A restrained art direction: drawing-sheet grid, tabular data, generous whitespace, monospaced annotation. Designed so engineers can publish content themselves without breaking the layout.",
    points: [
      "Modular component system with fixed rules",
      "Data tables for project technical parameters",
      "Photography and drawing treated as one set",
    ],
  },
  {
    id: "development",
    label: "Development",
    title: "Fast, structured, maintainable",
    body: "A modern front-end build with a typed component library, a CMS your team controls, and performance budgets held at every release. Structured content models make every project a queryable record.",
    points: [
      "Static-first rendering, sub-second interaction",
      "Typed content models per project type",
      "Accessibility held to WCAG AA",
    ],
  },
  {
    id: "seo",
    label: "SEO",
    title: "Built around how briefs are actually searched",
    body: "Keyword mapping done per discipline and per region, then implemented as real pages with real technical content. Schema applied to services, projects and the organisation itself.",
    points: [
      "Service and region page matrix",
      "Professional-service & organisation schema",
      "Internal linking defined by intent clusters",
    ],
  },
  {
    id: "lead",
    label: "Lead System",
    title: "An intake that qualifies before the first call",
    body: "The form asks what an engineer would ask: discipline, scope, site location, programme, documentation available. Answers route automatically and the prospect receives a considered acknowledgement.",
    points: [
      "Scoped intake with conditional fields",
      "Automatic routing by discipline",
      "Sequenced follow-up over 21 days",
    ],
  },
  {
    id: "objectives",
    label: "Project Objectives",
    title: "What this engagement would be measured against",
    body: "No results are published here. Outcomes for architecture and engineering engagements typically compound over twelve to eighteen months, and publishing figures we cannot verify would be dishonest. These are the objectives we agree and instrument at the start.",
    points: [
      "Qualified enquiries per quarter, by discipline",
      "Share of enquiries arriving pre-scoped",
      "Index coverage across discipline & region pages",
      "Time from first visit to first meaningful contact",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Why VORASITES                                                      */
/* ------------------------------------------------------------------ */
export const WHY = [
  {
    n: "01",
    title: "Specialised, by design",
    body: "We work only with architecture, engineering and technical consulting firms. Nothing is adapted from another industry — the language, the structure and the buying behaviour are already familiar to us.",
  },
  {
    n: "02",
    title: "Strategy before aesthetics",
    body: "Positioning, audience and commercial intent are settled before a single layout is drawn. Design then has something to be correct about, rather than merely attractive.",
  },
  {
    n: "03",
    title: "Technical depth",
    body: "Performance budgets, accessibility, structured data, content modelling and a page architecture already prepared for 3D and BIM content. The engineering holds up under inspection.",
  },
  {
    n: "04",
    title: "Measured, not assumed",
    body: "Instrumentation is defined at the start of the engagement and reviewed on a fixed cycle. You see what the work produces, in plain terms, without vanity metrics.",
  },
];

/* ------------------------------------------------------------------ */
/*  Process                                                            */
/* ------------------------------------------------------------------ */
export const PROCESS = [
  {
    n: "01",
    name: "Discover",
    body: "A working session with your directors. Projects, sectors, competitors, ambitions, constraints. We leave with the commercial brief.",
  },
  {
    n: "02",
    name: "Define",
    body: "Positioning, message architecture and information structure signed off. Sitemap, scope and measurement plan agreed.",
  },
  {
    n: "03",
    name: "Design",
    body: "Art direction, then full page composition across breakpoints. Component system specified and prototyped with you.",
  },
  {
    n: "04",
    name: "Build",
    body: "Front-end build, CMS integration, content modelling, performance and accessibility passes. Staged preview throughout.",
  },
  {
    n: "05",
    name: "Launch",
    body: "Technical SEO checks, analytics wiring, team training, then release. Followed by a fixed review cycle.",
  },
];

/* ------------------------------------------------------------------ */
/*  Packages                                                           */
/* ------------------------------------------------------------------ */
export type Pkg = {
  id: string;
  name: string;
  tag?: string;
  lead: string;
  engagement: string;
  features: string[];
  featured?: boolean;
};

export const PACKAGES: Pkg[] = [
  {
    id: "essential",
    name: "Essential",
    lead: "A focused, credible site for a single-office practice.",
    engagement: "By proposal — focused scope",
    features: [
      "Discovery workshop",
      "Up to 6 composed pages",
      "Editorial project archive",
      "Technical SEO foundation",
      "Enquiry form + email handoff",
      "Training & 30-day support",
    ],
  },
  {
    id: "studio",
    name: "Studio",
    lead: "For studios with a growing project pipeline.",
    engagement: "By proposal — standard scope",
    features: [
      "Everything in Essential",
      "Up to 14 composed pages",
      "Structured case-study system",
      "Discipline & sector pages",
      "Search visibility setup",
      "Analytics & event tracking",
      "60-day post-launch support",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    tag: "Flagship",
    lead: "Brand, site, search and lead system, delivered as one engagement.",
    engagement: "By proposal — flagship scope",
    featured: true,
    features: [
      "Everything in Studio",
      "Positioning & message architecture",
      "Custom art direction + design system",
      "Interactive project showcase",
      "3D-ready page architecture",
      "Qualifying intake + lead routing",
      "Automated follow-up sequences",
      "Quarterly performance review",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    lead: "For bureaux and multi-office engineering groups.",
    engagement: "By proposal — programme of work",
    features: [
      "Everything in Signature",
      "Multi-office & multilingual architecture",
      "Discipline directory at scale",
      "Governance documentation",
      "CMS training for multiple teams",
      "Ongoing retainer partnership",
      "Dedicated project lead",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Enquiry form options                                               */
/* ------------------------------------------------------------------ */
export const DISCIPLINES = [
  "Architecture studio",
  "Civil engineering",
  "Structural engineering",
  "Electrical engineering",
  "Mechanical engineering",
  "Energy engineering",
  "Geotechnical office",
  "Surveying office",
  "Hydraulic engineering",
  "Industrial engineering",
  "BIM consultancy",
  "Technical consulting",
  "Design studio",
  "Other",
];

export const TEAM_SIZES = ["1–5 people", "6–15 people", "16–40 people", "41–100 people", "100+ people"];

export const SERVICE_OPTIONS = [
  "Digital experience",
  "Search visibility",
  "Lead systems",
  "Brand & art direction",
  "Signature experience (3D-ready)",
  "Not sure yet",
];

export const BUDGETS = [
  "Not yet defined",
  "Focused engagement",
  "Standard engagement",
  "Flagship engagement",
  "Programme of work",
];

export const TIMELINES = [
  "As soon as possible",
  "Within 1–2 months",
  "Within 3–4 months",
  "This half of the year",
  "Exploring options",
];

export const GOALS = [
  "Win more qualified enquiries",
  "Improve search visibility",
  "Present our projects properly",
  "Refresh brand and art direction",
  "Build a lead and follow-up system",
  "Explore a signature / 3D experience",
];

export const ROLES = ["Principal / Partner", "Director", "Marketing / Communications", "Bids & proposals", "Technical lead", "Other"];
