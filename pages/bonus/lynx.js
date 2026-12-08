// Œil de lynx : trouver l'émoji différent dans la grille.
// 45 s au départ, -3 s par erreur. Le temps gagné par bonne réponse baisse avec les niveaux.
// Plus on avance, plus la grille est grande et plus l'intrus ressemble aux autres.
(function () {
  "use strict";
  const root = document.querySelector("[data-lynx]");
  if (!root) return;
  const lang = () => ((window.PG && window.PG.lang()) === "en" ? "en" : "fr");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const KEY = "fun-lynx-best", START = 45, MALUS = 3;
  // Paires [habituel, intrus], de la plus facile à la plus sournoise
  const PAIRS = [
    ["🍎", "🍐"], ["🐶", "🐱"], ["⚽", "🏀"], ["🌞", "🌝"], ["🍩", "🍪"], ["🐸", "🐢"],
    ["🍎", "🍅"], ["🐻", "🐨"], ["🌑", "🌚"], ["🍋", "🍌"], ["🔵", "🟣"], ["💙", "💜"],
    ["🔴", "🟠"], ["🙂", "🙃"], ["🙂", "😊"], ["😀", "😃"], ["😶", "😐"], ["😐", "😑"], ["😊", "☺️"],
    ["🟠", "🟡"], ["😮", "😯"], ["😁", "😆"], ["🕐", "🕜"], ["🕒", "🕞"]
  ];
  const T = {
    fr: { intro: "Un seul émoji n’est pas comme les autres. Trouvez-le avant la fin du chrono !", start: "C’est parti !", level: "Niveau", time: "Temps", best: "Record", wrong: "Raté, −3 s", again: "Rejouer", more: "Autres jeux", rec: "Nouveau record !", res: (n) => `${n} intrus démasqués`, cell: "Émoji",
      ranks: [[20, "🦅", "Œil de lynx légendaire", "Rien ne vous échappe. Les fautes de frappe tremblent devant vous."], [14, "🦉", "Chouette de compétition", "Un regard affûté, même en plein brouillard."], [8, "🐈", "Chat attentif", "Joli coup d’œil ! Encore un peu d’entraînement et vous voyez à travers les murs."], [0, "🦔", "Hérisson rêveur", "Vos yeux étaient sûrement ailleurs… sur un beau tableau de bord ?"]] },
    en: { intro: "Only one emoji is different from the others. Find it before the clock runs out!", start: "Let’s go!", level: "Level", time: "Time", best: "Best", wrong: "Missed, −3 s", again: "Play again", more: "More games", rec: "New record!", res: (n) => `${n} odd ones spotted`, cell: "Emoji",
      ranks: [[20, "🦅", "Legendary lynx eye", "Nothing escapes you. Typos tremble when you walk by."], [14, "🦉", "Competition owl", "Sharp eyes, even in thick fog."], [8, "🐈", "Watchful cat", "Nice eye! A bit more practice and you’ll see through walls."], [0, "🦔", "Dreamy hedgehog", "Your eyes were probably elsewhere… on a nice dashboard?"]] }
  };
  const getBest = () => { try { return +localStorage.getItem(KEY) || 0; } catch (e) { return 0; } };
  const setBest = (v) => { try { localStorage.setItem(KEY, String(v)); } catch (e) {} };

  let state, level, left, deadline, tick, grid, odd, pair, isRec;
  function reset() { state = "intro"; level = 0; left = START; clearInterval(tick); }
  // La grille prend une case de plus tous les 2 niveaux (jusqu'à 9x9)
  function size() { return Math.min(3 + Math.floor(level / 2), 9); }
  // Le temps gagné diminue avec les niveaux : +2 s, puis +1 s, puis +0,5 s
  function bonus() { return level < 6 ? 2 : level < 12 ? 1 : 0.5; }
  function build() {
    // On pioche parmi les 3 paires qui correspondent au niveau : elles sont de plus en plus proches
    const top = Math.min(PAIRS.length, 3 + level);
    const lvlPairs = PAIRS.slice(Math.max(0, top - 3), top);
    const n = size();
    pair = lvlPairs[Math.floor(Math.random() * lvlPairs.length)];
    if (Math.random() < 0.5) pair = [pair[1], pair[0]];
    odd = Math.floor(Math.random() * n * n);
    grid = n;
  }
  function start() {
    state = "play"; level = 0; left = START; isRec = false; build();
    deadline = performance.now() + left * 1000;
    clearInterval(tick);
    tick = setInterval(() => {
      left = Math.max(0, (deadline - performance.now()) / 1000);
      const b = root.querySelector(".lx-time i"), s = root.querySelector("[data-left]");
      if (b) b.style.width = (Math.min(left, START) / START) * 100 + "%";
      if (s) s.textContent = Math.ceil(left);
      if (left <= 0) end();
    }, 100);
    render();
  }
  function end() {
    clearInterval(tick); state = "end";
    const b = getBest(); if (level > b) { setBest(level); isRec = b > 0; }
    render();
  }
  function pick(k) {
    if (state !== "play") return;
    if (k === odd) {
      level++; deadline += bonus() * 1000; build(); render();
      const g = root.querySelector(".lx-grid"); if (g) { g.classList.remove("is-hit"); void g.offsetWidth; g.classList.add("is-hit"); }
    } else {
      deadline -= MALUS * 1000;
      const c = root.querySelector(`[data-k="${k}"]`); if (c) { c.classList.remove("is-ko"); void c.offsetWidth; c.classList.add("is-ko"); }
      const m = root.querySelector("[data-msg]"); if (m) { m.textContent = T[lang()].wrong; m.classList.add("is-ko"); }
    }
  }
  function render() {
    const t = T[lang()], best = getBest();
    if (state === "intro") {
      root.innerHTML = `<div class="pl-box lx lx--intro">
          <span class="fn-end__emo" aria-hidden="true">🔍</span>
          <p class="lx-lead">${esc(t.intro)}</p>
          <div class="lx-demo" aria-hidden="true"><span>🙂</span><span>🙂</span><span>🙂</span><span>🙃</span><span>🙂</span><span>🙂</span></div>
          <div class="pl-actions"><button type="button" class="pl-btn" data-start>${esc(t.start)}</button></div>
          ${best ? `<p class="qz-n">${esc(t.best)} : ${best}</p>` : ""}</div>`;
      root.querySelector("[data-start]").focus({ preventScroll: true });
      return;
    }
    if (state === "end") {
      const [, emo, name, txt] = t.ranks.find(([min]) => level >= min);
      root.innerHTML = `<div class="pl-box fn-end lx">
          <span class="fn-end__emo" aria-hidden="true">${emo}</span>
          <p class="qz-n">${esc(t.res(level))} · ${esc(t.best)} : ${Math.max(best, level)}${isRec ? ` · ${esc(t.rec)}` : ""}</p>
          <h2>${esc(name)}</h2><p>${esc(txt)}</p>
          <div class="pl-actions"><button type="button" class="pl-btn" data-start>${esc(t.again)}</button><a class="pl-btn pl-btn--ghost" href="bonus.html">${esc(t.more)}</a></div></div>`;
      root.querySelector("[data-start]").focus({ preventScroll: true });
      return;
    }
    const n = grid;
    root.innerHTML = `<div class="pl-box lx">
        <p class="qz-n">${esc(t.level)} ${level + 1} · ${esc(t.time)} : <b data-left>${Math.ceil(left)}</b> s${best ? ` · ${esc(t.best)} : ${best}` : ""}</p>
        <div class="lx-time" aria-hidden="true"><i style="width:${(Math.min(left, START) / START) * 100}%"></i></div>
        <div class="lx-wrap"><div class="lx-grid" style="--n:${n}">${Array.from({ length: n * n }, (_, k) => `<button type="button" data-k="${k}" aria-label="${esc(t.cell)} ${k + 1}">${k === odd ? pair[1] : pair[0]}</button>`).join("")}</div></div>
        <p class="pl-msg lx-msg" data-msg aria-live="polite"></p>
      </div>`;
  }
  root.addEventListener("pointerdown", (e) => {
    const b = e.target.closest("[data-k]"); if (!b || e.button > 0) return;
    e.preventDefault(); pick(+b.dataset.k);
  });
  root.addEventListener("keydown", (e) => { const b = e.target.closest("[data-k]"); if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); if (!e.repeat) pick(+b.dataset.k); } });
  root.addEventListener("click", (e) => { if (e.target.closest("[data-start]")) start(); });
  // Onglet caché : le chrono se met en pause
  let pausedLeft = null;
  document.addEventListener("visibilitychange", () => {
    if (state !== "play") return;
    if (document.hidden) { pausedLeft = left; clearInterval(tick); }
    else if (pausedLeft != null) { const l0 = pausedLeft; pausedLeft = null; const lv = level; start(); level = lv; deadline = performance.now() + l0 * 1000; build(); render(); }
  });
  document.addEventListener("pg:lang", render);
  reset();
  render();
})();
