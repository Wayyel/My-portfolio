// Barre du haut (langue + thème) et footer, partagés par toutes les pages.
// La langue choisie est gardée pendant la visite, puis on repart en français.
(function () {
  "use strict";
  const root = document.documentElement;
  const me = document.currentScript;
  const PAGE = (me && me.dataset.page) || "";
  const RELOAD = !!(me && me.hasAttribute("data-reload"));   // la page se reconstruit en rechargeant
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LANGS = [["fr", "Français"], ["en", "English"]];   // site en français et en anglais uniquement
  const T = {
    fr: { home: "Accueil", lang: "Langue", theme: ["Passer en mode jour", "Passer en mode nuit"], themeShort: ["Nuit", "Jour"], made: "Réalisé avec soin", privacy: "Politique de confidentialité", cookies: "Gérer les cookies", social: "Réseaux sociaux", email: "E-mail", open: "ouvre un nouvel onglet",
          pages: { "competences": "Compétences", "storybook": "Mon histoire", "bande-dessinee": "Bande dessinée", "envoyer-note": "Envoyer une note", "bonus": "Bonus", "connexion": "Connexion", "confidentialite": "Politique de confidentialité", "cv-interactif": "CV interactif", "suites-logiques": "Le génie des suites", "devinettes": "Devinettes à tiroirs", "maths-piegees": "Maths piégées", "reflexes": "Réflexes de ninja", "sql-express": "SQL express", "graphiques-pieges": "Graphiques pièges", "vrai-ou-faux": "Vrai ou faux : édition data", "memoire-outils": "Mémoire des outils", "dessine-la-tendance": "Dessine la tendance", "oeil-de-lynx": "Œil de lynx", "echo-des-couleurs": "Écho des couleurs" } },
    en: { home: "Home", lang: "Language", theme: ["Switch to day mode", "Switch to night mode"], themeShort: ["Night", "Day"], made: "Crafted with care", privacy: "Privacy policy", cookies: "Manage cookies", social: "Social networks", email: "Email", open: "opens in a new tab",
          pages: { "competences": "Skills", "storybook": "Storybook", "bande-dessinee": "Comics", "envoyer-note": "Send a note", "bonus": "Bonus", "connexion": "Sign in", "confidentialite": "Privacy policy", "cv-interactif": "Interactive CV", "suites-logiques": "Sequence genius", "devinettes": "Tricky riddles", "maths-piegees": "Trick maths", "reflexes": "Ninja reflexes", "sql-express": "SQL express", "graphiques-pieges": "Tricky charts", "vrai-ou-faux": "True or false: data edition", "memoire-outils": "Tool memory", "dessine-la-tendance": "Draw the trend", "oeil-de-lynx": "Lynx eye", "echo-des-couleurs": "Colour echo" } }
  };
  const svg = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const I = {
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    chev: '<path d="m7 10 5 5 5-5"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'
  };

  // Langue
  const readLang = () => { try { const l = sessionStorage.getItem("hd-lang"); return l === "en" ? "en" : "fr"; } catch (e) { return "fr"; } };
  let lang = readLang();
  function setLang(l) {
    if ((l !== "fr" && l !== "en") || l === lang) return;
    lang = l;
    try { sessionStorage.setItem("hd-lang", l); localStorage.setItem("hd-lang", l); } catch (e) {}
    if (RELOAD) { location.reload(); return; }
    apply();
    document.dispatchEvent(new CustomEvent("pg:lang", { detail: { lang: l } }));
  }

  // Thème
  const isLight = () => root.dataset.theme === "light";
  function setTheme(t) { root.dataset.theme = t; try { localStorage.setItem("portfolio-theme", t); } catch (e) {} apply(); document.dispatchEvent(new CustomEvent("theme:change", { detail: { theme: t } })); }
  function toggleTheme(from) {
    const next = isLight() ? "dark" : "light";
    if (!document.startViewTransition || reduce || matchMedia("(hover: none), (pointer: coarse)").matches) { setTheme(next); return; }   // tactile : changement direct (la transition en cercle saccade sur téléphone)
    const r = from.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("pg-vt");
    const vt = document.startViewTransition(() => setTheme(next));
    vt.ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] },
      { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
    vt.finished.finally(() => root.classList.remove("pg-vt"));
  }

  // Barre d'outils : menu des langues + bouton jour / nuit
  function mountTools(box) {
    const withTheme = !box.hasAttribute("data-no-theme");
    box.classList.add("pg-tools");
    box.innerHTML = `<div class="pg-lang">
        <button type="button" class="pg-pill pg-lang__btn" aria-haspopup="listbox" aria-expanded="false">${svg(I.globe)}<b></b>${svg(I.chev)}</button>
        <ul class="pg-lang__menu" role="listbox" tabindex="-1">${LANGS.map(([c, n]) => `<li role="option" data-lang="${c}" id="pg-opt-${c}"><span>${n}</span><i>${c.toUpperCase()}</i>${svg(I.check)}</li>`).join("")}</ul>
      </div>${withTheme ? `<button type="button" class="pg-pill pg-theme" data-pg-theme><span class="pg-ico pg-ico--moon">${svg(I.moon)}</span><span class="pg-ico pg-ico--sun">${svg(I.sun)}</span><span class="pg-theme__l"></span></button>` : ""}`;
    const wrap = box.querySelector(".pg-lang"), btn = wrap.querySelector(".pg-lang__btn"), menu = wrap.querySelector(".pg-lang__menu");
    const opts = [...menu.children];
    let act = 0;
    const focusOpt = (i) => { act = (i + opts.length) % opts.length; opts.forEach((o, k) => o.classList.toggle("is-active", k === act)); menu.setAttribute("aria-activedescendant", opts[act].id); };
    const open = () => { wrap.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); focusOpt(Math.max(0, LANGS.findIndex(([c]) => c === lang))); menu.focus(); };
    const close = (back) => { wrap.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); if (back) btn.focus(); };
    btn.addEventListener("click", () => (wrap.classList.contains("is-open") ? close() : open()));
    menu.addEventListener("click", (e) => { const o = e.target.closest("[data-lang]"); if (o) { close(true); setLang(o.dataset.lang); } });
    menu.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); focusOpt(act + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); focusOpt(act - 1); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); close(true); setLang(opts[act].dataset.lang); }
      else if (e.key === "Escape" || e.key === "Tab") close(e.key === "Escape");
    });
    document.addEventListener("pointerdown", (e) => { if (!wrap.contains(e.target)) close(); });
    const tb = box.querySelector("[data-pg-theme]");
    if (tb) tb.addEventListener("click", () => toggleTheme(tb));
  }

  // Footer
  // footer : exactement celui de la page d'accueil (components/footer/ft-footer.css), traduit ici
  const FOOT = `<p class="ft-meta">
<span class="ft-made"><span class="ft-made__label">Réalisé avec soin</span> · © <span class="ft-name">Wael DHIFAOUI</span></span>
<span class="ft-dash" aria-hidden="true"></span>
<a class="ft-link" href="confidentialite.html">Politique de confidentialité</a>
</p>
<ul class="ft-social" aria-label="Réseaux sociaux">
<li><a class="ft-ico ft-ico--linkedin" data-net="linkedin" data-name="LinkedIn" href="https://www.linkedin.com/in/dhifaouiwael/" target="_blank" rel="noopener noreferrer">
<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="#0A66C2"/>
<circle cx="7.3" cy="7.2" r="1.85" fill="#fff"/><rect x="5.7" y="9.6" width="3.2" height="9" rx=".5" fill="#fff"/>
<path d="M10.9 9.6h3v1.35c.48-.86 1.6-1.6 3.1-1.6 2.6 0 3.4 1.65 3.4 4.25v5h-3.15v-4.5c0-1.15-.3-2.05-1.5-2.05-1.25 0-1.75.95-1.75 2.15v4.4H10.9z" fill="#fff"/></svg></a></li>
<li><a class="ft-ico ft-ico--github" data-net="github" data-name="GitHub" href="https://github.com/Wayyel" target="_blank" rel="noopener noreferrer">
<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M12 .9C5.9.9 1 5.8 1 11.9c0 4.9 3.2 9 7.5 10.4.55.1.75-.24.75-.53v-1.9c-3.06.67-3.7-1.47-3.7-1.47-.5-1.28-1.22-1.62-1.22-1.62-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.91.1-.71.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.43 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.9 0 0 .92-.3 3.02 1.12a10.4 10.4 0 0 1 5.5 0c2.1-1.42 3.02-1.12 3.02-1.12.6 1.5.22 2.62.11 2.9.7.77 1.13 1.75 1.13 2.95 0 4.22-2.57 5.15-5.02 5.42.4.34.75 1 .75 2.03v3c0 .3.2.64.76.53C19.8 20.9 23 16.8 23 11.9 23 5.8 18.1.9 12 .9z"/></svg></a></li>
<li><a class="ft-ico ft-ico--instagram" data-net="instagram" data-name="Instagram" href="https://www.instagram.com/_wayyel_/" target="_blank" rel="noopener noreferrer">
<svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="ftIg" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#fdf497"/><stop offset=".05" stop-color="#fdf497"/><stop offset=".45" stop-color="#fd5949"/><stop offset=".6" stop-color="#d6249f"/><stop offset=".9" stop-color="#285AEB"/></radialGradient></defs>
<rect x="1.5" y="1.5" width="21" height="21" rx="5.5" fill="url(#ftIg)"/>
<rect x="5.6" y="5.6" width="12.8" height="12.8" rx="3.8" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="15.9" cy="8.1" r="1" fill="#fff"/></svg></a></li>
<li><a class="ft-ico ft-ico--facebook" data-net="facebook" data-name="Facebook" href="https://www.facebook.com/wayyel" target="_blank" rel="noopener noreferrer">
<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="#1877F2"/><path d="M15.6 22.5v-7.6h2.5l.4-3h-2.9V10c0-.86.25-1.45 1.48-1.45h1.55V5.88c-.27-.04-1.2-.12-2.27-.12-2.25 0-3.78 1.37-3.78 3.89v2.25H10v3h2.58v7.6z" fill="#fff"/></svg></a></li>
<li><a class="ft-ico ft-ico--whatsapp" data-net="whatsapp" data-name="WhatsApp" href="https://wa.me/33783479103" target="_blank" rel="noopener noreferrer">
<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="#25D366"/>
<path d="M12 5.2a6.8 6.8 0 0 0-5.85 10.27L5.3 18.7l3.3-.85A6.8 6.8 0 1 0 12 5.2z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M9.6 8.9c.2-.4.4-.4.6-.4h.45c.15 0 .35.05.5.4l.6 1.45c.05.15.05.3-.05.45l-.45.55c-.1.12-.1.27 0 .42.5.85 1.2 1.5 2.05 1.95.15.08.3.06.42-.06l.55-.62c.12-.14.3-.18.45-.1l1.4.66c.17.08.27.25.25.43-.05.6-.4 1.15-1 1.35-.6.2-1.4.2-2.6-.4a7.3 7.3 0 0 1-3.1-3c-.6-1.1-.55-1.95-.07-2.68z" fill="#fff"/></svg></a></li>
<li><a class="ft-ico ft-ico--email" data-net="email" data-name="E-mail" href="mailto:dhifaouiwael@gmail.com">
<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.4" y="5.8" width="17.2" height="12.4" rx="1.8" fill="none" stroke="#FFD21F" stroke-width="1.9"/><path d="M4.2 7l7.8 6 7.8-6" fill="none" stroke="#FFD21F" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.4 17.2l5.4-4.6M19.6 17.2l-5.4-4.6" fill="none" stroke="#FFD21F" stroke-width="1.6" stroke-linecap="round"/></svg></a></li>
</ul>`;
  function mountFoot(f) {
    f.classList.remove("pg-foot");
    f.classList.add("ft-footer", "pg-ftfoot");
    f.innerHTML = FOOT;
    scaleFoot(f);
    addEventListener("resize", () => scaleFoot(f));
  }
  // Même taille à l'écran que sur l'accueil : l'accueil est réduit pour tenir dans la fenêtre (page/page.js),
  // son footer aussi -> on applique ici exactement la même réduction
  function scaleFoot(f) {
    const phone = innerWidth <= 760, m = phone ? 0 : 16, vh = window.visualViewport ? visualViewport.height : innerHeight;
    const wide = innerWidth >= 1100;
    let W = phone ? innerWidth : wide ? 1140 : 960, H = phone ? innerWidth * 2.016 : wide ? 944 : 947;   // taille habituelle du cadre de l'accueil
    try { const d = JSON.parse(sessionStorage.getItem("hd-frame") || "null"); if (d && d.vw === innerWidth) { W = d.W; H = d.H; } } catch (e) {}
    const s = Math.min(1, (vh - m * 2) / H, (innerWidth - m * 2) / W);
    f.style.zoom = s < 0.999 ? s.toFixed(4) : "";
    // Grand écran : le cadre de la page a exactement la taille de celui de l'accueil (même rectangle partout)
    const pg = document.querySelector(".pg");
    if (pg) {
      pg.style.width = wide ? Math.round(W * s) + "px" : "";
      pg.style.paddingInline = wide ? Math.round(24 * s) + "px" : "";   // mêmes marges que le cadre de l'accueil -> footer de même largeur
      const fitPage = wide && pg.classList.contains("pg--fit");
      pg.style.height = fitPage ? Math.round(H * s) + "px" : "";
      pg.style.alignSelf = fitPage ? "center" : "";
      document.body.style.minHeight = fitPage ? "100dvh" : "";
    }
  }

  // Textes
  function apply() {
    const t = T[lang], light = isLight();
    root.lang = lang;
    document.querySelectorAll("[data-pg-home]").forEach((el) => { el.textContent = t.home; });
    document.querySelectorAll("[data-pg-back]").forEach((el) => { el.textContent = t.pages["bonus"]; });
    document.querySelectorAll("[data-pg-title]").forEach((el) => { el.textContent = t.pages[PAGE] || el.textContent; });
    if (PAGE && t.pages[PAGE] && !RELOAD) document.title = t.pages[PAGE] + " — Wael DHIFAOUI";
    document.querySelectorAll(".pg-lang").forEach((w) => {
      w.querySelector(".pg-lang__btn b").textContent = lang.toUpperCase();
      w.querySelector(".pg-lang__btn").setAttribute("aria-label", t.lang + " : " + LANGS.find(([c]) => c === lang)[1]);
      w.querySelector(".pg-lang__menu").setAttribute("aria-label", t.lang);
      w.querySelectorAll("[data-lang]").forEach((o) => { const on = o.dataset.lang === lang; o.classList.toggle("is-on", on); o.setAttribute("aria-selected", String(on)); });
    });
    document.querySelectorAll("[data-pg-theme]").forEach((b) => {
      b.setAttribute("aria-label", t.theme[light ? 1 : 0]); b.title = t.theme[light ? 1 : 0]; b.setAttribute("aria-pressed", String(light));
      b.querySelector(".pg-theme__l").textContent = t.themeShort[light ? 1 : 0];
    });
    document.querySelectorAll("[data-pg-foot]").forEach((f) => {
      f.querySelector(".ft-made__label").textContent = t.made;
      f.querySelector(".ft-link").textContent = t.privacy;
      f.querySelector(".ft-social").setAttribute("aria-label", t.social);
      f.querySelectorAll(".ft-ico").forEach((a) => { const n = a.dataset.net === "email" ? t.email : a.dataset.name; a.dataset.label = n; a.setAttribute("aria-label", n + (a.target === "_blank" ? " (" + t.open + ")" : "")); });
    });
  }

  document.querySelectorAll("[data-pg-tools]").forEach(mountTools);
  document.querySelectorAll("[data-pg-foot]").forEach(mountFoot);
  apply();
  addEventListener("storage", (e) => { if (e.key === "portfolio-theme" && e.newValue) { root.dataset.theme = e.newValue === "light" ? "light" : "dark"; apply(); } });
  window.PG = { lang: () => lang, setLang, setTheme, t: () => T[lang] };

  // Clavier du téléphone : quand on écrit (note, chat, recherche), la page garde sa taille d'avant le clavier
  // et peut défiler, au lieu de tout comprimer ; le champ reste visible au-dessus du clavier
  const touch = matchMedia("(hover: none), (pointer: coarse)").matches;
  const isField = (el) => el && el.matches && el.matches('input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),textarea,[contenteditable="true"]');
  if (touch) {
    let h0 = innerHeight, closing = 0;
    addEventListener("orientationchange", () => setTimeout(() => { if (!root.classList.contains("kb-open")) h0 = innerHeight; }, 400));
    document.addEventListener("focusin", (e) => {
      if (!isField(e.target)) return;
      clearTimeout(closing);
      if (!root.classList.contains("kb-open")) { root.style.setProperty("--kb-h", h0 + "px"); root.classList.add("kb-open"); }
      const f = e.target;
      setTimeout(() => f.scrollIntoView({ block: "center", behavior: "smooth" }), 320);   // après l'ouverture du clavier
    });
    document.addEventListener("focusout", (e) => {
      if (!isField(e.target)) return;
      closing = setTimeout(() => { if (!isField(document.activeElement)) { root.classList.remove("kb-open"); scrollTo(0, 0); } }, 250);
    });
    if (window.visualViewport) visualViewport.addEventListener("resize", () => {
      const a = document.activeElement;
      if (root.classList.contains("kb-open") && isField(a)) a.scrollIntoView({ block: "nearest" });
    });
  }

  // Hors ligne + installation sur l'écran d'accueil (sw.js, à la racine du site en ligne)
  if ("serviceWorker" in navigator && location.protocol === "https:") addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
})();
