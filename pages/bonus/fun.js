// Moteur des jeux à questions.
// 6 questions tirées sur 10, 20 s chacune, bonus si on répond vite.
// Clavier : 1-4 ou A-D pour répondre, Entrée pour continuer.
(function () {
  "use strict";
  const root = document.querySelector("[data-play]");
  const KEY = root && root.dataset.game, G = KEY && window.FUN && window.FUN[KEY];
  if (!G) return;
  const lang = () => (window.PG && window.PG.lang()) || "fr";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tr = (v, l) => (v && typeof v === "object" ? v[l] || v.fr : v);
  const T = {
    fr: { q: "Question", next: "Suivante", see: "Voir le résultat", ok: "Bien vu !", ko: "Raté !", late: "Temps écoulé !", score: "Score", pts: "points", best: "Record", rec: "Nouveau record !", streak: "série", again: "Rejouer", more: "Autres jeux", share: "Partager", copied: "Copié !", shareTxt: (n, s, N, p) => `J’ai fait ${s}/${N} (${p} points) au jeu « ${n} » sur le portfolio de Wael DHIFAOUI. À vous !` },
    en: { q: "Question", next: "Next", see: "See the result", ok: "Nailed it!", ko: "Missed!", late: "Time’s up!", score: "Score", pts: "points", best: "Best", rec: "New record!", streak: "streak", again: "Play again", more: "More games", share: "Share", copied: "Copied!", shareTxt: (n, s, N, p) => `I scored ${s}/${N} (${p} points) on “${n}” on Wael DHIFAOUI’s portfolio. Your turn!` }
  };
  const TIME = 20, STORE = "fun-best-" + KEY;
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const getBest = () => { try { return +localStorage.getItem(STORE) || 0; } catch (e) { return 0; } };
  const setBest = (v) => { try { localStorage.setItem(STORE, String(v)); } catch (e) {} };

  // Une partie : questions mélangées, et pour chacune les réponses mélangées (sauf vrai / faux, toujours dans l'ordre)
  let Q, N, i, score, points, streak, picked, gain, left, timer, t0, record;
  function newGame() {
    Q = shuffle(G.items).slice(0, G.pick || 6).map((it) => {
      const order = G.tf ? it.opts.map((_, k) => k) : shuffle(it.opts.map((_, k) => k));
      return { ...it, opts: order.map((k) => it.opts[k]), a: order.indexOf(it.a) };
    });
    N = Q.length; i = 0; score = 0; points = 0; streak = 0; picked = null; record = false;
    start();
  }
  function start() {
    clearInterval(timer); left = TIME; t0 = Date.now();
    timer = setInterval(() => {
      left = Math.max(0, TIME - (Date.now() - t0) / 1000);
      const bar = root.querySelector(".fn-timer i"); if (bar) bar.style.width = (left / TIME * 100) + "%";
      if (left <= 0) answer(-1);
    }, 100);
  }
  function answer(k) {
    if (picked != null) return;
    clearInterval(timer);
    picked = k; gain = 0;
    if (k === Q[i].a) { score++; streak++; gain = 100 + Math.round(left / TIME * 50) + (streak >= 3 ? 25 : 0); points += gain; }
    else streak = 0;
    render();
    if (k !== Q[i].a) { const b = root.querySelector(".pl-box"); if (b) b.classList.add("pl-shake"); }
  }
  function next() {
    if (picked == null) return;
    i++; picked = null;
    if (i >= N) { const b = getBest(); if (points > b) { setBest(points); record = b > 0; } render(); return; }
    start(); render();
  }

  function endScreen(l, t) {
    const msg = G.end.find(([min]) => score >= min)[1];
    return `<div class="pl-box fn-end">
        <img src="bonus/img/${score === N ? "trophy" : "party"}.webp" alt="" width="72" height="72">
        <h2>${esc(t.score)} : ${score} / ${N}</h2>
        <p class="fn-pts"><b>${points}</b> ${esc(t.pts)} · ${esc(t.best)} : ${getBest()}${record ? ` <span class="fn-rec">${esc(t.rec)}</span>` : ""}</p>
        <p>${esc(tr(msg, l))}</p>
        <div class="pl-actions"><button type="button" class="pl-btn" data-again>${esc(t.again)}</button><button type="button" class="pl-btn pl-btn--ghost" data-share>${esc(t.share)}</button><a class="pl-btn pl-btn--ghost" href="bonus.html">${esc(t.more)}</a></div></div>`;
  }
  function render() {
    const l = lang(), t = T[l] || T.fr;
    if (i >= N) { root.innerHTML = endScreen(l, t); const b = root.querySelector("[data-again]"); if (b) b.focus({ preventScroll: true }); return; }
    const it = Q[i], done = picked != null;
    const cls = (k) => !done ? "" : k === it.a ? "is-ok" : k === picked ? "is-ko" : "";
    const feedback = !done ? "" : `<b>${esc(picked === it.a ? `${t.ok} +${gain}` : picked === -1 ? t.late : t.ko)}</b> ${esc(tr(it.e, l))}`;
    const label = (o) => tr(o.t || o, l);
    root.innerHTML = `<div class="pl-box fn"><div class="fn-in">
        <p class="pl-intro"><img src="bonus/img/${G.img}.webp" alt="" width="40" height="40">${esc(tr(G.intro, l))}</p>
        <div class="qz-bar"><i style="--p:${(i / N) * 100}%"></i></div>
        <p class="qz-n">${esc(t.q)} ${i + 1} / ${N} · ${points} ${esc(t.pts)}${streak >= 2 ? ` · 🔥 ${esc(t.streak)} ×${streak}` : ""}</p>
        <div class="fn-timer${done ? " is-done" : ""}" aria-hidden="true"><i style="width:${done ? 0 : (left / TIME) * 100}%"></i></div>
        ${it.svg ? `<div class="fn-chartbox">${it.svg}</div>` : ""}
        ${it.big ? `<p class="fn-big" aria-label="${esc(tr(it.big, l))}">${esc(tr(it.big, l))}</p>` : ""}
        ${it.q ? `<p class="qz-q">${esc(tr(it.q, l))}</p>` : ""}
        <div class="fn-opts${G.code ? " fn-opts--code" : ""}${G.tf ? " fn-opts--tf" : ""}">${it.opts.map((o, k) => `<button type="button" data-k="${k}" class="${cls(k)}${/^\P{L}{1,4}$/u.test(label(o)) && !/\d/.test(label(o)) ? " is-emo" : ""}"${done ? " disabled" : ""}><kbd aria-hidden="true">${k + 1}</kbd>${esc(label(o))}</button>`).join("")}</div>
        <p class="qz-exp" role="status">${feedback}</p>
        ${done ? `<button type="button" class="pl-btn fn-next" data-next>${esc(i === N - 1 ? t.see : t.next)} →</button>` : ""}
      </div></div>`;
    fit();
    const nx = root.querySelector("[data-next]"); if (nx) nx.focus({ preventScroll: true });
  }
  // Tout tient dans le cadre, sans défilement : si une question est trop longue (graphique, petit écran),
  // son contenu est réduit pas à pas juste ce qu'il faut
  function fit() {
    const box = root.querySelector(".pl-box"), inn = box && box.querySelector(".fn-in"); if (!inn) return;
    for (let z = 1; z >= 0.6; z -= 0.04) {
      inn.style.zoom = z < 1 ? z.toFixed(2) : "";
      if (box.scrollHeight <= box.clientHeight + 1) break;
    }
  }
  addEventListener("resize", fit);
  async function share() {
    const l = lang(), t = T[l] || T.fr, name = document.querySelector("[data-pg-title]") ? document.querySelector("[data-pg-title]").textContent : document.title;
    const text = t.shareTxt(name, score, N, points), url = location.href.split("#")[0];
    try { if (navigator.share) { await navigator.share({ text, url }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(text + " " + url); const b = root.querySelector("[data-share]"); if (b) b.textContent = t.copied; } catch (e) {}
  }
  root.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-k]");
    if (b) { answer(+b.dataset.k); return; }
    if (ev.target.closest("[data-next]")) { next(); return; }
    if (ev.target.closest("[data-again]")) { newGame(); render(); return; }
    if (ev.target.closest("[data-share]")) share();
  });
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest("input,textarea,select,[role=listbox]")) return;
    if (i < N && picked == null) {
      const k = "1234".indexOf(e.key) >= 0 ? +e.key - 1 : "abcd".indexOf(e.key.toLowerCase());
      if (k >= 0 && k < Q[i].opts.length) { e.preventDefault(); answer(k); }
    } else if (e.key === "Enter" && i < N && picked != null && !e.target.closest("button")) { e.preventDefault(); next(); }
  });
  // Onglet caché (appel, autre application) : le chrono se met en pause
  let hiddenLeft = null;
  document.addEventListener("visibilitychange", () => {
    if (i >= N || picked != null) return;
    if (document.hidden) { hiddenLeft = left; clearInterval(timer); }
    else if (hiddenLeft != null) { const l0 = hiddenLeft; hiddenLeft = null; start(); t0 = Date.now() - (TIME - l0) * 1000; }
  });
  document.addEventListener("pg:lang", render);
  newGame();
  render();
})();
