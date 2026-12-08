// Dessine la tendance : on donne le début d'une courbe, le joueur dessine la suite.
// 5 manches, score sur 100. Le record est gardé dans le localStorage.
(function () {
  "use strict";
  const root = document.querySelector("[data-draw]");
  if (!root) return;
  const lang = () => ((window.PG && window.PG.lang()) === "en" ? "en" : "fr");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const KEY = "fun-draw-best";
  const MONTHS = { fr: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };
  const ROUNDS = [
    { emo: "🍦", given: 2, v: [6, 8, 15, 28, 45, 72, 95, 88, 48, 22, 10, 7], x: MONTHS,
      t: { fr: "Les ventes de glaces au fil de l’année", en: "Ice-cream sales through the year" },
      fact: { fr: "Pic en juillet, chute dès la rentrée : la météo fait la loi.", en: "Peak in July, crash in September: the weather calls the shots." } },
    { emo: "☕", given: 1, v: [20, 70, 95, 60, 40, 25, 55, 85, 50, 35, 20, 8], x: { fr: ["7h", "8h", "9h", "10h", "11h", "12h", "13h", "14h", "15h", "16h", "17h", "18h"], en: ["7am", "8", "9", "10", "11", "12pm", "1", "2", "3", "4", "5", "6pm"] },
      t: { fr: "Les cafés bus au bureau dans une journée", en: "Coffees drunk at the office in a day" },
      fact: { fr: "Deux pics : l’arrivée… et le coup de barre d’après le déjeuner.", en: "Two peaks: arriving at work… and the after-lunch slump." } },
    { emo: "📁", given: 2, v: [3, 3, 4, 5, 6, 8, 11, 16, 26, 48, 100], x: { fr: ["J-10", "J-9", "J-8", "J-7", "J-6", "J-5", "J-4", "J-3", "J-2", "J-1", "J"], en: ["D-10", "D-9", "D-8", "D-7", "D-6", "D-5", "D-4", "D-3", "D-2", "D-1", "D"] },
      t: { fr: "Versions de « rapport_FINAL_v2_DEF.xlsx » avant la deadline", en: "Versions of “report_FINAL_v2_really.xlsx” before the deadline" },
      fact: { fr: "Croissance exponentielle : plus la deadline approche, plus les « vraiment final » se multiplient.", en: "Exponential growth: the closer the deadline, the more “really final” files appear." } },
    { emo: "😴", given: 1, v: [80, 90, 75, 58, 45, 35, 28, 24, 30, 62], x: { fr: ["0", "10", "20", "30", "40", "50", "60", "70", "80", "90 min"], en: ["0", "10", "20", "30", "40", "50", "60", "70", "80", "90 min"] },
      t: { fr: "L’énergie de l’équipe pendant une réunion de 90 min", en: "Team energy during a 90-minute meeting" },
      fact: { fr: "Le sursaut final ? Quelqu’un vient de dire « on conclut ».", en: "The final rebound? Someone just said “let’s wrap up”." } },
    { emo: "🎁", given: 2, v: [8, 6, 6, 7, 12, 9, 7, 8, 9, 14, 45, 100], x: MONTHS,
      t: { fr: "Les recherches « idée cadeau » dans l’année", en: "Searches for “gift ideas” through the year" },
      fact: { fr: "Une petite bosse pour la fête des mères… et tout le monde s’y prend en décembre.", en: "A small bump for Mother’s Day… and everyone panics in December." } }
  ];
  const T = {
    fr: { intro: "Le début de la courbe est donné : tracez la suite comme vous l’imaginez, puis découvrez la vraie. Courbes illustratives.", round: "Manche", draw: "Tracez la suite ici", reveal: "Révéler", clear: "Effacer", next: "Manche suivante", last: "Voir mon verdict", low: "faible", high: "élevé", you: "Vous", real: "Réalité",
      need: "Continuez votre tracé jusqu’au bout du graphique.", score: "Ressemblance", total: "Score moyen", best: "Record", rec: "Nouveau record !", again: "Rejouer", more: "Autres jeux",
      verdict: [[90, "Voyant extralucide 🔮"], [75, "Œil de data analyst 🎯"], [55, "Belle intuition 👍"], [35, "Interprétation artistique 🎨"], [0, "Picasso de la data 🖌️"]],
      ranks: [[85, "🔮", "Oracle de la data", "Vous voyez les tendances avant qu’elles n’arrivent. On vous embauche pour les prévisions ?"], [70, "🎯", "Analyste-né", "Votre intuition colle à la réalité. Les tableaux de bord vous adorent."], [50, "📈", "Bon flair", "Quelques surprises, mais le fond est là. Encore une partie ?"], [0, "🎨", "Artiste incompris", "La réalité a tort, vos courbes étaient plus belles."]] },
    en: { intro: "The start of the curve is given: draw the rest the way you imagine it, then see the real one. Illustrative curves.", round: "Round", draw: "Draw the rest here", reveal: "Reveal", clear: "Clear", next: "Next round", last: "See my verdict", low: "low", high: "high", you: "You", real: "Reality",
      need: "Keep drawing all the way to the end of the chart.", score: "Match", total: "Average score", best: "Best", rec: "New record!", again: "Play again", more: "More games",
      verdict: [[90, "Clairvoyant 🔮"], [75, "Data analyst’s eye 🎯"], [55, "Good instinct 👍"], [35, "Artistic interpretation 🎨"], [0, "The Picasso of data 🖌️"]],
      ranks: [[85, "🔮", "Data oracle", "You see trends before they happen. Fancy doing our forecasts?"], [70, "🎯", "Born analyst", "Your instinct matches reality. Dashboards love you."], [50, "📈", "Good nose", "A few surprises, but the gist is there. Another round?"], [0, "🎨", "Misunderstood artist", "Reality is wrong, your curves were prettier."]] }
  };
  const getBest = () => { try { return +localStorage.getItem(KEY) || 0; } catch (e) { return 0; } };
  const setBest = (v) => { try { localStorage.setItem(KEY, String(v)); } catch (e) {} };

  // Géométrie du graphique (coordonnées SVG)
  const W = 640, H = 320, L0 = 46, R0 = 18, T0 = 18, B0 = 36, PW = W - L0 - R0, PH = H - T0 - B0, STEP = 4;
  const X = (i, n) => L0 + (i * PW) / (n - 1);
  const Y = (v) => T0 + (1 - v / 100) * PH;
  const V = (y) => (1 - (y - T0) / PH) * 100;

  let r, scores, user, done, svg;
  function newGame() { r = 0; scores = []; newRound(); }
  function newRound() { user = []; done = false; }
  const round = () => ROUNDS[r];
  const x0 = () => X(round().given - 1, round().v.length);
  const nCols = () => Math.floor((W - R0 - x0()) / STEP) + 1;

  function userPath() {
    const R = round(), g = R.given - 1;
    let d = `M${x0().toFixed(1)},${Y(R.v[g]).toFixed(1)}`;
    user.forEach((y, c) => { if (y != null) d += `L${(x0() + c * STEP).toFixed(1)},${y.toFixed(1)}`; });
    return d;
  }
  function filled() {
    // Complète les trous du tracé par interpolation linéaire
    const n = nCols(), out = new Array(n), R = round();
    let lastC = -1, lastY = Y(R.v[R.given - 1]);
    for (let c = 0; c < n; c++) {
      if (user[c] == null) continue;
      for (let k = lastC + 1; k < c; k++) out[k] = lastY + ((user[c] - lastY) * (k - lastC)) / (c - lastC);
      out[c] = user[c]; lastC = c; lastY = user[c];
    }
    for (let k = lastC + 1; k < n; k++) out[k] = lastY;
    return out;
  }
  const coverage = () => { const n = nCols(); let m = -1; user.forEach((y, c) => { if (y != null) m = Math.max(m, c); }); return (m + 1) / n; };
  function scoreRound() {
    const R = round(), f = filled(), n = R.v.length;
    let err = 0, k = 0;
    for (let i = R.given; i < n; i++) { const c = Math.round((X(i, n) - x0()) / STEP); err += Math.abs(V(f[Math.min(c, f.length - 1)]) - R.v[i]); k++; }
    return Math.max(0, Math.min(100, Math.round(100 - (err / k) * 1.6)));
  }

  function chart(t) {
    const R = round(), n = R.v.length, g = R.given - 1, labels = R.x[lang()];
    const grid = [0, 25, 50, 75, 100].map((v) => `<line class="dt-grid" x1="${L0}" x2="${W - R0}" y1="${Y(v)}" y2="${Y(v)}"/>`).join("");
    const xl = labels.map((s, i) => `<text class="dt-lab" x="${X(i, n)}" y="${H - 12}" text-anchor="middle">${esc(s)}</text>`).join("");
    const given = R.v.slice(0, g + 1).map((v, i) => `${i ? "L" : "M"}${X(i, n)},${Y(v)}`).join("");
    const dots = R.v.slice(0, g + 1).map((v, i) => `<circle class="dt-dot" cx="${X(i, n)}" cy="${Y(v)}" r="5"/>`).join("");
    const realD = R.v.map((v, i) => `${i ? "L" : "M"}${X(i, n).toFixed(1)},${Y(v).toFixed(1)}`).join("");
    return `<svg class="dt-svg${done ? " is-done" : ""}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(R.t[lang()])}">
        ${grid}
        <rect class="dt-zone" x="${x0()}" y="${T0}" width="${W - R0 - x0()}" height="${PH}" rx="10"/>
        <text class="dt-lab dt-lab--y" x="${L0 - 8}" y="${T0 + 10}" text-anchor="end">${esc(t.high)}</text>
        <text class="dt-lab dt-lab--y" x="${L0 - 8}" y="${T0 + PH}" text-anchor="end">${esc(t.low)}</text>
        ${xl}
        ${!user.length && !done ? `<text class="dt-hint" x="${x0() + (W - R0 - x0()) / 2}" y="${T0 + PH / 2}" text-anchor="middle">✍️ ${esc(t.draw)}</text>` : ""}
        ${done ? `<path class="dt-real" d="${realD}" pathLength="1"/>${R.v.map((v, i) => i > g ? `<circle class="dt-rdot" cx="${X(i, n)}" cy="${Y(v)}" r="4" style="--d:${(i / n).toFixed(2)}s"/>` : "").join("")}` : ""}
        <path class="dt-given" d="${given}"/>${dots}
        <path class="dt-user" d="${userPath()}"/>
      </svg>`;
  }

  function render() {
    const t = T[lang()];
    if (r >= ROUNDS.length) return renderEnd(t);
    const R = round(), s = done ? scores[r] : null;
    const verdict = s != null ? t.verdict.find(([min]) => s >= min)[1] : "";
    root.innerHTML = `<div class="pl-box dt">
        <p class="qz-n">${esc(t.round)} ${r + 1} / ${ROUNDS.length}</p>
        <div class="qz-bar"><i style="--p:${((r + (done ? 1 : 0)) / ROUNDS.length) * 100}%"></i></div>
        <h2 class="dt-q"><span aria-hidden="true">${R.emo}</span> ${esc(R.t[lang()])}</h2>
        <div class="dt-wrap">${chart(t)}</div>
        ${done
          ? `<div class="dt-res"><span class="dt-legend"><i class="dt-k dt-k--you"></i>${esc(t.you)} <i class="dt-k dt-k--real"></i>${esc(t.real)}</span><p class="dt-score">${esc(t.score)} : <b data-count="${s}">0</b> % · ${esc(verdict)}</p><p class="dt-fact">${esc(R.fact[lang()])}</p></div>
             <div class="pl-actions dt-actions"><button type="button" class="pl-btn" data-next>${esc(r === ROUNDS.length - 1 ? t.last : t.next)}</button></div>`
          : `<p class="pl-msg dt-msg" data-msg>${r === 0 && !user.length ? esc(t.intro) : ""}</p>
             <div class="pl-actions dt-actions"><button type="button" class="pl-btn pl-btn--ghost" data-clear${user.length ? "" : " disabled"}>${esc(t.clear)}</button><button type="button" class="pl-btn" data-reveal${coverage() > 0.9 ? "" : " disabled"}>${esc(t.reveal)}</button></div>`}
      </div>`;
    svg = root.querySelector(".dt-svg");
    const cnt = root.querySelector("[data-count]");
    if (cnt) countUp(cnt, +cnt.dataset.count);
  }
  function countUp(el, to) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = to; return; }
    const t0 = performance.now();
    const step = (now) => { const p = Math.min(1, (now - t0) / 900); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function renderEnd(t) {
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length), prev = getBest();
    const isRec = avg > prev; if (isRec) setBest(avg);
    const [, emo, name, txt] = t.ranks.find(([min]) => avg >= min);
    const confetti = Array.from({ length: 18 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${((i * 0.13) % 1.2).toFixed(2)}s;--h:${(i * 47) % 360}"></i>`).join("");
    root.innerHTML = `<div class="pl-box fn-end dt-end">
        <div class="dt-confetti" aria-hidden="true">${confetti}</div>
        <span class="fn-end__emo" aria-hidden="true">${emo}</span>
        <p class="qz-n">${esc(t.total)} : ${avg} % · ${esc(t.best)} : ${Math.max(avg, prev)} %${isRec && prev ? ` · ${esc(t.rec)}` : ""}</p>
        <h2>${esc(name)}</h2><p>${esc(txt)}</p>
        <div class="dt-mini">${scores.map((s, i) => `<span><b aria-hidden="true">${ROUNDS[i].emo}</b>${s} %</span>`).join("")}</div>
        <div class="pl-actions"><button type="button" class="pl-btn" data-again>${esc(t.again)}</button><a class="pl-btn pl-btn--ghost" href="bonus.html">${esc(t.more)}</a></div></div>`;
    root.querySelector("[data-again]").focus({ preventScroll: true });
  }

  // Tracé au doigt / à la souris
  let drawing = false, lastC = null;
  function toSvg(e) {
    const m = svg.getScreenCTM(); if (!m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: Math.max(x0(), Math.min(W - R0, p.x)), y: Math.max(T0, Math.min(T0 + PH, p.y)) };
  }
  function addPoint(e) {
    const p = toSvg(e); if (!p) return;
    const c = Math.round((p.x - x0()) / STEP);
    if (lastC != null && Math.abs(c - lastC) > 1) {
      const y0 = user[lastC], dir = c > lastC ? 1 : -1;
      for (let k = lastC + dir; k !== c; k += dir) user[k] = y0 + ((p.y - y0) * (k - lastC)) / (c - lastC);
    }
    user[c] = p.y; lastC = c;
    const path = svg.querySelector(".dt-user"); if (path) path.setAttribute("d", userPath());
    const hint = svg.querySelector(".dt-hint"); if (hint) hint.remove();
  }
  function syncButtons() {
    const rv = root.querySelector("[data-reveal]"), cl = root.querySelector("[data-clear]"), msg = root.querySelector("[data-msg]");
    if (rv) rv.disabled = coverage() <= 0.9;
    if (cl) cl.disabled = !user.length;
    if (msg) { msg.textContent = user.length && coverage() <= 0.9 ? T[lang()].need : ""; msg.classList.toggle("is-ko", !!msg.textContent); }
  }
  root.addEventListener("pointerdown", (e) => {
    if (done || !svg || !e.target.closest(".dt-svg")) return;
    e.preventDefault();
    drawing = true; lastC = null;
    try { svg.setPointerCapture(e.pointerId); } catch (_) {}
    addPoint(e);
  });
  root.addEventListener("pointermove", (e) => { if (drawing) { e.preventDefault(); addPoint(e); } });
  const stop = () => { if (drawing) { drawing = false; lastC = null; syncButtons(); } };
  root.addEventListener("pointerup", stop);
  root.addEventListener("pointercancel", stop);

  root.addEventListener("click", (e) => {
    if (e.target.closest("[data-clear]")) { user = []; render(); return; }
    if (e.target.closest("[data-reveal]")) { if (coverage() <= 0.9) return; scores[r] = scoreRound(); done = true; render(); root.querySelector("[data-next]").focus({ preventScroll: true }); return; }
    if (e.target.closest("[data-next]")) { r++; newRound(); render(); return; }
    if (e.target.closest("[data-again]")) { newGame(); render(); }
  });
  document.addEventListener("pg:lang", render);
  newGame();
  render();
})();
