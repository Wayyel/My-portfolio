// Formulaire de note : la note part vers /api/note (worker/index.js), qui m'envoie le mail.
// Aucune clé dans ce fichier : la clé secrète anti-robot est gardée dans Cloudflare.
// Si l'envoi échoue, on propose d'écrire depuis sa messagerie.
(function () {
  "use strict";
  const TO = "dhifaouiwael@gmail.com";   // seulement pour le lien "Envoyer par ma messagerie"
  const API = "/api/note";
  // Clé publique Turnstile (anti-robot de Cloudflare). Elle est faite pour être visible.
  const TURNSTILE_SITEKEY = "0x4AAAAAAGqkdEvD8qi62_s9";
  // fetch avec un timeout, pour ne pas rester bloqué si le serveur ne répond pas
  const timed = (url, opts, ms) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); return fetch(url, { ...opts, signal: c.signal }).finally(() => clearTimeout(t)); };
  const MAX = 2000;
  const root = document.querySelector("[data-note]");
  if (!root) return;
  const lang = () => (window.PG && window.PG.lang()) || "fr";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const T = {
    fr: { perks: ["Réponse en général sous 48 h", "Vos infos servent uniquement à vous répondre"], robot: "La vérification anti-robot n’est pas encore validée : attendez une seconde puis réessayez.", wait: "Trop de notes envoyées d’un coup : réessayez dans une minute.", hi: "Écrivez-moi", lead: "Une opportunité, une question ou juste un petit mot ? Je lis chaque note avec attention.", kind: "C’est à propos de…", kinds: ["Une opportunité pro", "Une question", "Juste un petit mot"],
          name: "Votre nom", email: "Votre e-mail", emailHint: "Pour pouvoir vous répondre", msg: "Votre message", msgPh: "Bonjour Wael, …", consent: "J’accepte que ces informations soient utilisées uniquement pour me répondre.", policy: "Politique de confidentialité",
          send: "Envoyer la note", sending: "Envoi…", okT: "Note envoyée !", ok: "Merci {name}, votre message est bien parti. Je vous réponds dès que possible.", again: "Écrire une autre note",
          err: "L’envoi n’a pas fonctionné.", mail: "Envoyer par ma messagerie", req: "Ce champ est requis.", badEmail: "Adresse e-mail invalide.", short: "Votre message est un peu court (10 caractères minimum).", tick: "Merci de cocher la case.", subject: "Nouvelle note depuis le portfolio" },
    en: { perks: ["Usually answered within 48 h", "Your details are only used to reply"], robot: "The anti-robot check isn’t complete yet: wait a second and try again.", wait: "Too many notes in a row: please try again in a minute.", hi: "Write to me", lead: "An opportunity, a question or just a quick hello? I read every note carefully.", kind: "It’s about…", kinds: ["A job opportunity", "A question", "Just a quick word"],
          name: "Your name", email: "Your email", emailHint: "So I can reply to you", msg: "Your message", msgPh: "Hi Wael, …", consent: "I agree that this information is used only to reply to me.", policy: "Privacy policy",
          send: "Send the note", sending: "Sending…", okT: "Note sent!", ok: "Thank you {name}, your message is on its way. I’ll get back to you as soon as possible.", again: "Write another note",
          err: "Sending did not work.", mail: "Send with my email app", req: "This field is required.", badEmail: "Invalid email address.", short: "Your message is a little short (10 characters minimum).", tick: "Please tick the box.", subject: "New note from the portfolio" }
  };
  const PLANE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 3.5 2.8 10.6c-.8.3-.8 1.4 0 1.7l6.3 2.4 2.4 6.3c.3.8 1.4.8 1.7 0L21.5 3.5z"/><path d="m9.1 14.7 4.6-4.6"/></svg>';
  let state = { kind: 0, name: "", email: "", msg: "", consent: false }, opened = Date.now(), view = "form";

  function render() {
    const t = T[lang()] || T.fr;
    if (view === "ok") {
      root.innerHTML = `<div class="nt-card nt-done" tabindex="-1"><div class="nt-done__plane">${PLANE}</div><h2>${esc(t.okT)}</h2><p>${esc(t.ok.replace("{name}", state.name.split(" ")[0] || ""))}</p>
        <button type="button" class="nt-btn nt-btn--ghost" data-again>${esc(t.again)}</button></div>`;
      root.querySelector(".nt-done").focus({ preventScroll: true });
      return;
    }
    root.innerHTML = `<div class="nt-card">
      <aside class="nt-side"><div class="nt-side__plane">${PLANE}</div><h2>${esc(t.hi)}</h2><p>${esc(t.lead)}</p>
        <ul class="nt-perks">${t.perks.map((x, i) => `<li><span aria-hidden="true">${["⏱", "🔒"][i]}</span>${esc(x)}</li>`).join("")}</ul></aside>
      <form class="nt-form" novalidate>
        <fieldset class="nt-kinds"><legend>${esc(t.kind)}</legend>${t.kinds.map((k, i) => `<label class="nt-kind"><input type="radio" name="kind" value="${i}"${state.kind === i ? " checked" : ""}><span>${esc(k)}</span></label>`).join("")}</fieldset>
        <div class="nt-row">
          <label class="nt-field"><span>${esc(t.name)}</span><input name="name" autocomplete="name" maxlength="80" required value="${esc(state.name)}"><em class="nt-err" data-for="name"></em></label>
          <label class="nt-field"><span>${esc(t.email)}</span><input name="email" type="email" autocomplete="email" maxlength="120" required placeholder="${esc(t.emailHint)}" value="${esc(state.email)}"><em class="nt-err" data-for="email"></em></label>
        </div>
        <label class="nt-field nt-field--msg"><span>${esc(t.msg)} <small class="nt-count" aria-live="polite">${state.msg.length} / ${MAX}</small></span><textarea name="msg" maxlength="${MAX}" required placeholder="${esc(t.msgPh)}">${esc(state.msg)}</textarea><em class="nt-err" data-for="msg"></em></label>
        <label class="nt-hp" aria-hidden="true">Ne pas remplir<input name="nt_trap_x" tabindex="-1" autocomplete="new-password" data-lpignore="true" data-1p-ignore data-bwignore></label>
        <div class="nt-ts" data-ts></div>
        <div class="nt-foot">
          <label class="nt-check"><input type="checkbox" name="consent"${state.consent ? " checked" : ""}><span>${esc(t.consent)} <a href="confidentialite.html">${esc(t.policy)}</a></span><em class="nt-err" data-for="consent"></em></label>
          <button type="submit" class="nt-btn"><span>${esc(t.send)}</span>${PLANE}</button>
        </div>
        <p class="nt-status" role="status"></p>
      </form></div>`;
  }
  function errors(f, t) {
    const e = {};
    if (!state.name.trim()) e.name = t.req;
    if (!state.email.trim()) e.email = t.req; else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(state.email.trim())) e.email = t.badEmail;
    if (state.msg.trim().length < 10) e.msg = state.msg.trim() ? t.short : t.req;
    if (!state.consent) e.consent = t.tick;
    f.querySelectorAll(".nt-err").forEach((x) => { x.textContent = e[x.dataset.for] || ""; });
    f.querySelectorAll("input,textarea").forEach((x) => x.setAttribute("aria-invalid", String(!!e[x.name])));
    return e;
  }
  function mailto(t) {
    const body = `${state.msg}\n\n— ${state.name} (${state.email})`;
    return `mailto:${TO}?subject=${encodeURIComponent(t.subject + " · " + t.kinds[state.kind])}&body=${encodeURIComponent(body)}`;
  }
  root.addEventListener("input", (ev) => {
    const x = ev.target;
    if (x.name === "kind") state.kind = +x.value;
    else if (x.name === "consent") state.consent = x.checked;
    else if (x.name in state) state[x.name] = x.value;
    if (x.name === "msg") root.querySelector(".nt-count").textContent = `${x.value.length} / ${MAX}`;
    const err = root.querySelector(`.nt-err[data-for="${x.name}"]`); if (err && err.textContent) errors(root.querySelector("form"), T[lang()] || T.fr);
  });
  root.addEventListener("click", (ev) => { if (ev.target.closest("[data-again]")) { view = "form"; state.msg = ""; opened = Date.now(); render(); } });
  root.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const f = ev.target.closest("form"), t = T[lang()] || T.fr, st = f.querySelector(".nt-status"), btn = f.querySelector(".nt-btn");
    const e = errors(f, t);
    if (Object.keys(e).length) { const first = f.querySelector('[aria-invalid="true"]'); if (first) first.focus(); return; }
    // Le champ piège (nt_trap_x) est envoyé au serveur : s'il est rempli, le mail arrive avec [robot ?] dans l'objet.
    btn.disabled = true; btn.classList.add("is-sending"); btn.querySelector("span").textContent = t.sending; st.textContent = "";
    try {
      const token = window.turnstile && tsId != null ? window.turnstile.getResponse(tsId) : "";
      if (!token) { const er = new Error("robot"); er.robot = true; throw er; }
      const r = await timed(API, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: state.name.trim(), email: state.email.trim(), msg: state.msg.trim(), kind: state.kind, lang: lang(),
          website: f.nt_trap_x.value, elapsed: Date.now() - opened, token }) }, 12000);
      if (!r.ok) {
        const j = await r.json().catch(() => ({}));
        const er = new Error(j.error || r.status); er.wait = r.status === 429; er.robot = j.error === "captcha"; throw er;
      }
      btn.classList.add("is-flying");
      setTimeout(() => { view = "ok"; render(); }, 320);
    } catch (err) {
      btn.disabled = false; btn.classList.remove("is-sending"); btn.querySelector("span").textContent = t.send;
      st.innerHTML = err.wait ? esc(t.wait) : err.robot ? esc(t.robot) : `${esc(t.err)} <a href="${esc(mailto(t))}">${esc(t.mail)}</a>`;
      if (window.turnstile && tsId != null) window.turnstile.reset(tsId);   // un jeton ne sert qu'une fois
    }
  });

  // Turnstile : le script de Cloudflare est chargé une fois, puis le widget est recréé
  // à chaque fois que le formulaire est redessiné (changement de langue par exemple).
  let tsId = null, tsLoading = false;
  function mountTurnstile() {
    const box = root.querySelector("[data-ts]");
    if (!box) { tsId = null; return; }
    if (!window.turnstile) {
      if (!tsLoading) {
        tsLoading = true;
        const sc = document.createElement("script");
        sc.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        sc.async = true;
        sc.onload = mountTurnstile;
        document.head.appendChild(sc);
      }
      return;
    }
    if (tsId != null) { try { window.turnstile.remove(tsId); } catch (e) {} }
    tsId = window.turnstile.render(box, {
      sitekey: TURNSTILE_SITEKEY,
      theme: document.documentElement.dataset.theme === "light" ? "light" : "dark",
      language: lang(),
      size: "flexible"
    });
  }
  function show() { render(); mountTurnstile(); }
  root.addEventListener("click", (ev) => { if (ev.target.closest("[data-again]")) setTimeout(mountTurnstile); });
  document.addEventListener("pg:lang", show);
  document.addEventListener("theme:change", mountTurnstile);
  show();
})();
