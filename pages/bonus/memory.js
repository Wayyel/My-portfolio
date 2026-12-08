// Mémoire des outils : retrouver les paires.
// 6 paires, on compte les coups et le temps. Record dans le localStorage.
(function () {
  "use strict";
  const root = document.querySelector("[data-memory]");
  if (!root) return;
  const lang = () => (window.PG && window.PG.lang()) || "fr";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const KEY = "fun-memory-best";
  const TOOLS = [["📊", "Power BI"], ["🐍", "Python"], ["🗄️", "SQL"], ["📗", "Excel"], ["⚙️", "Power Automate"], ["❄️", "Snowflake"]];
  const T = {
    fr: { intro: "Retournez les cartes deux par deux et retrouvez les paires d’outils. Le moins de coups possible !", moves: "Coups", time: "Temps", best: "Record", win: "Bravo ! Toutes les paires trouvées.", res: (m, s) => `${m} coups en ${s} s`, rec: "Nouveau record !", again: "Rejouer", more: "Autres jeux", card: "Carte cachée" },
    en: { intro: "Flip the cards two at a time and find the pairs of tools. As few moves as possible!", moves: "Moves", time: "Time", best: "Best", win: "Well done! All pairs found.", res: (m, s) => `${m} moves in ${s} s`, rec: "New record!", again: "Play again", more: "More games", card: "Hidden card" }
  };
  const getBest = () => { try { return +localStorage.getItem(KEY) || 0; } catch (e) { return 0; } };
  const setBest = (v) => { try { localStorage.setItem(KEY, String(v)); } catch (e) {} };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  let cards, open, moves, found, t0, secs, tick, lock, record, flipBack;
  function newGame() {
    cards = shuffle([...TOOLS.keys(), ...TOOLS.keys()]).map((id) => ({ id, up: false, ok: false }));
    open = []; moves = 0; found = 0; t0 = 0; secs = 0; lock = false; record = false;
    clearInterval(tick); clearTimeout(flipBack);
  }
  function render() {
    const t = T[lang()] || T.fr, best = getBest();
    if (found === TOOLS.length) {
      root.innerHTML = `<div class="pl-box fn-end">
          <img src="bonus/img/trophy.webp" alt="" width="72" height="72">
          <h2>${esc(t.win)}</h2>
          <p class="fn-pts"><b>${esc(t.res(moves, secs))}</b> · ${esc(t.best)} : ${best}${record ? ` <span class="fn-rec">${esc(t.rec)}</span>` : ""}</p>
          <div class="pl-actions"><button type="button" class="pl-btn" data-again>${esc(t.again)}</button><a class="pl-btn pl-btn--ghost" href="bonus.html">${esc(t.more)}</a></div></div>`;
      root.querySelector("[data-again]").focus({ preventScroll: true });
      return;
    }
    root.innerHTML = `<div class="pl-box mm">
        <p class="pl-intro"><img src="bonus/img/party.webp" alt="" width="40" height="40">${esc(t.intro)}</p>
        <p class="qz-n">${esc(t.moves)} : <b data-mv>${moves}</b> · ${esc(t.time)} : <b data-tm>${secs}</b> s${best ? ` · ${esc(t.best)} : ${best}` : ""}</p>
        <div class="mm-grid">${cards.map((c, k) => {
          const [emo, name] = TOOLS[c.id], shown = c.up || c.ok;
          return `<button type="button" class="mm-card${shown ? " is-up" : ""}${c.ok ? " is-ok" : ""}" data-c="${k}" aria-label="${esc(shown ? name : t.card)}"${c.ok ? " disabled" : ""}>
              <span class="mm-back" aria-hidden="true">?</span><span class="mm-face" aria-hidden="true"><b>${emo}</b><small>${esc(name)}</small></span></button>`;
        }).join("")}</div>
      </div>`;
  }
  function flip(k) {
    const c = cards[k];
    if (lock || c.up || c.ok) return;
    if (!t0) { t0 = Date.now(); tick = setInterval(() => { secs = Math.round((Date.now() - t0) / 1000); const el = root.querySelector("[data-tm]"); if (el) el.textContent = secs; }, 500); }
    c.up = true; open.push(k);
    if (open.length === 2) {
      moves++;
      const [a, b] = open.map((x) => cards[x]);
      if (a.id === b.id) { a.ok = b.ok = true; found++; open = []; }
      else { lock = true; flipBack = setTimeout(() => { a.up = b.up = false; open = []; lock = false; render(); }, 800); }
    }
    if (found === TOOLS.length) {
      clearInterval(tick); secs = Math.round((Date.now() - t0) / 1000);
      const best = getBest(); if (!best || moves < best) { setBest(moves); record = !!best; }
    }
    render();
    const again = root.querySelector(`[data-c="${k}"]`); if (again && !again.disabled) again.focus({ preventScroll: true });
  }
  root.addEventListener("click", (e) => {
    const c = e.target.closest("[data-c]"); if (c) { flip(+c.dataset.c); return; }
    if (e.target.closest("[data-again]")) { newGame(); render(); }
  });
  document.addEventListener("pg:lang", render);
  newGame();
  render();
})();
