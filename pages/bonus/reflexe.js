// Réflexes de ninja : cliquer dès que ça passe au vert (5 essais).
// Cliquer trop tôt = faux départ.
(function () {
  "use strict";
  const root = document.querySelector("[data-play]");
  if (!root) return;
  const lang = () => (window.PG && window.PG.lang()) || "fr";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const KEY = "fun-reflex-best", TRIES = 5;
  const T = {
    fr: { intro: "Quand la zone devient verte, cliquez (ou touchez) le plus vite possible. 5 essais. Pas de triche, le ninja vous regarde.", start: "Toucher pour commencer", wait: "Attendez le vert…", go: "MAINTENANT !", early: "Trop tôt ! Même un chat attend mieux que ça. Touchez pour réessayer.", got: (ms) => `${ms} ms ! Touchez pour l’essai suivant.`, try: "Essai", avg: "Moyenne", best: "Record", again: "Rejouer", more: "Autres jeux",
      ranks: [[200, "🥷", "Ninja légendaire", "Vous avez cliqué avant que l’écran ne le sache."], [260, "🐆", "Guépard caféiné", "Rapide, nerveux, redoutable."], [330, "🦊", "Renard bien réveillé", "Réflexes au top, bravo."], [430, "🐼", "Panda détendu", "Correct… entre deux siestes."], [1e9, "🐢", "Tortue philosophe", "Rien ne sert de courir. Mais quand même."]] },
    en: { intro: "When the area turns green, click (or tap) as fast as you can. 5 tries. No cheating, the ninja is watching.", start: "Tap to start", wait: "Wait for green…", go: "NOW!", early: "Too early! Even a cat waits better than that. Tap to retry.", got: (ms) => `${ms} ms! Tap for the next try.`, try: "Try", avg: "Average", best: "Best", again: "Play again", more: "More games",
      ranks: [[200, "🥷", "Legendary ninja", "You clicked before the screen even knew."], [260, "🐆", "Caffeinated cheetah", "Fast, twitchy, formidable."], [330, "🦊", "Wide-awake fox", "Top reflexes, well done."], [430, "🐼", "Chilled panda", "Not bad… between two naps."], [1e9, "🐢", "Philosopher turtle", "Slow and steady. Very slow."]] }
  };
  const getBest = () => { try { return +localStorage.getItem(KEY) || 0; } catch (e) { return 0; } };
  let state = "idle", times = [], timer = 0, t0 = 0, last = 0;

  function render() {
    const t = T[lang()] || T.fr, best = getBest();
    if (state === "end") {
      const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
      const [, emo, name, txt] = t.ranks.find(([max]) => avg < max);
      root.innerHTML = `<div class="pl-box fn-end">
          <span class="fn-end__emo" aria-hidden="true">${emo}</span>
          <p class="qz-n">${esc(t.avg)} : ${avg} ms · ${esc(t.best)} : ${best} ms</p><h2>${esc(name)}</h2><p>${esc(txt)}</p>
          <div class="pl-actions"><button type="button" class="pl-btn" data-again>${esc(t.again)}</button><a class="pl-btn pl-btn--ghost" href="bonus.html">${esc(t.more)}</a></div></div>`;
      root.querySelector("[data-again]").focus({ preventScroll: true });
      return;
    }
    const label = { idle: t.start, wait: t.wait, go: t.go, early: t.early, got: t.got(last) }[state];
    root.innerHTML = `<div class="pl-box rf">
        <p class="pl-intro"><img src="bonus/img/ninja.webp" alt="" width="40" height="40">${esc(t.intro)}</p>
        <div class="pl-stats"><span class="pl-stat">${esc(t.try)} ${Math.min(times.length + 1, TRIES)} / ${TRIES}</span>${times.map((x) => `<span class="pl-stat">${x} ms</span>`).join("")}${best ? `<span class="pl-stat">🏆 ${esc(t.best)} : ${best} ms</span>` : ""}</div>
        <button type="button" class="rf-zone" data-state="${state}" aria-live="assertive"><span>${esc(label)}</span></button>
      </div>`;
    if (state !== "idle") root.querySelector(".rf-zone").focus({ preventScroll: true });
  }
  function arm() { state = "wait"; render(); clearTimeout(timer); timer = setTimeout(() => { state = "go"; t0 = performance.now(); render(); }, 1300 + Math.random() * 2700); }
  function hit() {
    if (state === "idle" || state === "early" || state === "got") { arm(); return; }
    if (state === "wait") { clearTimeout(timer); state = "early"; render(); return; }
    if (state === "go") {
      last = Math.round(performance.now() - t0);
      // Moins de 100 ms : impossible pour un humain, c'est un clic anticipé -> faux départ
      if (last < 100) { state = "early"; render(); return; }
      times.push(last);
      if (times.length >= TRIES) {
        const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length), best = getBest();
        if (!best || avg < best) try { localStorage.setItem(KEY, String(avg)); } catch (e) { /* Stockage indisponible */ }
        state = "end";
      } else state = "got";
      render();
    }
  }
  // Pointerdown : plus réactif que click (pas de délai tactile)
  root.addEventListener("pointerdown", (e) => { if (e.button === 0 && e.target.closest(".rf-zone")) { e.preventDefault(); hit(); } });
  // Touche maintenue enfoncée (répétition) : ignorée, sinon on pourrait "mitrailler"
  root.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && e.target.closest(".rf-zone")) { e.preventDefault(); if (!e.repeat) hit(); } });
  // Onglet caché pendant l'attente : l'essai est annulé (sinon le temps mesuré serait faux)
  document.addEventListener("visibilitychange", () => { if (document.hidden && (state === "wait" || state === "go")) { clearTimeout(timer); state = "idle"; render(); } });
  root.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { clearTimeout(timer); times = []; state = "idle"; render(); } });
  document.addEventListener("pg:lang", render);
  render();
})();
