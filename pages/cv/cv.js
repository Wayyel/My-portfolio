// CV interactif : toute la page est construite à partir de data/cv-data.js.
// Lien direct vers un projet : cv-interactif.html#p-<id>.
(function () {
  "use strict";
  const CV = window.CV, T = CV.t;
  const lang = CV.lang();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.lang = lang;

  const L = {
    fr: { home: "Accueil", pdf: "Télécharger le CV", badge: "CV interactif", nav: "Naviguer entre les sections", present: "Présent",
          s: [["Expérience", "Parcours", "Expérience professionnelle"], ["Compétences", "Savoir-faire", "Compétences techniques"], ["Formation", "Diplômes", "Formation"], ["Associatif", "Engagement", "Vie associative"], ["Certifications", "Validé", "Certifications"], ["Plus", "Au-delà du travail", "Langues & centres d’intérêt"]],
          stack: "Stack technique", all: "Tous", langs: "Langues", interests: "Centres d’intérêt", licence: "Mobilité", licenceTxt: "Permis B", made: "Réalisé avec soin", project: "Projet", impact: "Impact", toggle: "Afficher le détail", mission: "Mission", theme: ["Passer en mode jour", "Passer en mode nuit"], themeShort: ["Nuit", "Jour"], projs: "Projets réalisés", seeProj: "Voir le détail" },
    en: { home: "Home", pdf: "Download the CV", badge: "Interactive CV", nav: "Browse the sections", present: "Present",
          s: [["Experience", "Track record", "Professional experience"], ["Skills", "Know-how", "Technical skills"], ["Education", "Degrees", "Education"], ["Volunteering", "Commitment", "Student associations"], ["Certifications", "Validated", "Certifications"], ["More", "Beyond work", "Languages & interests"]],
          stack: "Tech stack", all: "All", langs: "Languages", interests: "Interests", licence: "Mobility", licenceTxt: "Driving licence B", made: "Crafted with care", project: "Project", impact: "Impact", toggle: "Show details", mission: "Assignment", theme: ["Switch to day mode", "Switch to night mode"], themeShort: ["Night", "Day"], projs: "Delivered projects", seeProj: "See details" }
  }[lang];
  const ALL = ["experience", "skills", "education", "assoc", "certs", "more"];
  // La section Certifications n'apparaît que si data/cv-data.js en contient au moins une
  const IDS = ALL.filter((id) => id !== "assoc" && (id !== "certs" || (CV.certifications && CV.certifications.length)));
  const LAB = (id) => L.s[ALL.indexOf(id)];
  const ICO = {
    experience: '<rect x="3.5" y="7" width="17" height="13" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17"/>',
    skills: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
    education: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4c1.5 1.5 3.4 2.2 5.5 2.2s4-.7 5.5-2.2v-4M21.5 9.5v5"/>',
    assoc: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9.5" r="2.3"/><path d="M3.5 19c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5M14.5 14.6c.8-.4 1.6-.6 2.5-.6 2.3 0 3.8 1.5 4.2 4"/>',
    certs: '<circle cx="12" cy="9" r="5.5"/><path d="M9.5 9l1.8 1.8L14.8 7.5M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5"/>',
    more: '<circle cx="12" cy="9" r="5"/><path d="m8.5 13-1.5 8 5-2.5 5 2.5-1.5-8"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="m3.8 7.2 8.2 6 8.2-6"/>',
    phone: '<path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6 6l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/>',
    linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5v6M8 7.6v.1M11.5 16.5v-6M11.5 13c0-1.6 1-2.6 2.4-2.6s2.1 1 2.1 2.6v3.5"/>',
    github: '<path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.6 2.6 5.6 2.9 5.6 2.9a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9.3c0 4.7 2.9 5.7 5.6 6a3 3 0 0 0-.8 2.3V21"/>',
    car: '<path d="M5 16.5V12l2-5h10l2 5v4.5M3.5 12h17M7 16.5v2M17 16.5v2"/><circle cx="7.5" cy="14.3" r=".6"/><circle cx="16.5" cy="14.3" r=".6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>', down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', chev: '<path d="m6 15 6-6 6 6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    lang: '<path d="M4 5h9M8.5 3v2c0 4-2 7.5-5 9M6 9c1.5 2.5 3.5 4 6 5M13 21l4-9 4 9M14.5 18h5"/>', heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const date = (s) => { if (!s) return L.present; if (/^\d{4}$/.test(s)) return s; const [y, m] = s.split("-").map(Number); return new Intl.DateTimeFormat(lang, { month: "short", year: "numeric" }).format(new Date(y, m - 1, 1)).replace(".", ""); };
  const P = CV.person;

  // Barre du haut
  document.querySelector("[data-cv-top]").innerHTML = `
    <a class="cvt__pill" href="../index.html">${svg("back")}<span>${esc(L.home)}</span></a>
    <div class="cvt__right">
      <div data-pg-tools data-no-theme></div>
      <button type="button" class="cvt__pill cvt__theme" data-theme-toggle><span class="cvt__ico cvt__ico--moon">${svg("moon")}</span><span class="cvt__ico cvt__ico--sun">${svg("sun")}</span><span class="cvt__theme-l"></span></button>
      <a class="cvt__pill" href="${esc(T(P.pdf, lang === "fr" ? "fr" : "en"))}" download target="_blank" rel="noopener">${svg("down")}<span class="cvt__pdf-l">${esc(L.pdf)}</span><span class="cvt__pdf-s" aria-hidden="true">PDF</span></a>
    </div>`;

  // Carte d'en-tête
  const chips = P.contacts.map((c) => { const lab = esc(T(c.label, lang));
    return c.href ? `<a class="cv-chip" href="${esc(c.href)}"${c.href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>${svg(c.icon)}<span>${lab}</span></a>` : `<span class="cv-chip">${svg(c.icon)}<span>${lab}</span></span>`; }).join("");
  const sections = IDS.map((id) => `<a class="cv-nav__card" href="#${id}" data-nav="${id}"><span class="cv-nav__ico">${svg(id)}</span><b>${esc(LAB(id)[0])}</b></a>`).join("");
  const head = (id) => `<header class="cv-sec__head"><p class="cv-eyebrow"><span class="cv-eyebrow__ico">${svg(id)}</span>${esc(LAB(id)[1])}</p><h2>${esc(LAB(id)[2])}</h2></header>`;

  // Expérience (frise)
  const exp = CV.experiences.map((e, i) => `
    <article class="cv-job is-open" id="exp-${e.id}">
      <span class="cv-job__dot" aria-hidden="true"></span>
      <div class="cv-job__card">
        <button type="button" class="cv-job__head" aria-expanded="true" aria-controls="exp-${e.id}-body">
          <span class="cv-job__date">${e.start === e.end ? esc(date(e.start)) : `${esc(date(e.start))} — ${esc(date(e.end))}`}</span>
          <span class="cv-job__role">${esc(T(e.role, lang))}${e.contract ? ` <em>· ${esc(T(e.contract, lang))}</em>` : ""}</span>
          <span class="cv-job__org">${esc(e.company)}${e.mission ? ` · <span>${esc(T(e.mission, lang))}</span>` : ""}</span>
          <span class="cv-job__toggle" aria-hidden="true">${svg("chev")}</span>
          <span class="cv-sr">${esc(L.toggle)}</span>
        </button>
        <div class="cv-job__body" id="exp-${e.id}-body"><div class="cv-job__inner">
          ${e.goal ? `<p class="cv-job__goal"><span>${esc(lang === "en" ? "Mission" : "Mission")}</span>${esc(T(e.goal, lang))}</p>` : ""}
          ${e.tasks ? `<ul class="cv-job__tasks">${T(e.tasks, lang).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          ${e.projects.length ? `<p class="cv-job__label"><span>${esc(L.projs)}</span><b>${e.projects.length}</b></p><div class="cv-job__projects${e.projects.length === 1 ? " is-single" : ""}">${e.projects.map((p, k) => { const b = T(p.bullets, lang);
            return `<article class="cv-jp" id="p-${p.id}">
              <header class="cv-jp__head"><span class="cv-jp__n" aria-hidden="true">${String(k + 1).padStart(2, "0")}</span><h4>${esc(T(p.title, lang))}</h4></header>
              ${p.impact || p.users ? `<p class="cv-jp__kpis">${p.impact ? `<span class="cv-kpi cv-kpi--impact"><b>${esc(L.impact)}</b>${esc(T(p.impact, lang))}</span>` : ""}${p.users ? `<span class="cv-kpi cv-kpi--users"><b>${esc(lang === "en" ? "Users" : "Utilisateurs")}</b>${esc(T(p.users, lang).replace(/ ?(utilisateurs|users)$/, ""))}</span>` : ""}</p>` : ""}
              <ul>${b.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            </article>`; }).join("")}</div>` : ""}
          ${e.stack.length ? `<p class="cv-job__stack"><span>${esc(L.stack)}</span>${e.stack.map((s) => `<i>${esc(s)}</i>`).join("")}</p>` : ""}
        </div></div>
      </div>
    </article>`).join("");

  // Compétences
  const skills = CV.skills.map((s) => `<div class="cv-card cv-row cv-skill"><h3>${esc(T(s.cat, lang))}</h3><div class="cv-tags">${(Array.isArray(s.items) ? s.items : T(s.items, lang)).map((it) => `<span>${esc(it)}</span>`).join("")}</div></div>`).join("");

  // Formation
  const edu = CV.education.map((e) => `
    <article class="cv-job is-open cv-job--edu">
      <span class="cv-job__dot" aria-hidden="true"></span>
      <div class="cv-job__card"><div class="cv-job__head cv-job__head--static">
        <span class="cv-edu__main"><span class="cv-job__role">${esc(T(e.degree, lang))}</span><span class="cv-job__org">${esc(e.school)}</span></span>
        <span class="cv-job__date cv-edu__date">${esc(e.years)}</span>
      </div></div>
    </article>`).join("");

  // Vie associative
  const assoc = (CV.associations || []).map((a) => `<div class="cv-card cv-row cv-edu"><div><h3>${esc(T(a.org, lang))}</h3><p><b>${esc(T(a.role, lang))}</b> · ${esc(T(a.text, lang))}</p></div><span class="cv-edu__years">${esc(a.years)}</span></div>`).join("");

  // Certifications
  const certs = (CV.certifications || []).map((c) => `<div class="cv-card cv-row cv-edu"><div><h3>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(T(c.name, lang))}</a>` : esc(T(c.name, lang))}</h3><p>${esc(T(c.issuer, lang))}</p></div><span class="cv-edu__years">${esc(c.year)}</span></div>`).join("");

  // Plus
  const more = `<div class="cv-card"><h3 class="cv-mini">${svg("lang")}${esc(L.langs)}</h3><ul class="cv-langs">${CV.languages.map((x) => `<li><span>${esc(T(x.name, lang))}</span><i>${esc(T(x.level, lang))}</i></li>`).join("")}</ul></div>
    <div class="cv-card"><h3 class="cv-mini">${svg("heart")}${esc(L.interests)}</h3><div class="cv-tags cv-tags--grid">${T(CV.interests, lang).map((x) => `<span>${esc(x)}</span>`).join("")}</div></div>
    <div class="cv-card"><h3 class="cv-mini">${svg("car")}${esc(L.licence)}</h3><div class="cv-tags cv-tags--c"><span>${esc(L.licenceTxt)}</span><span>Lyon</span><span>Île-de-France</span></div></div>`;

  document.querySelector("[data-cv]").innerHTML = `
    <section class="cv-hero">
      <p class="cv-badge"><span class="cv-badge__dot"></span>${esc(lang === "en" ? "Available" : "Disponible")}</p>
      <h1 class="cv-name">${esc(P.first)} <span>${esc(P.last)}</span></h1>
      <p class="cv-title">${esc(T(P.title, lang))} — ${esc(T(P.tagline, lang))}</p>
      <p class="cv-profile">${esc(T(P.profile, lang))}</p>
      <div class="cv-chips">${chips}</div>
    </section>
    <nav class="cv-nav" aria-label="${esc(L.nav)}"><p class="cv-nav__label">${esc(L.nav)}</p><div class="cv-nav__cards">${sections}</div></nav>
    <section class="cv-sec" id="experience">${head("experience")}<div class="cv-timeline">${exp}</div></section>
    <section class="cv-sec" id="skills">${head("skills")}<div class="cv-rows">${skills}</div></section>
    <section class="cv-sec" id="education">${head("education")}<div class="cv-timeline">${edu}</div></section>
    ${certs ? `<section class="cv-sec" id="certs">${head("certs")}<div class="cv-rows">${certs}</div></section>` : ""}
    <section class="cv-sec" id="more">${head("more")}<div class="cv-grid cv-grid--3">${more}</div></section>
    <footer class="pg-foot cv-pgfoot" data-pg-foot></footer>`;
  document.querySelector("[data-cv-rail]").innerHTML = IDS.map((id) => `<a href="#${id}" data-nav="${id}" aria-label="${esc(LAB(id)[0])}">${svg(id)}</a>`).join("") + `<span class="cv-rail__bar" aria-hidden="true"><i></i></span>`;
  document.title = `${L.badge} — ${P.first} ${P.last}`;

  // Expériences dépliables
  document.querySelectorAll("button.cv-job__head").forEach((b) => b.addEventListener("click", () => {
    const job = b.closest(".cv-job"), open = !job.classList.contains("is-open");
    job.classList.toggle("is-open", open); b.setAttribute("aria-expanded", String(open));
  }));

  // Section active + progression
  const links = [...document.querySelectorAll("[data-nav]")];
  const bar = document.querySelector(".cv-rail__bar i");
  const secs = IDS.map((id) => document.getElementById(id));
  const navEl = document.querySelector(".cv-nav");
  const navBottom = () => (parseFloat(getComputedStyle(navEl).top) || 0) + navEl.offsetHeight;   // bas du menu une fois collé en haut
  let lockTo = null, lockTimer = 0;   // pendant un défilement lancé par un clic : la cible reste active
  function current() {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (scrollY >= max - 4) return IDS[IDS.length - 1];   // tout en bas : dernière section
    const line = navBottom() + (innerHeight - navBottom()) * 0.45; // ligne de lecture, sous le menu collant
    let cur = IDS[0];
    secs.forEach((s) => { if (s.getBoundingClientRect().top <= line) cur = s.id; });
    return cur;
  }
  function onScroll() {
    const cur = lockTo || current();
    links.forEach((a) => { const on = a.dataset.nav === cur; a.classList.toggle("is-on", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    if (lockTo) { clearTimeout(lockTimer); lockTimer = setTimeout(() => { lockTo = null; onScroll(); }, 160); }
    if (cur !== onScroll.cur) {   // mobile : la carte active reste visible dans le bandeau
      onScroll.cur = cur;
      const strip = document.querySelector(".cv-nav__cards"), card = strip && strip.querySelector(`[data-nav="${cur}"]`);
      if (card && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: card.offsetLeft - (strip.clientWidth - card.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
    }
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty("--p", h > 0 ? (scrollY / h).toFixed(4) : 0);
    document.body.classList.toggle("is-scrolled", scrollY > 8);
    document.documentElement.style.setProperty("--band", Math.round(navBottom()) + "px");
  }
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); onScroll();

  // Clic sur une carte ou une icône du rail : la section arrive juste sous le menu collant
  links.forEach((a) => a.addEventListener("click", (e) => {
    const sec = document.getElementById(a.dataset.nav); if (!sec) return;
    e.preventDefault();
    document.body.classList.add("is-scrolled");   // le menu prend sa forme compacte avant de mesurer
    const head = sec.querySelector(".cv-sec__head") || sec;
    const top = scrollY + head.getBoundingClientRect().top - navBottom() - 24;
    const max = document.documentElement.scrollHeight - innerHeight;
    lockTo = a.dataset.nav; onScroll();
    scrollTo({ top: Math.min(Math.max(0, top), max), behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", "#" + a.dataset.nav);
  }));

  // Lien direct vers un projet (#p-...) : il est mis en évidence
  function focusHash(e) {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (!el) return;
    el.scrollIntoView({ behavior: reduce || !e ? "auto" : "smooth", block: "center" });
    el.classList.remove("is-flash"); void el.offsetWidth; el.classList.add("is-flash");
  }
  addEventListener("hashchange", focusHash);
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-proj]"); if (!a) return;
    e.preventDefault();
    history.replaceState(null, "", "#p-" + a.dataset.proj); focusHash(e);
  });
  if (location.hash.startsWith("#p-")) (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(focusHash, 60));

  // Bouton jour / nuit (même réglage que la lampe de l'accueil)
  const root = document.documentElement, tbtn = document.querySelector("[data-theme-toggle]");
  function labelTheme() {
    const light = root.dataset.theme === "light";
    tbtn.setAttribute("aria-label", L.theme[light ? 1 : 0]); tbtn.title = L.theme[light ? 1 : 0];
    tbtn.setAttribute("aria-pressed", String(light));
    tbtn.querySelector(".cvt__theme-l").textContent = L.themeShort[light ? 1 : 0];
  }
  function setTheme(t) { root.dataset.theme = t; try { localStorage.setItem("portfolio-theme", t); } catch (e) {} labelTheme(); }
  tbtn.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    if (!document.startViewTransition || reduce) { setTheme(next); return; }
    const r = tbtn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("cv-vt");
    const vt = document.startViewTransition(() => setTheme(next));
    vt.ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] },
      { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
    vt.finished.finally(() => root.classList.remove("cv-vt"));
  });
  addEventListener("storage", (e) => { if (e.key === "portfolio-theme" && e.newValue) { root.dataset.theme = e.newValue === "light" ? "light" : "dark"; labelTheme(); } });
  labelTheme();

  // Apparition douce des cartes au défilement
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((list) => list.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".cv-card,.cv-job,.cv-sec__head").forEach((el) => { el.classList.add("cv-reveal"); io.observe(el); });
  }
})();
