// Tableau de bord QualiSight (démo).
// Les données sont fausses mais stables : même filtre = mêmes chiffres.
// Un clic sur l'écran du portable ouvre la version complète dans une fenêtre.
(function () {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const W = 1600, H = 1000;   // taille "virtuelle" de l'écran (fenêtre agrandie)
  const PW = 1240, PH = 775;   // aperçu sur la photo : écran virtuel plus petit -> texte plus grand, plus lisible
  // Coins de l'affichage dans la photo (2000 × 1116) : haut-gauche, haut-droit, bas-droit, bas-gauche
  const QUAD = [[1087, 300], [1805, 213], [1790, 910], [1055, 842]];   // coins de la dalle, mesurés sur la photo (bord du cadre noir)

  const L = {
    fr: { app: "QualiSight", sub: "Audits & conformité · Site de production", year: "Année", month: "Mois", zone: "Zone", auditor: "Auditeur", all: "Tous", allF: "Toutes",
      months: ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."], mShort: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"],
      k: ["Taux de conformité", "Taux de non-conformité", "Taux de réalisation", "Actions CAPA ouvertes"], vs: "vs période précédente",
      plan: "Plan de l'usine — conformité par zone", ncMonth: "Non-conformités par mois", sev: "Répartition par gravité", sevs: ["Mineure", "Majeure", "Critique"],
      last: "Dernières non-conformités", status: ["Ouverte", "En cours", "Clôturée"], ok: "Conforme", warn: "À surveiller", ko: "Non conforme",
      demo: "Données fictives — démonstration", open: "Agrandir le tableau de bord", hint: "Cliquer pour explorer", close: "Fermer", audits: "audits",
      theme: ["Passer en mode jour", "Passer en mode nuit"], themeShort: ["Nuit", "Jour"], nc: "NC" },
    en: { app: "QualiSight", sub: "Audits & compliance · Production site", year: "Year", month: "Month", zone: "Zone", auditor: "Auditor", all: "All", allF: "All",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], mShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      k: ["Compliance rate", "Non-compliance rate", "Completion rate", "Open CAPA actions"], vs: "vs previous period",
      plan: "Plant layout — compliance by zone", ncMonth: "Non-conformities per month", sev: "Breakdown by severity", sevs: ["Minor", "Major", "Critical"],
      last: "Latest non-conformities", status: ["Open", "In progress", "Closed"], ok: "Compliant", warn: "To watch", ko: "Non-compliant",
      demo: "Fictitious data — demo", open: "Expand the dashboard", hint: "Click to explore", close: "Close", audits: "audits",
      theme: ["Switch to day mode", "Switch to night mode"], themeShort: ["Night", "Day"], nc: "NC" }
  };
  // Plan de l'usine (repère 600 × 520)
  const ZONES = [
    { id: "rec", x: 12, y: 17, w: 150, h: 173, n: { fr: "Réception", en: "Receiving" }, base: 96 },
    { id: "sto", x: 12, y: 208, w: 150, h: 295, n: { fr: "Stockage", en: "Storage" }, base: 93 },
    { id: "pa", x: 174, y: 17, w: 196, h: 231, n: { fr: "Production A", en: "Production A" }, base: 89 },
    { id: "pb", x: 174, y: 266, w: 196, h: 237, n: { fr: "Production B", en: "Production B" }, base: 84 },
    { id: "lab", x: 382, y: 17, w: 206, h: 159, n: { fr: "Laboratoire QC", en: "QC Laboratory" }, base: 97 },
    { id: "pack", x: 382, y: 194, w: 206, h: 159, n: { fr: "Conditionnement", en: "Packaging" }, base: 91 },
    { id: "exp", x: 382, y: 370, w: 206, h: 133, n: { fr: "Expédition", en: "Shipping" }, base: 95 }
  ];
  const AUDITORS = ["X", "Y", "Z"];
  const YEARS = [2024, 2025, 2026];
  const ICON = {
    logo: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    expand: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    up: '<path d="M7 14l5-5 5 5"/>', down: '<path d="M7 10l5 5 5-5"/>',
    k0: '<path d="M20 6 9 17l-5-5"/>', k1: '<path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/>',
    k2: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', k3: '<path d="M4 6h16M4 12h10M4 18h6"/>'
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Données fictives, déterministes
  function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  const hash = (str) => { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  function data(f) {
    const r = rng(hash(`${f.year}|${f.month}|${f.zone}|${f.auditor}`));
    const trend = (f.year - 2024) * 1.6;   // l'usine s'améliore d'une année sur l'autre
    const zones = ZONES.map((z) => {
      const v = Math.max(72, Math.min(99.4, z.base + trend - 1.5 + r() * 4 - (f.auditor ? r() * 2 : 0)));
      return { ...z, v: Math.round(v * 10) / 10, audits: 6 + Math.floor(r() * 14) };
    });
    const sel = f.zone ? zones.filter((z) => z.id === f.zone) : zones;
    const tot = sel.reduce((s, z) => s + z.audits, 0);
    const conf = Math.round(sel.reduce((s, z) => s + z.v * z.audits, 0) / tot * 10) / 10;
    const rm = rng(hash(`${f.year}|${f.zone}|${f.auditor}|m`));   // le graphique mensuel ne dépend pas du mois choisi
    const months = Array.from({ length: 12 }, () => Math.max(1, Math.round((18 - trend * 2) * (0.55 + rm() * 0.9) * (f.zone ? 0.35 : 1) * (f.auditor ? 0.4 : 1))));
    const totalNc = f.month ? months[f.month - 1] : months.reduce((a, b) => a + b, 0);
    const crit = Math.max(0, Math.round(totalNc * (0.06 + r() * 0.06))), maj = Math.round(totalNc * (0.24 + r() * 0.1));
    const last = Array.from({ length: 4 }, (_, i) => {
      const z = sel[Math.floor(r() * sel.length)], m = f.month || 1 + Math.floor(r() * 12);
      return { ref: `NC-${f.year}-${String(130 + Math.floor(r() * 700)).padStart(4, "0")}`, zone: z, d: 1 + Math.floor(r() * 27), m, sev: r() < 0.12 ? 2 : r() < 0.4 ? 1 : 0, st: i === 0 ? 0 : Math.floor(r() * 3), aud: f.auditor || AUDITORS[Math.floor(r() * AUDITORS.length)] };
    });
    return {
      zones, conf, nonconf: Math.round((100 - conf) * 10) / 10, real: Math.round((86 + r() * 12) * 10) / 10, capa: Math.round(totalNc * (0.3 + r() * 0.3)),
      d: [r() * 3 - 0.6, -(r() * 3 - 0.6), r() * 5 - 1.5, -(1 + Math.floor(r() * 5)) * (r() < 0.75 ? 1 : -1)].map((x) => Math.round(x * 10) / 10),
      spark: Array.from({ length: 4 }, () => Array.from({ length: 10 }, () => r())), months, sev: [totalNc - maj - crit, maj, crit], totalNc, last, audits: tot
    };
  }
  const level = (v) => (v >= 94 ? "ok" : v >= 88 ? "warn" : "ko");

  // État partagé (aperçu sur la photo + fenêtre agrandie)
  const state = { lang: "fr", year: 2026, month: 0, zone: "", auditor: "" };
  const instances = [];
  const set = (p) => { Object.assign(state, p); instances.forEach((fn) => fn()); };
  const fmt = (n, l) => n.toLocaleString(l === "fr" ? "fr-FR" : "en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  function sparkline(a, cls) {
    const pts = a.map((v, i) => `${(i / (a.length - 1)) * 100},${28 - v * 24}`).join(" ");
    return `<svg class="qd-spark ${cls}" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}"/></svg>`;
  }
  function plan(d, l, t) {
    return `<svg class="qd-plan" viewBox="0 0 600 520" role="img" aria-label="${esc(t.plan)}">
      <rect class="qd-plan__floor" x="2" y="2" width="596" height="516" rx="10"/>
      ${d.zones.map((z) => { const lv = level(z.v), dim = state.zone && state.zone !== z.id;
        return `<g class="qd-zone is-${lv}${dim ? " is-dim" : ""}${state.zone === z.id ? " is-sel" : ""}" data-zone="${z.id}">
          <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="6"/>
          <text class="qd-zone__n" x="${z.x + 12}" y="${z.y + 24}">${esc(z.n[l])}</text>
          <text class="qd-zone__v" x="${z.x + 12}" y="${z.y + 56}">${fmt(z.v, l)} %</text>
          <text class="qd-zone__a" x="${z.x + 12}" y="${z.y + 76}">${z.audits} ${esc(t.audits)}</text>
          <circle cx="${z.x + z.w - 16}" cy="${z.y + 18}" r="6"/></g>`; }).join("")}
    </svg>`;
  }
  function bars(d, t) {
    const max = Math.max(...d.months), bw = 100 / 12;
    return `<div class="qd-bars">${d.months.map((v, i) => `<div class="qd-bar${state.month === i + 1 ? " is-on" : state.month ? " is-dim" : ""}" data-month="${i + 1}"><i style="height:${(v / max) * 100}%"><b>${v}</b></i><span>${esc(t.mShort[i])}</span></div>`).join("")}</div>`;
  }
  function donut(d, t, l) {
    const tot = d.sev.reduce((a, b) => a + b, 0) || 1; let a0 = 0;
    const segs = d.sev.map((v, i) => { const a = (v / tot) * 100, s = `<circle class="qd-don__s qd-don__s${i}" r="15.9155" cx="21" cy="21" stroke-dasharray="${a} ${100 - a}" stroke-dashoffset="${25 - a0}"/>`; a0 += a; return s; }).join("");
    return `<div class="qd-don"><svg viewBox="0 0 42 42" aria-hidden="true"><circle class="qd-don__bg" r="15.9155" cx="21" cy="21"/>${segs}
      <text x="21" y="21.5" class="qd-don__t">${d.totalNc}</text><text x="21" y="27" class="qd-don__u">${esc(t.nc)}</text></svg>
      <ul>${d.sev.map((v, i) => `<li><i class="qd-dot qd-dot${i}"></i>${esc(t.sevs[i])}<b>${v}</b></li>`).join("")}</ul></div>`;
  }
  const select = (name, label, opts, val) => `<label class="qd-f"><span>${esc(label)}</span><select data-f="${name}"${instances.length ? "" : ""}>${opts.map(([v, t]) => `<option value="${esc(v)}"${String(v) === String(val) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;

  function mount(root, opts) {
    const interactive = !!(opts && opts.interactive);
    root.classList.add("qd");
    function render() {
      const l = L[state.lang] ? state.lang : "fr", t = L[l], d = data(state), light = document.documentElement.dataset.theme === "light";
      const kv = [d.conf, d.nonconf, d.real, d.capa], good = [d.d[0] >= 0, d.d[1] <= 0, d.d[2] >= 0, d.d[3] <= 0];
      const kpis = kv.map((v, i) => `<div class="qd-kpi qd-kpi--${i}"><div class="qd-kpi__top"><span class="qd-kpi__ico">${svg("k" + i)}</span><p>${esc(t.k[i])}</p></div>
          <b>${i === 3 ? v : fmt(v, l) + " %"}</b>
          <span class="qd-kpi__d ${good[i] ? "is-good" : "is-bad"}">${svg(d.d[i] >= 0 ? "up" : "down")}${d.d[i] >= 0 ? "+" : ""}${i === 3 ? Math.round(d.d[i]) : fmt(d.d[i], l)}${i === 3 ? "" : " pt"} <em>${esc(t.vs)}</em></span>
          ${sparkline(d.spark[i], good[i] ? "is-good" : "is-bad")}</div>`).join("");
      const rows = d.last.map((x) => `<li><span class="qd-ref">${esc(x.ref)}</span><span>${esc(x.zone.n[l])}</span><span>${String(x.d).padStart(2, "0")}/${String(x.m).padStart(2, "0")}</span><span>${esc(x.aud)}</span><span class="qd-sev qd-sev${x.sev}">${esc(t.sevs[x.sev])}</span><span class="qd-st qd-st${x.st}">${esc(t.status[x.st])}</span></li>`).join("");
      root.innerHTML = `
        <header class="qd-top">
          <div class="qd-brand"><span class="qd-logo">${svg("logo")}</span><div><b>${esc(t.app)}</b><small>${esc(t.sub)}</small></div></div>
          ${interactive ? "" : `<span class="qd-hint">${svg("expand")}${esc(t.hint)}</span>`}
          <div class="qd-filters">
            ${select("year", t.year, YEARS.map((y) => [y, y]), state.year)}
            ${select("month", t.month, [[0, t.all], ...t.months.map((m, i) => [i + 1, m])], state.month)}
            ${select("zone", t.zone, [["", t.allF], ...ZONES.map((z) => [z.id, z.n[l]])], state.zone)}
            ${select("auditor", t.auditor, [["", t.all], ...AUDITORS.map((a) => [a, a])], state.auditor)}
          </div>
          ${interactive ? `<button type="button" class="qd-theme" data-theme-toggle aria-pressed="${light}" aria-label="${esc(t.theme[light ? 1 : 0])}">${svg(light ? "sun" : "moon")}<span>${esc(t.themeShort[light ? 1 : 0])}</span></button>`
            : ""}
        </header>
        <section class="qd-kpis">${kpis}</section>
        <section class="qd-grid">
          <div class="qd-card qd-card--plan"><h3>${esc(t.plan)}</h3>${plan(d, l, t)}
            <p class="qd-legend"><span><i class="qd-dot is-ok"></i>${esc(t.ok)} ≥ 94 %</span><span><i class="qd-dot is-warn"></i>${esc(t.warn)}</span><span><i class="qd-dot is-ko"></i>${esc(t.ko)} &lt; 88 %</span></p></div>
          <div class="qd-card qd-card--bars"><h3>${esc(t.ncMonth)} · ${state.year}</h3>${bars(d, t)}</div>
          <div class="qd-card qd-card--don"><h3>${esc(t.sev)}</h3>${donut(d, t, l)}</div>
          <div class="qd-card qd-card--last"><h3>${esc(t.last)}</h3><ul class="qd-list">${rows}</ul></div>
        </section>
        <p class="qd-demo">${esc(t.demo)}</p>`;
    }
    if (interactive) {
      root.addEventListener("change", (e) => { const s = e.target.closest("[data-f]"); if (!s) return; const k = s.dataset.f; set({ [k]: k === "year" || k === "month" ? +s.value : s.value }); });
      root.addEventListener("click", (e) => {
        const z = e.target.closest("[data-zone]"); if (z) { set({ zone: state.zone === z.dataset.zone ? "" : z.dataset.zone }); return; }
        const m = e.target.closest("[data-month]"); if (m) { set({ month: state.month === +m.dataset.month ? 0 : +m.dataset.month }); return; }
        const b = e.target.closest("[data-theme-toggle]"); if (b) { if (window.HRTheme) window.HRTheme.toggle(); else { const r = document.documentElement; r.dataset.theme = r.dataset.theme === "light" ? "dark" : "light"; } instances.forEach((fn) => fn()); }
      });
    }
    instances.push(render); render();
    return render;
  }

  // Fenêtre agrandie
  let modal = null, lastFocus = null;
  function openModal(from) {
    if (modal) return;
    lastFocus = from || document.activeElement;
    const t = L[state.lang] || L.fr;
    modal = document.createElement("div");
    modal.className = "dash-modal";
    modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true"); modal.setAttribute("aria-label", t.app);
    modal.innerHTML = `<div class="dash-modal__panel"><div class="dash-modal__box"><div class="dash-modal__screen"></div></div></div><button type="button" class="dash-modal__close" aria-label="${esc(t.close)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
    document.body.appendChild(modal);
    const box = modal.querySelector(".dash-modal__box"), screen = modal.querySelector(".dash-modal__screen");
    const render = mount(screen, { interactive: true });
    // Téléphone : toujours la version "ordinateur", en paysage.
    // Android : plein écran + écran verrouillé en paysage (si le navigateur l'accepte).
    // Sinon (iPhone...), téléphone tenu droit : le tableau est affiché tourné d'un quart de tour,
    // il suffit de tourner le téléphone pour le lire ; tenu à l'horizontale, il s'affiche normalement.
    const phone = Math.min(window.screen.width || innerWidth, window.screen.height || innerHeight) < 600 || matchMedia("(pointer:coarse) and (max-width:900px)").matches;
    if (phone) {
      const el = document.documentElement;
      const fs = el.requestFullscreen || el.webkitRequestFullscreen;
      try { const p = fs && fs.call(el, { navigationUI: "hide" }); if (p && p.then) p.then(() => window.screen.orientation && window.screen.orientation.lock && window.screen.orientation.lock("landscape").catch(() => {})).catch(() => {}); } catch (e) {}
    }
    const fit = () => {   // le même tableau, mis à l'échelle de la fenêtre
      const vw = innerWidth, vh = innerHeight;
      const rotate = phone && vh > vw;   // téléphone tenu droit -> tableau tourné (lecture en paysage)
      modal.classList.toggle("is-rotated", rotate);
      if (rotate) {
        const s = Math.min((vh - 24) / W, (vw - 24) / H);
        screen.style.transform = `translate(0, ${W * s}px) rotate(-90deg) scale(${s})`;
        box.style.width = H * s + "px"; box.style.height = W * s + "px";
      } else {
        const s = phone ? Math.min((vw - 16) / W, (vh - 16) / H) : Math.min((vw - 48) / W, (vh - 96) / H, 1.25);
        screen.style.transform = `scale(${s})`;
        box.style.width = W * s + "px"; box.style.height = H * s + "px";
      }
    };
    fit(); addEventListener("resize", fit);
    const close = () => {
      removeEventListener("resize", fit); document.removeEventListener("keydown", onKey);
      try { if (window.screen.orientation && window.screen.orientation.unlock) window.screen.orientation.unlock(); } catch (e) {}
      try { const fe = document.fullscreenElement || document.webkitFullscreenElement; if (fe) (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {}
      instances.splice(instances.indexOf(render), 1);
      modal.classList.add("is-out"); const m = modal; modal = null;
      setTimeout(() => m.remove(), reduce ? 0 : 220);
      document.documentElement.classList.remove("dash-open");
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    modal.addEventListener("click", (e) => { if (e.target === modal || e.target.classList.contains("dash-modal__panel") || e.target.closest(".dash-modal__close")) close(); });
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("dash-open");
    modal.querySelector(".dash-modal__close").focus({ preventScroll: true });
  }

  // L'écran de la photo
  function homography(src, dst) {   // 4 points -> matrice 3×3 (h22 = 1)
    const A = [], b = [];
    for (let i = 0; i < 4; i++) {
      const [x, y] = src[i], [X, Y] = dst[i];
      A.push([x, y, 1, 0, 0, 0, -X * x, -X * y]); b.push(X);
      A.push([0, 0, 0, x, y, 1, -Y * x, -Y * y]); b.push(Y);
    }
    for (let c = 0; c < 8; c++) {   // élimination de Gauss
      let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]];
      for (let r = 0; r < 8; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; b[r] -= f * b[c]; }
    }
    const h = b.map((v, i) => v / A[i][i]);
    return [h[0], h[3], 0, h[6], h[1], h[4], 0, h[7], 0, 0, 1, 0, h[2], h[5], 0, 1];
  }
  document.querySelectorAll("[data-hr-hero] .hr-scene__layer").forEach((layer) => {
    const screen = document.createElement("div");
    screen.className = "hr-dash";
    screen.tabIndex = 0;
    screen.setAttribute("role", "button");
    const occl = layer.querySelector(".hr-occluders");
    layer.insertBefore(screen, occl || layer.querySelector(".hr-clock"));
    mount(screen);
    const label = () => screen.setAttribute("aria-label", (L[state.lang] || L.fr).open);
    label(); instances.push(label);
    screen.addEventListener("click", () => openModal(screen));
    screen.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(screen); } });
    const place = () => {
      const w = layer.clientWidth, h = layer.clientHeight;
      if (!w || !h) return;
      const dst = QUAD.map(([x, y]) => [x / 2000 * w, y / 1116 * h]);
      screen.style.transform = "matrix3d(" + homography([[0, 0], [PW, 0], [PW, PH], [0, PH]], dst).map((v) => +v.toFixed(8)).join(",") + ")";
    };
    new ResizeObserver(place).observe(layer); place();
  });
  // Le thème change (lampe) -> le tableau suit
  new MutationObserver(() => instances.forEach((fn) => fn())).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const setLang = (c) => set({ lang: L[c] ? c : "fr" });
  setLang(document.documentElement.lang || "fr");
  document.addEventListener("hd:lang", (e) => setLang(e.detail.lang));
  window.HRDash = { open: () => openModal(), set, setLang };
})();
