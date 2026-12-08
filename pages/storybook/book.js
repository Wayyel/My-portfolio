// Lecteur du livre : une page à la fois.
// On tourne avec les flèches, la molette, un glissement ou le sommaire.
// Lien direct vers une page : storybook.html#page-5.
(function () {
  "use strict";
  const S = window.STORY;
  const book = document.querySelector("[data-book]");
  if (!S || !book) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lang = () => (window.PG && window.PG.lang()) || "fr";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];
  // Liste des pages : 0 couverture, puis les chapitres, puis la clôture
  const PAGES = [{ type: "cover" }, ...S.chapters.map((c, i) => ({ type: "chapter", c, n: i })), { type: "epilogue", era: "now" }];
  const N = PAGES.length;
  let cur = 0, busy = false;

  // Une phrase par ligne : retour à la ligne après . ! ? ... suivi d'une majuscule
  const lines = (p) => esc(p).split(/(?<=[.!?…»”])\s+(?=[A-ZÀ-ÖØ-Þ«“])/)
    .map((x) => `<span class="bk-l">${x.replace(/(«[^»]*»|“[^”]*”)/g, "<em>$1</em>")}</span>`).join(" ");
  const paras = (arr) => arr.map((p, i) => `<p${i === 0 ? ` class="bk-first${/^[\d«“"(]/.test(p) ? " bk-first--num" : ""}"` : ""}>${lines(p)}</p>`).join("");   // lettrine seulement sur une lettre
  // "33 ans / x" : l'âge (calculé avec l'année et le mois seulement) et la seule inconnue que personne ne peut déterminer
  function age() {
    const b = S.born || { year: 1993, month: 9 }, d = new Date();
    return d.getFullYear() - b.year - (d.getMonth() + 1 < b.month ? 1 : 0);
  }
  const ageHead = (u) => `<div class="bk-age" role="img" aria-label="${esc(u.ageLabel.replace("{n}", age()))}">
      <div class="bk-age__main" aria-hidden="true"><b>${age()}</b><span>${esc(u.years)}</span><i>/ <em>x<svg viewBox="0 0 40 34"><path d="M6 32C12 24 20 14 30 6"/><path d="M21 6l9-1-1 9"/></svg></em></i></div>
      <div class="bk-age__eq" aria-hidden="true">${esc(u.ageEq)}</div>
    </div>`;
  const pic = (name) => name ? `<img class="bk-pic" src="storybook/img/${name}.webp" alt="" width="512" height="512" decoding="async">` : "";

  function html(i) {
    const p = PAGES[i], l = lang(), u = S.ui[l] || S.ui.fr;
    if (p.type === "cover") {
      return `<div class="bk-cover">
          ${pic(S.cover && S.cover.img)}
          <p class="bk-kicker">${esc(u.kicker)}</p>
          <h1 class="bk-cover__title">${esc(u.book)}</h1>
          ${ageHead(u)}
          <button type="button" class="bk-btn" data-goto="1">${esc(u.start)} →</button>
        </div>`;
    }
    if (p.type === "epilogue") return `<div class="bk-text">${pic(S.epilogue.img)}<p class="bk-kicker">${esc(u.epilogue)}</p><span class="bk-rule" aria-hidden="true"><i></i></span>${paras(S.epilogue[l] || S.epilogue.fr)}
        <p class="bk-end">${esc(u.end)}</p><div class="bk-actions"><button type="button" class="bk-btn bk-btn--ghost" data-goto="0">← ${esc(u.restart)}</button><a class="bk-btn" href="cv-interactif.html">${esc(u.cv)} →</a></div></div>`;
    const c = p.c;
    return `<div class="bk-text bk-text--ch">
        ${pic(c.img)}
        <p class="bk-kicker">${esc(u.chapter)} ${ROMAN[p.n]}</p>
        <h2 class="bk-title">${esc(c.title[l] || c.title.fr)}</h2>
        <span class="bk-rule" aria-hidden="true"><i></i></span>
        ${paras(c.text[l] || c.text.fr)}
        ${c.eq ? `<p class="bk-eq">${esc(c.eq[l] || c.eq.fr)}</p>` : ""}
        <p class="bk-badge"><span class="bk-badge__date">${esc(c.year)}</span></p>
      </div>`;
  }

  // Structure fixe : la page + la barre de navigation
  book.innerHTML = `<div class="bk-stage"><article class="bk-page" aria-live="polite"></article></div>
    <div class="bk-nav">
      <button type="button" class="bk-arrow" data-dir="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <div class="bk-progress"><span class="bk-count"></span><div class="bk-dots" role="tablist"></div></div>
      <button type="button" class="bk-arrow" data-dir="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    </div>
`;
  const page = book.querySelector(".bk-page"), dots = book.querySelector(".bk-dots"), count = book.querySelector(".bk-count");
  dots.innerHTML = PAGES.map((_, i) => `<button type="button" role="tab" data-goto="${i}"></button>`).join("");

  function paint() {
    const p = PAGES[cur], l = lang(), u = S.ui[l] || S.ui.fr;
    page.dataset.era = p.type === "chapter" ? p.c.era : p.era || "cover";
    page.dataset.type = p.type;
    page.innerHTML = `<div class="bk-fit">${html(cur)}</div>` + (cur > 0 ? `<p class="bk-folio" aria-hidden="true">${cur}</p>` : "");
    page.setAttribute("aria-label", `${u.page} ${cur + 1} ${u.of} ${N}`);
    count.textContent = String(cur + 1).padStart(2, "0") + " / " + String(N).padStart(2, "0");
    [...dots.children].forEach((d, i) => { d.classList.toggle("is-on", i === cur); d.setAttribute("aria-selected", String(i === cur)); d.setAttribute("aria-label", `${u.page} ${i + 1}`); });
    const [prev, next] = book.querySelectorAll(".bk-arrow");
    prev.disabled = cur === 0; next.disabled = cur === N - 1;
    prev.setAttribute("aria-label", u.prev); next.setAttribute("aria-label", u.next);
    document.documentElement.style.setProperty("--bk-progress", (cur / (N - 1)).toFixed(4));
    fit();
  }
  // Sans barre de défilement, et même taille d'écriture partout : on mesure toutes les pages (hors écran),
  // on prend la réduction de la plus longue et on l'applique à toutes. Le bloc remplit la page :
  // L'étiquette pays · année reste collée en bas, au même endroit sur chaque chapitre.
  let zoom = 1, zoomKey = "";
  function measure(avail) {
    const key = page.clientWidth + "x" + avail + lang();
    if (key === zoomKey) return zoom;
    const probe = page.cloneNode(false);
    probe.className = "bk-page"; probe.removeAttribute("aria-live"); probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;width:" + page.clientWidth + "px;height:auto";
    page.parentNode.appendChild(probe);
    let z = 1;
    PAGES.forEach((p, i) => {
      probe.dataset.type = p.type;
      probe.innerHTML = `<div class="bk-fit">${html(i)}</div>`;
      z = Math.min(z, avail / probe.firstElementChild.scrollHeight);
    });
    probe.remove();
    zoomKey = key; zoom = Math.max(0.5, Math.floor(z * 100) / 100);
    return zoom;
  }
  function fit() {
    const box = page.querySelector(".bk-fit"); if (!box) return;
    const cs = getComputedStyle(page), avail = page.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const z = measure(avail);
    box.style.zoom = z < 1 ? z : "";
    box.style.height = (avail / z) + "px";
  }
  if (document.fonts) document.fonts.ready.then(() => { zoomKey = ""; fit(); });   // polices chargées : on remesure
  new ResizeObserver(() => fit()).observe(book.querySelector(".bk-stage"));

  function go(i, focus) {
    i = Math.max(0, Math.min(N - 1, i));
    if (i === cur || busy) return;
    const dir = i > cur ? 1 : -1;
    history.replaceState(null, "", i ? "#page-" + (i + 1) : location.pathname + location.search);
    if (reduce) { cur = i; paint(); return; }
    busy = true;
    page.classList.add(dir > 0 ? "is-out-next" : "is-out-prev");
    setTimeout(() => {
      cur = i; paint();
      page.classList.remove("is-out-next", "is-out-prev");
      page.classList.add(dir > 0 ? "is-in-next" : "is-in-prev");
      void page.offsetWidth;
      page.classList.remove("is-in-next", "is-in-prev");
      setTimeout(() => { busy = false; }, 380);
      if (focus) page.focus({ preventScroll: true });
    }, 220);
  }

  // Commandes
  book.addEventListener("click", (e) => {
    const g = e.target.closest("[data-goto]"); if (g) { go(+g.dataset.goto, g.closest(".bk-toc,.bk-actions") != null); return; }
    const a = e.target.closest("[data-dir]"); if (a) go(cur + +a.dataset.dir);
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input,textarea,select,[role=listbox]") || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(cur + 1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(cur - 1); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
    else if (e.key === "End") { e.preventDefault(); go(N - 1); }
  });
  let wheelLock = 0;
  book.querySelector(".bk-stage").addEventListener("wheel", (e) => {
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(d) < 12) return;
    const atEdge = (d < 0 && cur === 0) || (d > 0 && cur === N - 1);
    if (atEdge) return;   // aux bouts du livre, la page défile normalement
    e.preventDefault();
    const now = Date.now(); if (now < wheelLock) return;
    wheelLock = now + 750; go(cur + (d > 0 ? 1 : -1));
  }, { passive: false });
  let tx = 0, ty = 0;
  page.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  page.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener("pg:lang", () => { zoomKey = ""; paint(); });

  [S.cover, S.epilogue, ...S.chapters].forEach((x) => { if (x && x.img) { const im = new Image(); im.src = "storybook/img/" + x.img + ".webp"; } });
  page.tabIndex = -1;
  const m = /^#page-(\d+)$/.exec(location.hash);
  if (m) cur = Math.max(0, Math.min(N - 1, +m[1] - 1));
  paint();
  window.BOOK = { go, pages: N };
})();
