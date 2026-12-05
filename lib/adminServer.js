import crypto from "node:crypto";
import { SITE_CONFIG } from "../config/site.config.js";
import { escapeHtml } from "./renderTemplates.js";

const COOKIE_NAME = "punarva_admin_session";
const SESSION_TTL_SECONDS = 8 * 60 * 60;
const EPHEMERAL_FALLBACK_SECRET = crypto.randomBytes(32).toString("hex");

function getSigningSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSPHRASE_HASH ||
    process.env.ADMIN_PASSPHRASE ||
    EPHEMERAL_FALLBACK_SECRET
  );
}

function sha256Buffer(value) {
  return crypto.createHash("sha256").update(String(value || ""), "utf8").digest();
}

function verifyPassphrase(candidate) {
  if (!candidate || typeof candidate !== "string") return { ok: false, configured: true };
  const rawPass = (process.env.ADMIN_PASSPHRASE || "").trim();
  const rawHash = (process.env.ADMIN_PASSPHRASE_HASH || "").trim().toLowerCase();

  if (!rawPass && !rawHash) {
    return { ok: false, configured: false };
  }

  const candidateDigest = sha256Buffer(candidate);

  if (rawHash && /^[0-9a-f]{64}$/.test(rawHash)) {
    const expectedBuf = Buffer.from(rawHash, "hex");
    if (crypto.timingSafeEqual(candidateDigest, expectedBuf)) {
      return { ok: true, configured: true };
    }
  }

  if (rawPass) {
    const expectedBuf = sha256Buffer(rawPass);
    if (crypto.timingSafeEqual(candidateDigest, expectedBuf)) {
      return { ok: true, configured: true };
    }
  }

  return { ok: false, configured: true };
}

function createSessionToken() {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ exp, nonce: crypto.randomBytes(8).toString("hex") })).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function verifySessionToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof decoded.exp === "number" && decoded.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  }
  return out;
}

function isBasicAuthValid(authHeader) {
  if (!authHeader || !authHeader.startsWith("Basic ")) return false;
  try {
    const decoded = Buffer.from(authHeader.slice(6), "base64").toString("utf8");
    const colon = decoded.indexOf(":");
    const pass = colon === -1 ? decoded : decoded.slice(colon + 1);
    return verifyPassphrase(pass).ok;
  } catch {
    return false;
  }
}

function isAuthenticated(req) {
  const cookies = parseCookies(req.headers && req.headers.cookie);
  if (verifySessionToken(cookies[COOKIE_NAME])) return true;
  if (isBasicAuthValid(req.headers && req.headers.authorization)) return true;
  return false;
}

async function readRequestBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string") {
    return Object.fromEntries(new URLSearchParams(req.body));
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return Object.fromEntries(new URLSearchParams(raw));
}

function renderLoginHtml(errorMsg = "") {
  const errorBlock = errorMsg
    ? `<div role="alert" style="margin-top:16px;padding:12px 14px;border:1px solid #991b1b;background:#fef2f2;color:#7f1d1d;font-size:13px;">${escapeHtml(errorMsg)}</div>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PUNARVA Atelier — Protected Administration</title>
  <meta name="robots" content="noindex, nofollow" />
  <link rel="icon" type="image/png" sizes="32x32" href="/images/brand/favicon-32x32.png" />
  <style>
    body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#F7F1E5;color:#302820;font-family:system-ui,-apple-system,sans-serif;}
    .card{max-width:440px;width:100%;background:#EDE2CF;border:1px solid rgba(48,40,32,0.18);padding:36px;}
    .eyebrow{font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#173D30;font-weight:600;}
    h1{font-family:Georgia,serif;font-weight:400;font-size:30px;margin:10px 0 6px;color:#302820;}
    p{font-size:13px;line-height:1.6;color:rgba(48,40,32,0.8);margin:0 0 20px;}
    label{display:block;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;margin-bottom:8px;}
    input{width:100%;box-sizing:border-box;padding:12px 14px;border:1px solid rgba(48,40,32,0.25);background:#F7F1E5;color:#302820;font-size:14px;}
    button{margin-top:18px;width:100%;padding:13px 18px;background:#173D30;color:#F7F1E5;border:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;cursor:pointer;}
    button:hover{background:#B89552;color:#102B22;}
    .back{display:inline-block;margin-top:20px;font-size:12px;color:#173D30;text-decoration:underline;}
  </style>
</head>
<body>
  <main class="card">
    <span class="eyebrow">PUNARVA · Server-Protected Console</span>
    <h1>Atelier Sign In</h1>
    <p>Authentication is verified server-side before accessing internal brand and SKU configuration metadata.</p>
    <form method="POST" action="/admin">
      <label for="passphrase">Studio Passphrase</label>
      <input id="passphrase" name="passphrase" type="password" required autocomplete="current-password" placeholder="Enter passphrase" />
      ${errorBlock}
      <button type="submit">Authenticate &amp; Continue</button>
    </form>
    <a class="back" href="/">← Return to Public Storefront</a>
  </main>
</body>
</html>`;
}

function renderAuthenticatedWorkspaceHtml() {
  const rows = SITE_CONFIG.products
    .map((p) => {
      const pct =
        p.originalPrice && p.price && p.originalPrice > p.price
          ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
          : 0;
      return `<tr>
        <td><strong>${escapeHtml(p.name)}</strong><br/><small style="color:#5A4E43">${escapeHtml(p.id)}</small></td>
        <td>${escapeHtml(p.weight)}</td>
        <td>${p.originalPrice ? `<span style="text-decoration:line-through;opacity:0.6">₹${escapeHtml(p.originalPrice)}</span> ` : ""}${p.price ? `<strong>₹${escapeHtml(p.price)}</strong>` : "Enquiry-based"}${pct ? ` <small style="color:#173D30">(${pct}% off)</small>` : ""}</td>
        <td>${escapeHtml(p.ingredientsStatus)}</td>
      </tr>`;
    })
    .join("");

  const safeJson = JSON.stringify(SITE_CONFIG, null, 2)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PUNARVA Atelier — Configuration Console</title>
  <meta name="robots" content="noindex, nofollow" />
  <link rel="icon" type="image/png" sizes="32x32" href="/images/brand/favicon-32x32.png" />
  <style>
    body{margin:0;padding:32px 20px;background:#F7F1E5;color:#302820;font-family:system-ui,-apple-system,sans-serif;}
    .wrap{max-width:900px;margin:0 auto;}
    header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding-bottom:20px;border-bottom:1px solid rgba(48,40,32,0.16);margin-bottom:28px;}
    h1{font-family:Georgia,serif;font-weight:400;font-size:32px;margin:0;}
    .badge{display:inline-block;padding:4px 10px;background:#173D30;color:#F7F1E5;font-size:10px;letter-spacing:0.16em;text-transform:uppercase;}
    .panel{background:#EDE2CF;border:1px solid rgba(48,40,32,0.15);padding:24px;margin-bottom:24px;}
    h2{font-family:Georgia,serif;font-weight:400;font-size:22px;margin:0 0 14px;}
    table{width:100%;border-collapse:collapse;font-size:13px;background:#F7F1E5;}
    th,td{padding:10px 12px;border:1px solid rgba(48,40,32,0.12);text-align:left;}
    th{background:#173D30;color:#F7F1E5;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;font-weight:500;}
    pre{background:#302820;color:#F7F1E5;padding:16px;overflow:auto;max-height:360px;font-size:12px;line-height:1.5;}
    .btn{padding:10px 16px;background:#173D30;color:#F7F1E5;border:0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;cursor:pointer;text-decoration:none;display:inline-block;}
    .btn-outline{background:transparent;color:#173D30;border:1px solid #173D30;}
    .actions{display:flex;gap:10px;align-items:center;}
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div>
        <span class="badge">Authenticated Studio Session</span>
        <h1 style="margin-top:8px;">PUNARVA Brand &amp; SKU Configuration</h1>
      </div>
      <div class="actions">
        <a class="btn btn-outline" href="/">View Storefront</a>
        <form method="POST" action="/admin?action=logout" style="margin:0;">
          <button type="submit" class="btn">Sign Out</button>
        </form>
      </div>
    </header>

    <section class="panel">
      <h2>Active Botanical Coordinates</h2>
      <p style="font-size:13px;margin:4px 0;"><strong>Brand:</strong> ${escapeHtml(SITE_CONFIG.brand.name)} — ${escapeHtml(SITE_CONFIG.brand.tagline)}</p>
      <p style="font-size:13px;margin:4px 0;"><strong>Email:</strong> ${escapeHtml(SITE_CONFIG.contact.email)} · <strong>Origin:</strong> ${escapeHtml(SITE_CONFIG.contact.locationDisplay)}</p>
      <p style="font-size:13px;margin:4px 0;"><strong>Verified Social:</strong> ${escapeHtml(SITE_CONFIG.social.instagram.handle)} (${escapeHtml(SITE_CONFIG.social.instagram.url)})</p>
    </section>

    <section class="panel">
      <h2>Configured Collection (4 Editions)</h2>
      <table>
        <thead>
          <tr><th>Edition</th><th>Pack Count</th><th>Pricing Mode</th><th>Composition Status</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </section>

    <section class="panel">
      <h2>Canonical config/site.config.js Snapshot</h2>
      <p style="font-size:12px;color:#5A4E43;margin-top:0;">Repository updates to <code>config/site.config.js</code> govern public build output cleanly without exposing editing tools to customers.</p>
      <pre>${safeJson}</pre>
    </section>
  </div>
</body>
</html>`;
}

function sendHtml(res, statusCode, html, extraHeaders = {}) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, private, max-age=0");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  for (const [k, v] of Object.entries(extraHeaders)) {
    res.setHeader(k, v);
  }
  res.end(html);
}

export async function handleAdminRequest(req, res) {
  const url = new URL(req.url || "/admin", "http://localhost");
  const isSecure =
    (req.headers && req.headers["x-forwarded-proto"] === "https") ||
    process.env.VERCEL === "1";
  const secureFlag = isSecure ? "; Secure" : "";

  if (req.method === "POST") {
    if (url.searchParams.get("action") === "logout") {
      res.statusCode = 303;
      res.setHeader(
        "Set-Cookie",
        `${COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secureFlag}`
      );
      res.setHeader("Location", "/admin");
      res.setHeader("Cache-Control", "no-store, private");
      res.end();
      return;
    }

    const body = await readRequestBody(req);
    const check = verifyPassphrase(body.passphrase || "");
    if (!check.configured) {
      return sendHtml(
        res,
        503,
        renderLoginHtml(
          "Server passphrase not configured. Set ADMIN_PASSPHRASE or ADMIN_PASSPHRASE_HASH in environment variables."
        )
      );
    }

    if (!check.ok) {
      return sendHtml(res, 401, renderLoginHtml("Invalid studio passphrase."));
    }

    const token = createSessionToken();
    res.statusCode = 303;
    res.setHeader(
      "Set-Cookie",
      `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_TTL_SECONDS}${secureFlag}`
    );
    res.setHeader("Location", "/admin");
    res.setHeader("Cache-Control", "no-store, private");
    res.end();
    return;
  }

  if (isAuthenticated(req)) {
    return sendHtml(res, 200, renderAuthenticatedWorkspaceHtml());
  }

  return sendHtml(res, 401, renderLoginHtml());
}
