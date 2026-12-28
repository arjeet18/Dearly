const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
const MAX_BODY_BYTES = 16 * 1024;
const MAX_NOTE = 12000;

function response(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { ...JSON_HEADERS, ...headers } });
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const allowed = env.ALLOWED_ORIGIN;
  if (!origin || !allowed || origin !== allowed) return {};
  return {
    "access-control-allow-origin": allowed,
    "access-control-allow-methods": "GET, POST, PATCH, OPTIONS",
    "access-control-allow-headers": "content-type, authorization",
    "vary": "Origin"
  };
}

function cleanGift(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  if (typeof value.name !== "string" || typeof value.note !== "string") return null;
  const text = (v, max) => typeof v === "string" ? v.slice(0, max) : "";
  const formats = new Set(["letter", "museum", "soundtrack", "reasons", "surprise", "openwhen", "timeline"]);
  const themes = new Set(["celestial", "garden", "sunset", "cinema"]);
  return {
    name: text(value.name, 48),
    occasion: text(value.occasion, 80),
    signature: text(value.signature, 48),
    theme: themes.has(value.theme) ? value.theme : "celestial",
    format: formats.has(value.format) ? value.format : "letter",
    note: text(value.note, MAX_NOTE),
    details: Array.isArray(value.details) ? value.details.slice(0, 3).map(item => text(item, 600)) : [],
    trackTitle: text(value.trackTitle, 80),
    trackArtist: text(value.trackArtist, 80),
    trackUrl: text(value.trackUrl, 400),
    surpriseQuestion: text(value.surpriseQuestion, 300),
    surpriseAnswer: text(value.surpriseAnswer, 600),
    surpriseNote: text(value.surpriseNote, 2000)
  };
}

async function readJson(request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_BODY_BYTES) throw new Error("body_too_large");
  const raw = await request.text();
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) throw new Error("body_too_large");
  try { return JSON.parse(raw); } catch { throw new Error("invalid_json"); }
}

function randomHex(bytes = 16) {
  const data = crypto.getRandomValues(new Uint8Array(bytes));
  return Array.from(data, byte => byte.toString(16).padStart(2, "0")).join("");
}

async function sha256(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function requireEditor(request, env, giftId) {
  const match = /^Bearer ([A-Za-z0-9_-]{40,100})$/.exec(request.headers.get("Authorization") || "");
  if (!match) return false;
  const tokenHash = await sha256(match[1]);
  const row = await env.DB.prepare(
    "SELECT id FROM gifts WHERE id = ? AND edit_token_hash = ? AND status = 'draft'"
  ).bind(giftId, tokenHash).first();
  return Boolean(row);
}


async function razorpayCall(env, path, options = {}) {
  if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) throw new Error('payment_not_configured');
  const auth = btoa(env.RAZORPAY_KEY_ID + ':' + env.RAZORPAY_KEY_SECRET);
  const response = await fetch('https://api.razorpay.com/v1' + path, { ...options, headers: { authorization: 'Basic ' + auth, 'content-type': 'application/json' } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error('razorpay_request_failed');
  return data;
}
async function hmacHex(secret, value) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value));
  return Array.from(new Uint8Array(sig), b => b.toString(16).padStart(2, '0')).join('');
}
function constantTimeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function handle(request, env) {
  const url = new URL(request.url);
  if (request.method === "OPTIONS") return new Response(null, { status: 204 });
  if (url.pathname === "/health" && request.method === "GET") return response({ ok: true });

  if (url.pathname === "/v1/gifts" && request.method === "POST") {
    const body = await readJson(request);
    const gift = cleanGift(body.gift);
    if (!gift || !gift.name.trim() || !gift.note.trim()) return response({ error: "invalid_gift" }, 400);
    const id = randomHex(16);
    const editToken = randomHex(32);
    const now = new Date().toISOString();
    await env.DB.prepare(
      "INSERT INTO gifts (id, status, payload_json, edit_token_hash, created_at, updated_at) VALUES (?, 'draft', ?, ?, ?, ?)"
    ).bind(id, JSON.stringify(gift), await sha256(editToken), now, now).run();
    return response({ id, editToken, status: "draft" }, 201);
  }

  const giftRoute = /^\/v1\/gifts\/([a-f0-9]{32})(?:\/(publish))?$/.exec(url.pathname);
  if (giftRoute) {
    const [, id, action] = giftRoute;
    if (request.method === "GET" && !action) {
      const row = await env.DB.prepare(
        "SELECT payload_json, premium_paid FROM gifts WHERE id = ? AND status = 'published'"
      ).bind(id).first();
      if (!row) return response({ error: "not_found" }, 404);
      return response({ gift: JSON.parse(row.payload_json) }, 200, { "cache-control": "public, max-age=60" });
    }
    if (!await requireEditor(request, env, id)) return response({ error: "unauthorized" }, 401);
    if (request.method === "PATCH" && !action) {
      const body = await readJson(request);
      const gift = cleanGift(body.gift);
      if (!gift || !gift.name.trim() || !gift.note.trim()) return response({ error: "invalid_gift" }, 400);
      await env.DB.prepare(
        "UPDATE gifts SET payload_json = ?, updated_at = ? WHERE id = ? AND status = 'draft'"
      ).bind(JSON.stringify(gift), new Date().toISOString(), id).run();
      return response({ id, status: "draft" });
    }
    if (request.method === "POST" && action === "publish") {
      const now = new Date().toISOString();
      await env.DB.prepare(
        "UPDATE gifts SET status = 'published', published_at = ?, updated_at = ? WHERE id = ? AND status = 'draft'"
      ).bind(now, now, id).run();
      return response({ id, status: "published" });
    }
  }
  return response({ error: "not_found" }, 404);
}

export default {
  async fetch(request, env) {
    const headers = corsHeaders(request, env);
    try {
      const result = await handle(request, env);
      const merged = new Headers(result.headers);
      for (const [key, value] of Object.entries(headers)) merged.set(key, value);
      return new Response(result.body, { status: result.status, statusText: result.statusText, headers: merged });
    } catch (error) {
      const code = error instanceof Error ? error.message : "internal_error";
      if (code === "body_too_large") return response({ error: code }, 413, headers);
      if (code === "invalid_json") return response({ error: code }, 400, headers);
      return response({ error: "internal_error" }, 500, headers);
    }
  }
};