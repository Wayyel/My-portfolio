// Politique de confidentialité.
// S'ouvre en fenêtre depuis le footer, ou seule sur confidentialite.html.
// A mettre à jour si le site commence à collecter d'autres données.
(function () {
  "use strict";
  const UPDATED = "2026-12-11";   // date de la dernière mise à jour du texte
  const MAIL = "dhifaouiwael@gmail.com";
  const CNIL = '<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a>';
  const M = `<a href="mailto:${MAIL}">${MAIL}</a>`;
  // Version courte : tout tient sur un écran, sans défilement
  const C = {
    fr: {
      intro: "Pas de compte, pas de publicité, et aucun cookie de mesure d’audience sans votre accord.",
      updated: "Mise à jour", manage: "Gérer les cookies",
      s: [
        ["Responsable", `<p>Wael DHIFAOUI, Lyon (France) · ${M}</p>`],
        ["Données collectées", "<p>En simple visite, <strong>aucune donnée personnelle</strong> n’est collectée. Seules exceptions : le formulaire « Envoyer une note » si vous l’utilisez, et la mesure d’audience si vous l’acceptez.</p>"],
        ["Cookies et préférences", "<p>Votre thème, votre langue et votre choix sur les cookies restent <strong>sur votre appareil</strong> (jamais transmis ; choix gardé 6 mois). Aucun cookie publicitaire.</p>"],
        ["Mesure d’audience", "<p><strong>Google Analytics</strong> m’indique quelles pages sont lues. Ses cookies (_ga, 13 mois) ne sont déposés <strong>qu’après votre accord</strong> ; sinon, Google ne reçoit que des signaux anonymes sans cookie. IP anonymisée, aucune publicité ; données gardées 14 mois.</p>"],
        ["Contact", "<p>Une note transmet votre nom, votre e-mail et votre message à ma boîte mail ; rien n’est stocké sur le site, et tout est effacé au plus tard 3 ans après notre dernier échange. Pour bloquer les robots, le formulaire utilise Cloudflare Turnstile, une vérification anti-robot sans cookie publicitaire.</p>"],
        ["Vos droits", `<p>Accès, rectification, effacement, opposition : écrivez-moi, réponse sous un mois. Réclamation possible auprès de la ${CNIL}.</p>__MANAGE__`]
      ]
    },
    en: {
      intro: "No account, no advertising, and no audience-measurement cookies without your consent.",
      updated: "Updated", manage: "Manage cookies",
      s: [
        ["Controller", `<p>Wael DHIFAOUI, Lyon (France) · ${M}</p>`],
        ["Data collected", "<p>When you simply browse, <strong>no personal data</strong> is collected. The only exceptions: the “Send a note” form if you use it, and audience measurement if you accept it.</p>"],
        ["Cookies and preferences", "<p>Your theme, language and cookie choice stay <strong>on your device</strong> (never transmitted; choice kept 6 months). No advertising cookies.</p>"],
        ["Audience measurement", "<p><strong>Google Analytics</strong> tells me which pages are read. Its cookies (_ga, 13 months) are only set <strong>after your consent</strong>; otherwise Google only receives anonymous cookieless signals. IP anonymised, no advertising; data kept 14 months.</p>"],
        ["Contact", "<p>A note sends your name, email and message to my inbox; nothing is stored on the site, and everything is deleted at the latest 3 years after our last exchange. To block robots, the form uses Cloudflare Turnstile, an anti-robot check with no advertising cookies.</p>"],
        ["Your rights", `<p>Access, rectification, erasure, objection: write to me, reply within a month. You may also complain to the ${CNIL}.</p>__MANAGE__`]
      ]
    }
  };
  // Titres de la fenêtre
  const UI = {
    fr: { title: "Politique de confidentialité", close: "Fermer", closeX: "Fermer la politique de confidentialité" },
    en: { title: "Privacy policy", close: "Close", closeX: "Close the privacy policy" }
  };
  const ICON = {
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };
  const lang = () => {
    let l = window.PG && window.PG.lang();
    if (!l) { try { l = sessionStorage.getItem("hd-lang"); } catch (e) {} }
    l = l || document.documentElement.lang;
    return C[l] ? l : "fr";
  };

  // Le contenu : en-tête (bouclier + titre + ×), toutes les sections numérotées à faire défiler, bouton "Fermer"
  function panel(page) {
    const l = lang(), c = C[l], u = UI[l];
    const date = new Intl.DateTimeFormat(l, { day: "numeric", month: "long", year: "numeric" }).format(new Date(UPDATED + "T12:00:00"));
    const manage = `<button type="button" class="pvm-manage" data-pv-manage>${c.manage}</button>`;
    const H = page ? "h1" : "h2";
    return `<div class="pvm-head">
        <span class="pvm-ico">${ICON.shield}</span>
        <${H} class="pvm-title" id="pvm-title">${u.title}</${H}>
        <button type="button" class="pvm-x" data-pv-close aria-label="${u.closeX}">${ICON.x}</button>
      </div>
      <div class="pvm-body"><div class="pvm-in">
        <p class="pvm-lead">${c.intro}</p>
        ${c.s.map((x, i) => `<section><h3>${i + 1}. ${x[0]}</h3>${x[1].replace("__MANAGE__", manage)}</section>`).join("")}
      </div></div>
      <button type="button" class="pvm-close" data-pv-close>${u.close}</button>`;
  }

  // Styles (injectés une fois : la fenêtre s'ouvre aussi depuis l'accueil)
  function css() {
    if (document.getElementById("pvm-css")) return;
    const st = document.createElement("style");
    st.id = "pvm-css";
    st.textContent = `
.pvm{position:fixed;inset:0;z-index:2100;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:16px;background:rgba(2,3,10,.62);
  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);opacity:0;transition:opacity .22s ease}
.pvm.is-in{opacity:1}
.pvm-box{--pa:#3cc8ff;--pt:#f4f4f8;--pd:rgba(244,244,248,.66);--pl:rgba(255,255,255,.09);
  display:flex;flex-direction:column;min-width:0;width:min(720px,100%);outline:none;max-height:min(86vh,860px);max-height:min(86dvh,860px);padding:30px 32px 26px;
  border-radius:30px;background:#0c0e15;color:var(--pt);box-shadow:inset 0 0 0 1px var(--pl),0 30px 80px rgba(0,0,0,.55);
  font-family:Outfit,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,system-ui,sans-serif;text-align:left;
  transform:translateY(12px) scale(.98);transition:transform .26s cubic-bezier(.2,.8,.2,1)}
.pvm.is-in .pvm-box{transform:none}
:root[data-theme="light"] .pvm-box{--pa:#0a6cff;--pt:#141a2e;--pd:rgba(20,26,46,.68);--pl:rgba(20,26,46,.1);background:#fff;box-shadow:inset 0 0 0 1px var(--pl),0 30px 70px rgba(20,26,46,.22)}
.pvm-head{flex:none;display:flex;align-items:center;gap:14px;padding-bottom:22px;border-bottom:1px solid var(--pl)}
.pvm-ico{flex:none;display:grid;place-items:center;color:var(--pa)}
.pvm-ico svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.pvm-title{flex:1;margin:0;font-size:22px;font-weight:700;line-height:1.25;letter-spacing:.09em;text-transform:uppercase}
.pvm-x{flex:none;display:grid;place-items:center;width:42px;height:42px;border:0;border-radius:50%;cursor:pointer;background:none;color:var(--pd);transition:background-color .2s ease,color .2s ease}
.pvm-x:hover{color:var(--pt);background:var(--pl)}
.pvm-x svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.pvm-body{flex:1;min-height:0;overflow:hidden;padding-top:4px}
.pvm-in{display:flow-root;padding-bottom:2px}   /* Contient les marges : la hauteur mesurée est la vraie */
.pvm-lead{margin:16px 0 0;font-size:15.5px;line-height:1.55;color:var(--pt)}
.pvm-date{display:block;margin-top:3px;font-size:12.5px;color:var(--pd)}
.pvm-body section{margin-top:18px}
.pvm-body h3{margin:0 0 5px;font-size:13.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--pa)}
.pvm-body p{margin:0;font-size:14.5px;font-weight:300;line-height:1.62;color:var(--pd)}
.pvm-body strong{font-weight:600;color:var(--pt)}
.pvm-body a{color:var(--pa);text-underline-offset:3px}
.pvm-manage{display:inline-block;margin-top:10px;padding:8px 16px;border:0;border-radius:999px;cursor:pointer;font:600 14px Outfit,system-ui,sans-serif;color:#fff;background:var(--pa)}
.pvm-close{flex:none;margin-top:14px;width:100%;padding:17px;border:0;border-radius:18px;cursor:pointer;
  font:500 15px Outfit,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--pt);
  background:color-mix(in srgb,var(--pt) 4%,transparent);box-shadow:inset 0 0 0 1px var(--pl);transition:background-color .2s ease,box-shadow .2s ease}
.pvm-close:hover{background:color-mix(in srgb,var(--pa) 12%,transparent);box-shadow:inset 0 0 0 1px var(--pa)}
.pvm-x:focus-visible,.pvm-close:focus-visible,.pvm-manage:focus-visible{outline:2px solid var(--pa);outline-offset:3px}
/* Sur la page « Politique de confidentialité » : la fenêtre est le contenu de la page */
.pvm--page{background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none}   /* Page seule : le fond du site suffit */
@media (max-width:600px){
  .pvm{padding:10px}
  .pvm-box{padding:18px 16px 14px;border-radius:22px;max-height:calc(100dvh - 20px)}
  .pvm-head{padding-bottom:12px;gap:10px}
  .pvm-ico svg{width:24px;height:24px}
  .pvm-title{font-size:16px}
  .pvm-x{width:36px;height:36px}
  .pvm-lead{margin-top:12px;font-size:14px}
  .pvm-body section{margin-top:11px}
  .pvm-body h3{font-size:12.5px;margin-bottom:3px}
  .pvm-body p{font-size:13.5px;line-height:1.5}
  .pvm-close{margin-top:10px;padding:13px;font-size:14px}
}
@media (prefers-reduced-motion:reduce){.pvm,.pvm-box{transition:none}}`;
    document.head.appendChild(st);
  }

  // Une seule page, sans défilement : si le texte dépasse (petit écran), il est réduit juste ce qu'il faut
  function fit(scope) {
    const body = scope && scope.querySelector(".pvm-body"), inn = body && body.firstElementChild; if (!inn) return;
    // Réduire change aussi la longueur des lignes : on descend pas à pas jusqu'à ce que tout tienne
    for (let z = 1; z >= 0.5; z -= 0.02) {
      inn.style.zoom = z.toFixed(2);
      if (body.scrollHeight <= body.clientHeight + 1 && inn.getBoundingClientRect().height <= body.clientHeight) break;
    }
  }
  addEventListener("resize", () => fit(modal));

  // Fenêtre par-dessus la page (lien "Politique de confidentialité" du footer, partout)
  // Page pages/confidentialite.html : la même fenêtre, seule à l'écran (ni header ni footer) ; fermer = revenir
  const PAGE = !!document.querySelector("[data-privacy]");
  let modal = null, back = null;
  function open() {
    if (modal) return;
    css();
    back = document.activeElement;
    modal = document.createElement("div");
    modal.className = "pvm" + (PAGE ? " pvm--page" : "");
    modal.innerHTML = `<div class="pvm-box" role="dialog" aria-modal="true" aria-labelledby="pvm-title" tabindex="-1">${panel(PAGE)}</div>`;
    document.body.appendChild(modal);
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(() => modal.classList.add("is-in"));
    modal.firstElementChild.focus({ preventScroll: true });
    fit(modal);
    if (document.fonts) document.fonts.ready.then(() => fit(modal));
  }
  function close() {
    if (!modal) return;
    if (PAGE) {   // page seule : on revient d'où l'on vient (sinon à l'accueil)
      const fromSite = document.referrer && new URL(document.referrer).origin === location.origin;
      if (fromSite && history.length > 1) history.back(); else location.href = "../index.html";
      return;
    }
    const m = modal; modal = null;
    m.classList.remove("is-in");
    document.documentElement.style.overflow = "";
    setTimeout(() => m.remove(), 230);
    if (back && back.focus && document.contains(back)) back.focus({ preventScroll: true });
  }
  document.addEventListener("click", (e) => {
    if (modal && (e.target === modal || e.target.closest(".pvm [data-pv-close]"))) { close(); return; }
    if (e.target.closest("[data-pv-manage]") && window.Consent) { if (!PAGE) close(); window.Consent.open(); }
  });
  document.addEventListener("keydown", (e) => {
    if (!modal) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") {   // le focus reste dans la fenêtre
      const f = [...modal.querySelectorAll("button,a[href]")], a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  const relang = () => setTimeout(() => { if (modal) { modal.firstElementChild.innerHTML = panel(PAGE); fit(modal); } });
  document.addEventListener("pg:lang", relang);
  document.addEventListener("hd:lang", relang);
  window.Privacy = { open, close };

  if (PAGE || location.hash === "#confidentialite") open();
})();
