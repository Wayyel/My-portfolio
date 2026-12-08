// Bandeau cookies.
// Pas de cookie pub. Google Analytics tourne en mode consentement : sans "Accepter", aucun cookie n'est posé.
// Window.Consent.open() permet de rouvrir le bandeau (lien dans le footer).
(function () {
  "use strict";
  const GA_ID = "G-RZ611ZNTZR";   // Google Analytics 4 - mettre "" pour désactiver
  const KEY = "portfolio-consent", MAX_AGE = 1000 * 60 * 60 * 24 * 182;   // ≈ 6 mois
  // Version du texte du bandeau : l'augmenter redemande l'accord à tout le monde (ex. : 2 = arrivée de Google Analytics)
  const VERSION = 2;
  const T = {
    fr: { title: "Cookies & confidentialité", text: "Ce site n’utilise aucun cookie publicitaire. Seules vos préférences (thème, langue) sont gardées sur votre appareil. Avec votre accord, une mesure d’audience (Google Analytics) m’aide à savoir quelles pages sont lues, pour améliorer le portfolio.",
          accept: "Accepter", refuse: "Refuser", more: "En savoir plus", label: "Choix des cookies" },
    en: { title: "Cookies & privacy", text: "This site uses no advertising cookies. Only your preferences (theme, language) are kept on your device. With your consent, audience measurement (Google Analytics) helps me see which pages are read, to improve the portfolio.",
          accept: "Accept", refuse: "Decline", more: "Learn more", label: "Cookie choice" }
  };
  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && v.v === VERSION && Date.now() - v.date < MAX_AGE ? v : null; } catch (e) { return null; } };
  const lang = () => { const l = document.documentElement.lang; return T[l] ? l : "fr"; };
  // Lien vers la politique : depuis l'accueil ou depuis une page de /pages
  const policy = () => (location.pathname.includes("/pages/") ? "" : "pages/") + "confidentialite.html";
  let box = null, lastFocus = null;

  function render() {
    if (!box) return;
    const t = T[lang()];
    box.setAttribute("aria-label", t.label);
    box.innerHTML = `<p class="cs__title"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-4-4 1 1 0 0 0-1-1z"/><circle cx="8.5" cy="11" r="1"/><circle cx="12.5" cy="15.5" r="1"/><circle cx="15.5" cy="11.5" r=".6"/></svg>${t.title}</p>
      <p class="cs__text">${t.text} <a href="${policy()}">${t.more}</a></p>
      <div class="cs__btns"><button type="button" class="cs__btn" data-cs="refuse">${t.refuse}</button><button type="button" class="cs__btn" data-cs="accept">${t.accept}</button></div>`;
  }
  function open() {
    if (box) return;
    lastFocus = document.activeElement;
    box = document.createElement("section");
    box.className = "cs"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "false");
    render();
    document.body.appendChild(box);
    requestAnimationFrame(() => box.classList.add("is-in"));
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-cs]"); if (b) choose(b.dataset.cs === "accept"); });
  }
  function choose(accepted) {
    try { localStorage.setItem(KEY, JSON.stringify({ accepted, date: Date.now(), v: VERSION })); } catch (e) {}
    document.dispatchEvent(new CustomEvent("consent:change", { detail: { accepted } }));
    const b = box; box = null;
    b.classList.remove("is-in"); b.classList.add("is-out");
    setTimeout(() => b.remove(), 260);
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  // La langue change (header de l'accueil ou barre des pages) -> le bandeau se traduit
  document.addEventListener("hd:lang", () => setTimeout(render));
  document.addEventListener("pg:lang", () => setTimeout(render));

  // Google Analytics : chargé seulement après "Accepter"
  let gaOn = !!document.querySelector('script[src*="googletagmanager.com/gtag"]');
  function gaStart() {
    if (!GA_ID || !/^https?:$/.test(location.protocol)) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    gtag("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    if (gaOn) return;
    gaOn = true;
    gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
    const sc = document.createElement("script");
    sc.async = true; sc.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(sc);
  }
  function gaStop() {
    if (window.gtag) gtag("consent", "update", { analytics_storage: "denied" });
    // Efface les cookies _ga déjà posés (sur le domaine et ses parents)
    const host = location.hostname.split(".");
    document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => /^_ga/.test(n)).forEach((n) => {
      for (let i = 0; i < host.length; i++) document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${host.slice(i).join(".")}`;
      document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    });
  }
  document.addEventListener("consent:change", (e) => (e.detail.accepted ? gaStart() : gaStop()));
  { const v = read(); if (v && v.accepted) gaStart(); }

  // Liens vers la politique de confidentialité (footer, bandeau) : elle s'ouvre en fenêtre sur la page en cours
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href$="confidentialite.html"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button || document.querySelector("[data-privacy]")) return;
    e.preventDefault();
    if (window.Privacy) { window.Privacy.open(); return; }
    const sc = document.createElement("script");
    sc.src = (location.pathname.includes("/pages/") ? "" : "pages/") + "shared/privacy.js";
    sc.onload = () => window.Privacy && window.Privacy.open();
    sc.onerror = () => { location.href = a.href; };
    document.head.appendChild(sc);
  });

  window.Consent = { open, accepted: () => { const v = read(); return !!(v && v.accepted); }, choice: () => { const v = read(); return v ? (v.accepted ? "accepted" : "refused") : null; } };
  const start = () => { if (!read()) setTimeout(open, 700); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
