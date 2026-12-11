// Serveur du site : il ne gère qu'une adresse, /api/note (le formulaire "Envoyer une note").
// Tout le reste (pages, images...) est servi directement par Cloudflare, sans passer par ici.
//
// Une note doit passer ces contrôles avant de partir :
//   1. elle vient bien de mon site (en-tête Origin)
//   2. pas plus de 3 notes par minute pour une même adresse IP
//   3. le test anti-robot Turnstile est validé (clé secrète gardée dans Cloudflare, jamais dans le code)
//   4. les champs sont propres (longueurs, format de l'e-mail)
// Ensuite le mail part vers ma boîte avec Cloudflare Email Routing.
import { EmailMessage } from "cloudflare:email";

const TO = "dhifaouiwael@gmail.com";
const FROM = "note@dhifaouiwael.com";
const KINDS = ["Une opportunité pro", "Une question", "Juste un petit mot"];

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
});

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/api/note") return note(req, env, url);
    return env.ASSETS.fetch(req);
  }
};

async function note(req, env, url) {
  if (req.method !== "POST") return json({ ok: false, error: "method" }, 405);

  // 1. même site uniquement
  if (req.headers.get("Origin") !== url.origin) return json({ ok: false, error: "origin" }, 403);

  // 2. limite par IP
  const ip = req.headers.get("CF-Connecting-IP") || "unknown";
  if (env.LIMITER) {
    const { success } = await env.LIMITER.limit({ key: ip });
    if (!success) return json({ ok: false, error: "rate" }, 429);
  }

  // un petit message ne dépasse jamais quelques Ko
  if (+(req.headers.get("Content-Length") || 0) > 10000) return json({ ok: false, error: "size" }, 413);
  let d;
  try { d = await req.json(); } catch (e) { return json({ ok: false, error: "invalid" }, 400); }

  // 3. anti-robot
  if (!(await human(d.token, ip, env))) return json({ ok: false, error: "captcha" }, 403);

  // 4. champs
  const clean = (v, max) => String(v == null ? "" : v).replace(/\r\n?/g, "\n").trim().slice(0, max);
  const oneLine = (v) => v.replace(/[\u0000-\u001f\u007f]/g, " ").trim();   // pas de retour à la ligne dans les en-têtes du mail
  const name = oneLine(clean(d.name, 80));
  const email = oneLine(clean(d.email, 120));
  const msg = clean(d.msg, 2000);
  const kind = KINDS[d.kind] ? +d.kind : 0;
  const lang = d.lang === "en" ? "en" : "fr";
  if (!name || msg.length < 10 || !/^[^\s@<>()",;]+@[^\s@<>()",;]+\.[^\s@<>()",;]{2,}$/.test(email)) {
    return json({ ok: false, error: "invalid" }, 400);
  }
  // champ piège rempli ou formulaire envoyé trop vite : on envoie quand même, mais c'est signalé dans l'objet
  const suspect = !!d.website || +d.elapsed < 1500;

  const subject = `${suspect ? "[robot ?] " : ""}Portfolio · ${KINDS[kind]} · ${name}`;
  const body = [
    `Nom : ${name}`,
    `E-mail : ${email}`,
    `Sujet : ${KINDS[kind]}`,
    `Langue : ${lang}`,
    "",
    msg,
    "",
    "—",
    "Envoyé depuis le formulaire de www.dhifaouiwael.com. Répondre à ce mail répond directement à la personne."
  ].join("\n");

  try {
    await env.MAIL.send(new EmailMessage(FROM, TO, mime({ subject, body, replyTo: email })));
  } catch (e) {
    console.error("envoi du mail impossible :", e && e.message);
    return json({ ok: false, error: "send" }, 502);
  }
  return json({ ok: true });
}

// Vérifie le jeton Turnstile auprès de Cloudflare
async function human(token, ip, env) {
  if (!token || !env.TURNSTILE_SECRET) return false;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET);
  form.append("response", String(token).slice(0, 2048));
  form.append("remoteip", ip);
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const j = await r.json();
    return j.success === true;
  } catch (e) {
    return false;
  }
}

// Construit le mail brut (format MIME), en UTF-8 pour garder les accents
function mime({ subject, body, replyTo }) {
  const b64 = (s) => {
    const bytes = new TextEncoder().encode(s);
    let bin = "";
    for (const b of bytes) bin += String.fromCharCode(b);
    return btoa(bin);
  };
  const lines = (s) => s.match(/.{1,76}/g).join("\r\n");
  return [
    `From: "Portfolio Wael" <${FROM}>`,
    `To: <${TO}>`,
    `Reply-To: <${replyTo}>`,
    `Subject: =?UTF-8?B?${b64(subject)}?=`,
    `Message-ID: <${crypto.randomUUID()}@dhifaouiwael.com>`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    lines(b64(body)),
    ""
  ].join("\r\n");
}
