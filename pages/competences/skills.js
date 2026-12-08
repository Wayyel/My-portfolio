// Tableau périodique des compétences.
// Clic sur une case = fiche avec les projets où je l'ai utilisée (tirés de cv-data.js).
// Les cases se redimensionnent pour que tout tienne à l'écran.
(function () {
  "use strict";
  const CV = window.CV, root = document.querySelector("[data-skills]");
  if (!CV || !root) return;
  const lang = () => (window.PG && window.PG.lang()) || "fr";
  const T = (v, l) => (v && typeof v === "object" && !Array.isArray(v) ? (v[l] || v.en || v.fr) : v);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = (fr, en) => ({ fr, en });

  const UI = {
    fr: { search: "Rechercher une compétence…", noMatch: "Aucune compétence trouvée", kSkills: "compétences", kMastered: "maîtrisées", kFams: "familles", kProjects: "projets", usage: "Utilisation dans mes projets", same: "Même famille", all: "Tous", seen: (n) => `Utilisé dans ${n} projet${n > 1 ? "s" : ""} de mon CV`, none: "D’après mon CV", site: "Utilisé pour construire ce portfolio", reactions: "Réactions", projects: "Où je l’ai utilisé", more: (n) => `+ ${n} autre${n > 1 ? "s" : ""}`, mastered: "maîtrisé", legendMass: "projets", close: "Fermer", table: "Tableau périodique de mes compétences" },
    en: { search: "Search a skill…", noMatch: "No skill found", kSkills: "skills", kMastered: "mastered", kFams: "families", kProjects: "projects", usage: "Use in my projects", same: "Same family", all: "All", seen: (n) => `Used in ${n} project${n > 1 ? "s" : ""} of my CV`, none: "From my CV", site: "Used to build this portfolio", reactions: "Reactions", projects: "Where I used it", more: (n) => `+ ${n} more`, mastered: "mastered", legendMass: "projects", close: "Close", table: "Periodic table of my skills" }
  };
  const FAM = {
    bi:   L("BI & visualisation", "BI & visualization"),
    pp:   L("Automatisation", "Automation"),
    code: L("Langages", "Languages"),
    data: L("Data & cloud", "Data & cloud"),
    web:  L("Web", "Web"),
    ind:  L("Systèmes industriels", "Industrial systems"),
    meth: L("Méthodes & outils", "Methods & tools"),
  };
  // sym, name (texte ou fr / en), key = nom dans cv-data.js si name est traduit, fam, m = maîtrisé, site = utilisé pour ce site, d = description
  const EL = [
    { sym: "Bi", name: "Power BI", fam: "bi", m: 1, d: L("Modèles de données, mesures et tableaux de bord interactifs pour piloter l’activité.", "Data models, measures and interactive dashboards to steer the business.") },
    { sym: "Dx", name: "DAX", fam: "bi", m: 1, d: L("Le langage des mesures Power BI : calculs, indicateurs, comparaisons dans le temps.", "The language of Power BI measures: calculations, KPIs, time comparisons.") },
    { sym: "Pq", name: "Power Query", fam: "bi", d: L("Préparer et transformer les données avant de les analyser.", "Preparing and transforming data before analysis.") },
    { sym: "Tb", name: "Tableau", fam: "bi", d: L("Tableaux de bord et analyses visuelles interactives.", "Interactive dashboards and visual analytics.") },
    { sym: "Xl", name: "Excel", fam: "bi", m: 1, d: L("Analyses rapides, tableaux croisés et préparation des données.", "Quick analyses, pivot tables and data preparation.") },
    { sym: "Pa", name: "Power Apps", fam: "pp", m: 1, d: L("Applications métier sur mesure : saisie, suivi et validation, sur ordinateur ou tablette.", "Custom business apps: entry, tracking and approval, on desktop or tablet.") },
    { sym: "Au", name: "Power Automate", fam: "pp", m: 1, d: L("Flux automatiques : notifications, validations, collecte et diffusion des données. Mon or à moi.", "Automated flows: notifications, approvals, data collection and sharing. My own gold.") },
    { sym: "Sp", name: "SharePoint", fam: "pp", d: L("Listes et espaces partagés qui servent de base aux applications.", "Lists and shared spaces used as the backbone of apps.") },
    { sym: "Fo", name: "Forms", fam: "pp", d: L("Formulaires simples pour collecter des données terrain.", "Simple forms to collect field data.") },
    { sym: "Vb", name: "VBA", fam: "pp", m: 1, d: L("Macros pour automatiser Excel et les tâches répétitives.", "Macros to automate Excel and repetitive tasks.") },
    { sym: "Sq", name: "SQL", fam: "code", m: 1, d: L("Requêtes, jointures et optimisation pour extraire des données fiables.", "Queries, joins and optimization to extract reliable data.") },
    { sym: "Py", name: "Python", fam: "code", m: 1, d: L("Nettoyage, transformation et automatisation des traitements de données.", "Cleaning, transforming and automating data processing.") },
    { sym: "R", name: "R", fam: "code", m: 1, d: L("Analyses statistiques et visualisations.", "Statistical analyses and visualizations.") },
    { sym: "Ml", name: "Machine Learning", fam: "code", d: L("Modèles prédictifs, par exemple pour anticiper les réclamations clients à partir de l’historique de production.", "Predictive models, e.g. forecasting customer complaints from production history.") },
    { sym: "Sf", name: "Snowflake", fam: "data", m: 1, d: L("Entrepôt de données cloud : migration, requêtes et performance.", "Cloud data warehouse: migration, queries and performance.") },
    { sym: "Db", name: "Databricks", fam: "data", d: L("Traitement de données à grande échelle dans le cloud.", "Large-scale data processing in the cloud.") },
    { sym: "Di", name: "Dataiku", fam: "data", d: L("Préparation et analyse de données en équipe.", "Collaborative data preparation and analysis.") },
    { sym: "Kn", name: "KNIME", fam: "data", d: L("Flux de traitement de données visuels, sans code.", "Visual, no-code data workflows.") },
    { sym: "Tl", name: "Talend", fam: "data", d: L("Intégration de données (ETL) entre systèmes.", "Data integration (ETL) between systems.") },
    { sym: "Af", name: "Airflow", fam: "data", d: L("Orchestration et planification des flux de données.", "Orchestrating and scheduling data pipelines.") },
    { sym: "Do", name: "Docker", fam: "data", m: 1, d: L("Conteneurs pour des environnements reproductibles et faciles à déployer.", "Containers for reproducible, easy-to-deploy environments.") },
    { sym: "Ht", name: "HTML", fam: "web", m: 1, site: 1, d: L("La structure des pages web, comme celles de ce portfolio.", "The structure of web pages, like this portfolio’s.") },
    { sym: "Cs", name: "CSS", fam: "web", m: 1, site: 1, d: L("La mise en forme, les animations et le mode jour / nuit de ce site.", "The styling, animations and day / night mode of this site.") },
    { sym: "Js", name: "JavaScript", fam: "web", m: 1, site: 1, d: L("L’interactivité : ce tableau, le CV interactif, les jeux…", "Interactivity: this table, the interactive CV, the games…") },
    { sym: "Sa", name: "SAP", fam: "ind", d: L("Extraction et exploitation des données de l’ERP.", "Extracting and using ERP data.") },
    { sym: "Me", name: "MES", fam: "ind", d: L("Données de production des ateliers.", "Shop-floor production data.") },
    { sym: "Li", name: "LIMS", fam: "ind", d: L("Données de laboratoire et de contrôle qualité.", "Laboratory and quality control data.") },
    { sym: "Eq", name: "eTQ", fam: "ind", d: L("Gestion qualité : CAPA, Change Control.", "Quality management: CAPA, Change Control.") },
    { sym: "Ln", name: "Lean", fam: "meth", d: L("Lean management et Lean manufacturing : supprimer les gaspillages et fluidifier les flux.", "Lean management and Lean manufacturing: removing waste and smoothing flows.") },
    { sym: "Ac", key: "Amélioration continue", name: L("Amélioration continue", "Continuous improvement"), fam: "meth", d: L("Mesurer, analyser, améliorer : la démarche au cœur de mes projets industriels.", "Measure, analyse, improve: the approach at the heart of my industrial projects.") },
    { sym: "Ag", name: "Agile Scrum", fam: "meth", d: L("Avancer par petites itérations, au plus près des utilisateurs.", "Moving forward in small iterations, close to users.") },
    { sym: "Ji", name: "Jira", fam: "meth", d: L("Suivi des tâches et des sprints.", "Tracking tasks and sprints.") },
    { sym: "Cf", name: "Confluence", fam: "meth", d: L("Documentation partagée des projets.", "Shared project documentation.") },
    { sym: "Tr", name: "Trello", fam: "meth", d: L("Organisation visuelle des tâches.", "Visual task organisation.") },
  ];
  EL.forEach((e, i) => { e.n = i + 1; });
  const RX = [
    { a: ["Bi", "Sq"], p: L("Tableau de bord fiable", "Reliable dashboard") },
    { a: ["Bi", "Dx"], p: L("Indicateurs sur mesure", "Custom KPIs") },
    { a: ["Pa", "Au"], p: L("Application métier automatisée", "Automated business app") },
    { a: ["Pa", "Sp"], p: L("Application collaborative", "Collaborative app") },
    { a: ["Au", "Bi"], p: L("Reporting qui se met à jour tout seul", "Self-updating reporting") },
    { a: ["Xl", "Vb"], p: L("Fini les copier-coller", "No more copy-paste") },
    { a: ["Py", "Sf"], p: L("Pipeline de données", "Data pipeline") },
    { a: ["Sq", "Sf"], p: L("Requêtes rapides à grande échelle", "Fast queries at scale") },
    { a: ["Sa", "Sq"], p: L("Données SAP exploitables", "Usable SAP data") },
    { a: ["Me", "Py"], p: L("Traçabilité des lots", "Batch traceability") },
    { a: ["Py", "R"], p: L("Analyse statistique", "Statistical analysis") },
    { a: ["Do", "Py"], p: L("Application prête à déployer", "Ready-to-deploy app") },
    { a: ["Ag", "Ji"], p: L("Sprints bien rythmés", "Well-paced sprints") },
    { a: ["Ht", "Cs", "Js"], p: L("Ce portfolio", "This portfolio") }
  ];
  const BY = Object.fromEntries(EL.map((e) => [e.sym, e]));
  // Projets du CV + postes sans projet détaillé (leurs outils = leur stack)
  const projects = CV.experiences.flatMap((e) => e.projects.length ? e.projects.map((p) => ({ ...p, client: e.client }))
    : [{ id: e.id, short: e.role, title: e.role, tools: e.stack.map((t) => (/^Lean/.test(t) ? "Lean" : t)), client: e.client }]);
  // Études et portfolio : comptent dans "Où je l'ai utilisé", pas dans le nombre de projets
  const extra = (CV.studies || []).map((x) => ({ id: x.id, short: x.title, title: x.title, tools: x.tools, client: x.id === "portfolio" ? "Web" : (x.id === "etudes-mba" ? "ESTIAM" : x.id === "etudes-enit" ? "ENIT" : "IPEIN"), study: true }));
  const nm = (e, l) => T(e.name, l);
  const used = (e) => { const k = e.key || (typeof e.name === "string" && e.name); return k ? [...projects, ...extra].filter((p) => p.tools.includes(k)) : []; };

  let fam = null, sel = "Bi", q = "", qRaw = "";
  const fold = (x) => String(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const hit = (e, l) => !q || [nm(e, l), e.sym, T(FAM[e.fam], l), T(e.d, l)].some((x) => fold(x).includes(q));
  const maxUse = Math.max(...EL.map((e) => used(e).filter((p) => !p.study).length), 1);

  function card(l, u) {
    const e = BY[sel], list = used(e), rx = RX.filter((r) => r.a.includes(e.sym)).slice(0, 2);
    const nPr = list.filter((p) => !p.study).length, fr = l === "fr";
    const seen = nPr ? u.seen(nPr) : list.length ? (fr ? "Pratiqué pendant mes études ou pour ce portfolio" : "Used during my studies or for this portfolio") : u.none;
    return `<div class="pt-card" data-fam="${e.fam}">
        <button type="button" class="pt-card__close" data-close aria-label="${esc(u.close)}">×</button>
        <div class="pt-card__head"><span class="pt-card__sym"><i>${e.n}</i>${e.sym}</span><div><h2>${esc(nm(e, l))}</h2><p class="pt-card__tags"><span>${esc(T(FAM[e.fam], l))}</span></p></div></div>
        <p class="pt-card__d">${esc(T(e.d, l))}</p>
        ${list.length ? `<div class="pt-meter" role="img" aria-label="${esc(seen)}"><span>${esc(seen)}</span><i style="--p:${Math.round((Math.max(nPr, 0.4) / maxUse) * 100)}%"></i></div>` : `<p class="pt-card__seen">${esc(seen)}</p>`}
        ${list.length ? `<h3>${esc(u.projects)}</h3><ul class="pt-card__proj">${list.slice(0, 3).map((p) => `<li><a href="${p.study ? (p.id === "portfolio" ? "../index.html" : "cv-interactif.html#education") : `cv-interactif.html#p-${p.id}`}"><span>${esc(T(p.short, l))}</span><em>${esc(p.client)}</em></a></li>`).join("")}${list.length > 3 ? `<li class="pt-card__more">${esc(u.more(list.length - 3))}</li>` : ""}</ul>` : ""}
        ${rx.length ? `<h3 class="pt-h-rx">${esc(u.reactions)}</h3><ul class="pt-card__rx">${rx.map((r) => `<li><span class="pt-rx">${r.a.map((s) => `<button type="button" class="pt-rx__el" data-sym="${s}" data-fam="${BY[s].fam}">${s}</button>`).join('<b aria-hidden="true">+</b>')}</span><span class="pt-rx__p"><b aria-hidden="true">→</b> ${esc(T(r.p, l))}</span></li>`).join("")}</ul>` : ""}
        <h3 class="pt-h-same">${esc(u.same)}</h3><div class="pt-card__same">${EL.filter((x) => x.fam === e.fam && x.sym !== e.sym).map((x) => `<button type="button" class="pt-rx__el" data-sym="${x.sym}" data-fam="${x.fam}" title="${esc(nm(x, l))}">${x.sym}</button>`).join("")}</div>
      </div>`;
  }
  function tile(e, l) {
    const n = used(e).filter((p) => !p.study).length, on = e.sym === sel, dim = (fam && e.fam !== fam) || !hit(e, l), found = q && hit(e, l);
    return `<button type="button" class="pt-el${on ? " is-on" : ""}${dim ? " is-dim" : ""}${found ? " is-hit" : ""}" data-sym="${e.sym}" data-fam="${e.fam}" aria-pressed="${on}" style="--i:${e.n}" title="${esc(nm(e, l))}">
        <span class="pt-el__n">${e.n}</span><span class="pt-el__m">${n || ""}</span>
        <span class="pt-el__s">${e.sym}</span><span class="pt-el__name">${esc(nm(e, l))}</span></button>`;
  }
  function render(focusSym) {
    const l = lang(), u = UI[l] || UI.fr;
    const nM = EL.filter((e) => e.m).length, nP = projects.length;
    root.innerHTML = `
      <div class="pt-top">
        <label class="pt-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><input type="search" data-search value="${esc(qRaw)}" placeholder="${esc(u.search)}" aria-label="${esc(u.search)}" autocomplete="off"><output data-nomatch hidden>${esc(u.noMatch)}</output></label>
        <p class="pt-kpis"><span><b>${EL.length}</b> ${esc(u.kSkills)}</span><span><b>${Object.keys(FAM).length}</b> ${esc(u.kFams)}</span><span><b>${nP}</b> ${esc(u.kProjects)}</span></p>
      </div>
      <div class="pt-filters" role="group">${[null, ...Object.keys(FAM)].map((f) => `<button type="button" class="pt-chip${fam === f ? " is-on" : ""}" data-filter="${f || ""}" ${f ? `data-fam="${f}"` : ""} aria-pressed="${fam === f}">${f ? "<i></i>" : ""}${esc(f ? T(FAM[f], l) : u.all)}</button>`).join("")}</div>
      <div class="pt-layout">
        <div class="pt-tablewrap"><div class="pt-table" role="group" aria-label="${esc(u.table)}">${EL.map((e) => tile(e, l)).join("")}</div>
          <p class="pt-legend"><span><i>●</i> ${esc(u.mastered)}</span><span><i>10</i> ${esc(u.legendMass)}</span><span><i>★</i> ${esc(u.site)}</span></p></div>
        <aside class="pt-side" aria-live="polite">${card(l, u)}</aside>
      </div>`;
    fit();
    if (focusSym) { const b = root.querySelector(`.pt-el[data-sym="${focusSym}"]`); if (b) b.focus({ preventScroll: true }); }
  }
  // Les cases prennent la plus grande taille qui fait tenir tout le tableau dans la place disponible
  function fit() {
    const wrap = root.querySelector(".pt-tablewrap"), table = root.querySelector(".pt-table"), leg = root.querySelector(".pt-legend");
    if (!wrap) return;
    const W = wrap.clientWidth, H = wrap.clientHeight - leg.offsetHeight - 8, n = EL.length, g = W < 500 ? 5 : 8;
    let best = { score: 0, s: 0, c: 8 };
    for (let c = 4; c <= 14; c++) {
      const r = Math.ceil(n / c), size = Math.min(104, (W - (c - 1) * g) / c, (H - (r - 1) * g) / r);
      const last = n - (r - 1) * c;   // cases sur la dernière ligne
      const score = W < 500 ? size : size * (last === 1 ? 0.85 : last < c / 2 ? 0.96 : 1);   // téléphone : la taille des cases prime // évite une case "orpheline" seule en bas
      if (score > best.score) best = { score, s: size, c };
    }
    const s = Math.max(30, Math.floor(Math.min(best.s, 104)));
    table.style.setProperty("--tile", s + "px"); table.style.setProperty("--cols", best.c); table.style.setProperty("--gap", g + "px");
    fitCard();
  }
  // Fiche sans barre de défilement : sur un écran bas, on retire d'abord "Même famille", puis les réactions
  function fitCard() {
    const c = root.querySelector(".pt-card"); if (!c) return;
    c.classList.remove("c1", "c2");
    if (c.scrollHeight > c.clientHeight + 1) c.classList.add("c1");
    if (c.scrollHeight > c.clientHeight + 1) c.classList.add("c2");
  }
  new ResizeObserver(() => fit()).observe(root);

  function pick(sym, focus) {
    sel = sym;
    if (fam && BY[sym].fam !== fam) fam = null;
    render(focus ? sym : null);
    root.classList.add("is-card");
  }
  root.addEventListener("click", (ev) => {
    if (ev.target.closest("[data-close]")) { root.classList.remove("is-card"); return; }
    const f = ev.target.closest("[data-filter]");
    if (f) { fam = f.dataset.filter || null; if (fam && BY[sel].fam !== fam) sel = EL.find((e) => e.fam === fam).sym; render(); return; }
    const el = ev.target.closest("[data-sym]"); if (el) pick(el.dataset.sym, el.classList.contains("pt-el"));
  });
  root.addEventListener("input", (ev) => {
    if (!ev.target.matches("[data-search]")) return;
    qRaw = ev.target.value; q = fold(qRaw.trim());
    const l = lang();
    let first = null;
    root.querySelectorAll(".pt-el").forEach((b) => {
      const e = BY[b.dataset.sym], ok = hit(e, l);
      b.classList.toggle("is-dim", (fam && e.fam !== fam) || !ok);
      b.classList.toggle("is-hit", !!q && ok);
      if (ok && !first && (!fam || e.fam === fam)) first = e;
    });
    root.querySelector("[data-nomatch]").hidden = !q || !!first;
  });
  root.addEventListener("keydown", (ev) => {
    if (ev.target.matches("[data-search]")) {
      if (ev.key === "Enter") { ev.preventDefault(); const f = EL.find((e) => hit(e, lang()) && (!fam || e.fam === fam)); if (f) pick(f.sym, true); }
      if (ev.key === "Escape") { ev.target.value = ""; q = ""; qRaw = ""; ev.target.dispatchEvent(new Event("input", { bubbles: true })); }
      return;
    }
    if (ev.key === "Escape") { root.classList.remove("is-card"); return; }
    const b = ev.target.closest(".pt-el"); if (!b) return;
    const i = EL.findIndex((e) => e.sym === b.dataset.sym);
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
    if (d) { ev.preventDefault(); pick(EL[(i + d + EL.length) % EL.length].sym, true); }
  });
  document.addEventListener("pg:lang", () => render());
  root.classList.add("is-intro");
  render();
  setTimeout(() => root.classList.remove("is-intro"), 1800);
})();
