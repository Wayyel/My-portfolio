// Formulaire de note : envoi par mail via Web3Forms.
// Si Web3Forms ne répond pas, on essaie FormSubmit.
// En dernier recours, on propose d'écrire depuis sa messagerie.
(function () {
  "use strict";
  const TO = "dhifaouiwael@gmail.com";
  const ENDPOINT = "https://formsubmit.co/ajax/" + TO;   // secours si Web3Forms échoue
  // Clé Web3Forms. Elle peut être publique : elle ne sert qu'à m'envoyer les notes.
  const WEB3FORMS_KEY = "2e1da582-d2c6-41b1-aeba-c20fd8e04716";
  const API = "/api/note";
  // fetch avec un timeout, pour ne pas rester bloqué si un service ne répond pas
  const timed = (url, opts, ms) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); return fetch(url, { ...opts, signal: c.signal }).finally(() => clearTimeout(t)); };
  // Pas de serveur /api/note sur Cloudflare Pages, donc on passe direct par Web3Forms.
  // Si un jour je passe sur un Worker, mettre USE_API à true.
  const USE_API = false;
  let apiHere = USE_API ? null : false;
  if (USE_API && location.protocol.startsWith("http")) {
    timed(API, { method: "GET" }, 3000)
      .then((r) => { apiHere = (r.headers.get("content-type") || "").includes("application/json"); })
      .catch(() => { apiHere = false; });
  }
  const MAX = 2000;
  const root = document.querySelector("[data-note]");
  if (!root) return;
  const lang = () => (window.PG && window.PG.lang()) || "fr";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const T = {
    fr: { perks: ["Réponse en général sous 48 h", "Vos infos servent uniquement à vous répondre"], activate: "Le formulaire vient d’être créé : il doit d’abord être activé. Le propriétaire du site a reçu un e-mail « Activate Form » (pensez aussi aux spams). Une fois activé, réessayez.", wait: "Une note vient déjà de partir : réessayez dans 30 secondes.", hi: "Écrivez-moi", lead: "Une opportunité, une question ou juste un petit mot ? Je lis chaque note avec attention.", kind: "C’est à propos de…", kinds: ["Une opportunité pro", "Une question", "Juste un petit mot"],
          name: "Votre nom", email: "Votre e-mail", emailHint: "Pour pouvoir vous répondre", msg: "Votre message", msgPh: "Bonjour Wael, …", consent: "J’accepte que ces informations soient utilisées uniquement pour me répondre.", policy: "Politique de confidentialité",
          send: "Envoyer la note", sending: "Envoi…", okT: "Note envoyée !", ok: "Merci {name}, votre message est bien parti. Je vous réponds dès que possible.", again: "Écrire une autre note",
          err: "L’envoi n’a pas fonctionné.", mail: "Envoyer par ma messagerie", req: "Ce champ est requis.", badEmail: "Adresse e-mail invalide.", short: "Votre message est un peu court (10 caractères minimum).", tick: "Merci de cocher la case.", subject: "Nouvelle note depuis le portfolio" },
    en: { perks: ["Usually answered within 48 h", "Your details are only used to reply"], activate: "This form was just created and must be activated first. The site owner has received an “Activate Form” e-mail (check spam too). Once activated, try again.", wait: "A note was just sent: please try again in 30 seconds.", hi: "Write to me", lead: "An opportunity, a question or just a quick hello? I read every note carefully.", kind: "It’s about…", kinds: ["A job opportunity", "A question", "Just a quick word"],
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
    // Champ piège pour les robots. On ne bloque pas l'envoi : un gestionnaire de mots de passe
    // peut le remplir par erreur. On ajoute juste [robot ?] dans l'objet du mail.
    const suspect = !!f.nt_trap_x.value || Date.now() - opened < 1500;
    btn.disabled = true; btn.classList.add("is-sending"); btn.querySelector("span").textContent = t.sending; st.textContent = "";
    try {
      // 1) serveur du site (worker/index.js -> Resend) ; 2) Web3Forms si une clé est renseignée ; 3) FormSubmit
      let done = false;
      if (location.protocol.startsWith("http") && apiHere !== false) {   // version statique : étape sautée, aucune attente
        const r = await timed(API, { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: state.name.trim(), email: state.email.trim(), msg: state.msg.trim(), kind: state.kind, lang: lang(), website: f.nt_trap_x.value, elapsed: Date.now() - opened }) }, 6000).catch(() => null);
        if (r && r.ok) done = true;
        else if (r && r.status === 429) { const er = new Error("rate"); er.wait = true; throw er; }
        else if (r && r.status === 400) throw new Error("invalid");
      }
      if (!done && WEB3FORMS_KEY) {   // 2) Web3Forms
        const r = await timed("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: `${suspect ? "[robot ?] " : ""}Portfolio · ${T.fr.kinds[state.kind]} · ${state.name.trim()}`, from_name: "Portfolio Wael",
            name: state.name.trim(), email: state.email.trim(), replyto: state.email.trim(), sujet: T.fr.kinds[state.kind], message: state.msg.trim(), langue: lang(), botcheck: "" }) }, 9000).catch(() => null);
        const j = r ? await r.json().catch(() => ({})) : {};
        if (r && r.ok && j.success) done = true; else console.warn("Web3Forms :", r && r.status, j);
      }
      if (!done) {   // 3) FormSubmit (dernier secours)
        const r = await timed(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ _subject: `${suspect ? "[robot ?] " : ""}${t.subject} · ${t.kinds[state.kind]}`, _template: "table", _captcha: "false", _replyto: state.email.trim(),
            Sujet: T.fr.kinds[state.kind], Nom: state.name.trim(), Email: state.email.trim(), Message: state.msg.trim(), Langue: lang() }) }, 12000);
        const j = await r.json().catch(() => ({}));
        if (!r.ok || String(j.success) !== "true") {
          console.warn("FormSubmit :", r.status, j);   // raison exacte, visible dans la console du navigateur
          const er = new Error(j.message || r.status); er.activate = /activat/i.test(j.message || ""); throw er;
        }
      }
      btn.classList.add("is-flying");
      setTimeout(() => { view = "ok"; render(); }, 320);
    } catch (err) {
      btn.disabled = false; btn.classList.remove("is-sending"); btn.querySelector("span").textContent = t.send;
      st.innerHTML = err.wait ? esc(t.wait) : err.activate ? `${esc(t.activate)} <a href="${esc(mailto(t))}">${esc(t.mail)}</a>` : `${esc(t.err)} <a href="${esc(mailto(t))}">${esc(t.mail)}</a>`;
    }
  });
  document.addEventListener("pg:lang", render);
  render();
})();
