// POST /api/enquiry — Cloudflare Pages Function (B2.2)
// Server-side validation, rate limiting, idempotency. LOCAL ONLY — no outbound forwarding.
//
// ponytail: rateLimitStore and idempotencyStore are in-memory Maps. They are
// provisionally adequate for local dev and low-volume single-process workers,
// but they are NOT production-grade: a cold start (new isolate) resets both
// stores, and concurrent workers share no state. Upgrade path: Cloudflare
// KV bindings for both stores before any public deployment.

const IDEMPOTENCY_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 5; // 5 requests per minute per IP

// In-memory stores (replace with KV in production)
const idempotencyStore = new Map<string, number>();
const rateLimitStore = new Map<string, { count: number; windowStart: number }>();

function getClientIp(request: Request): string {
  const cf = request.headers.get("CF-Connecting-IP");
  if (cf) return cf;
  const forwarded = request.headers.get("X-Forwarded-For");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { count: 1, windowStart: now });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count++;
  return true;
}

function checkIdempotency(key: string): boolean {
  const now = Date.now();
  const timestamp = idempotencyStore.get(key);
  if (timestamp && now - timestamp < IDEMPOTENCY_TTL_MS) return false; // duplicate
  idempotencyStore.set(key, now);
  return true;
}

/* ---------------------------- Turnstile (B2.4) --------------------------- */

const TURNSTILE_TOKEN_MAX_LEN = 2560; // Cloudflare tokens are ~2KB; 2.5KB is a safe ceiling.
const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TURNSTILE_VERIFY_TIMEOUT_MS = 5000;

// Fail closed: any Turnstile problem → not verified → submission rejected.
async function verifyTurnstile(token: unknown, request: Request, env: unknown): Promise<boolean> {
  const secret = (env as { TURNSTILE_SECRET?: string } | undefined)?.TURNSTILE_SECRET;
  if (!secret) return false; // misconfigured → fail closed
  if (typeof token !== "string" || token.length === 0 || token.length > TURNSTILE_TOKEN_MAX_LEN) {
    return false;
  }

  const ip = getClientIp(request);
  const form = new URLSearchParams();
  form.append("secret", secret);
  form.append("response", token);
  if (ip !== "unknown") form.append("remoteip", ip);

  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TURNSTILE_VERIFY_TIMEOUT_MS);
  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      body: form,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: ctl.signal,
    });
    if (!res.ok) return false;
    const data = (await res.json()) as {
      success?: boolean;
      hostname?: string;
      action?: string;
      "error-codes"?: string[];
    };
    return data.success === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

// Honeypot field name (B2.4). Bots auto-fill it; humans leave it empty.
const HONEYPOT_FIELD = "website_url";

function getRateLimitRetryAfter(ip: string): string {
  const entry = rateLimitStore.get(ip);
  if (!entry) return "60";
  const now = Date.now();
  const remainingMs = entry.windowStart + RATE_LIMIT_WINDOW_MS - now;
  return String(Math.max(1, Math.ceil(remainingMs / 1000)));
}

const REQUIRED_FIELDS = [
  "Full Name",
  "Work Email",
  "Role",
  "Firm Name",
  "Primary Discipline",
  "City / Region",
  "Interested In",
  "Package of Interest",
  "Investment Band",
  "Ideal Start",
  "Project Details",
  "Primary Goal",
  "Consent",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function validatePayload(body: Record<string, unknown>): { ok: boolean; errors: string[] } {
  const errors: string[] = [];

  for (const field of REQUIRED_FIELDS) {
    const value = body[field];
    if (value === undefined || value === null || (typeof value === "string" && value.trim() === "")) {
      errors.push(`${field} is required`);
    }
  }

  const email = body["Work Email"];
  if (typeof email === "string" && !EMAIL_RE.test(email)) {
    errors.push("Work Email must be a valid email address");
  }

  const consent = body["Consent"];
  if (consent !== true && consent !== "true") {
    errors.push("Consent must be confirmed");
  }

  const details = body["Project Details"];
  if (typeof details === "string" && details.trim().length < 20) {
    errors.push("Project Details must be at least 20 characters");
  }

  return { ok: errors.length === 0, errors };
}

export async function onRequest(context: EventContext): Promise<Response> {
  const request = context.request;
  const origin = request.headers.get("Origin") ?? "*";

  // CORS preflight
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Idempotency-Key",
        "Access-Control-Max-Age": "86400",
      },
    });
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ ok: false, error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": origin },
    });
  }

  const ip = getClientIp(request);
  if (!checkRateLimit(ip)) {
    return new Response(JSON.stringify({ ok: false, error: "Too many requests. Please wait a moment." }), {
      status: 429,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": origin,
        "Retry-After": getRateLimitRetryAfter(ip),
      },
    });
  }

  const idempotencyKey = request.headers.get("Idempotency-Key");
  if (idempotencyKey && !checkIdempotency(idempotencyKey)) {
    return new Response(JSON.stringify({ ok: false, error: "Duplicate request" }), {
      status: 409,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": origin },
    });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "Invalid JSON" }), {
      status: 400,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": origin },
    });
  }

  // Honeypot (B2.4): bots auto-fill this field; humans leave it empty.
  // Suspicious submissions appear successful but are never forwarded.
  if (typeof body[HONEYPOT_FIELD] === "string" && (body[HONEYPOT_FIELD] as string).trim() !== "") {
    return new Response(JSON.stringify({ ok: true, received: true, forwarded: false }), {
      status: 200,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": origin },
    });
  }

  // Turnstile (B2.4): server-side verification, fail closed.
  const turnstileToken = body["cf-turnstile-response"];
  if (!(await verifyTurnstile(turnstileToken, request, context.env))) {
    return new Response(JSON.stringify({ ok: false, error: "Verification failed. Please try again." }), {
      status: 400,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": origin },
    });
  }

  const validation = validatePayload(body);
  if (!validation.ok) {
    return new Response(JSON.stringify({ ok: false, errors: validation.errors }), {
      status: 422,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": origin },
    });
  }

  // B2.2: local-only response. No outbound forwarding (B3 will wire the real integration).
  return new Response(
    JSON.stringify({ ok: true, received: true, forwarded: false }),
    {
      status: 200,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": origin },
    },
  );
}