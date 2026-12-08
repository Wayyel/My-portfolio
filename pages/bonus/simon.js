// Écho des couleurs : répéter la séquence, une note de plus à chaque manche.
// Le son est généré avec Web Audio (pas de fichier mp3).
(function () {
  "use strict";
  const root = document.querySelector("[data-simon]");
  if (!root) return;
  const lang = () => ((window.PG && window.PG.lang()) === "en" ? "en" : "fr");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const KEY = "fun-simon-best", SOUND = "fun-simon-sound";
  // Do, mi, sol, do aigu : un accord joyeux, impossible de faire une fausse note
  const PADS = [{ emo: "🍓", hz: 261.63 }, { emo: "🍋", hz: 329.63 }, { emo: "🫐", hz: 392.0 }, { emo: "🥝", hz: 523.25 }];
  const T = {
    fr: { intro: "Regardez et écoutez la séquence, puis rejouez-la dans le même ordre. Une note de plus à chaque manche !", start: "Jouer", watch: "Écoutez bien…", yours: "À vous !", good: "Bravo, on continue !", round: "Manche", best: "Record", sound: "Son", again: "Rejouer", more: "Autres jeux", rec: "Nouveau record !", res: (n) => `Séquence de ${n} note${n > 1 ? "s" : ""}`, pad: ["Fraise", "Citron", "Myrtille", "Kiwi"],
      ranks: [[12, "🎼", "Chef d’orchestre", "Une mémoire digne d’un disque dur. Le public est debout."], [8, "🎸", "Rock star", "Belle série ! Les tubes, vous les retenez à la première écoute."], [5, "🎹", "Musicien prometteur", "Joli début, le prochain concert sera le bon."], [0, "🐦", "Petit oiseau", "Vous chantez faux… mais avec enthousiasme. Une autre ?"]] },
    en: { intro: "Watch and listen to the sequence, then play it back in the same order. One more note every round!", start: "Play", watch: "Listen carefully…", yours: "Your turn!", good: "Well done, keep going!", round: "Round", best: "Best", sound: "Sound", again: "Play again", more: "More games", rec: "New record!", res: (n) => `Sequence of ${n} note${n > 1 ? "s" : ""}`, pad: ["Strawberry", "Lemon", "Blueberry", "Kiwi"],
      ranks: [[12, "🎼", "Conductor", "A memory like a hard drive. The crowd is on its feet."], [8, "🎸", "Rock star", "Great run! You remember a hit after one listen."], [5, "🎹", "Promising musician", "Nice start, the next gig will be the one."], [0, "🐦", "Little bird", "Slightly off-key… but full of enthusiasm. Another go?"]] }
  };
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, String(v)); } catch (e) {} };

  let ac = null;
  const soundOn = () => get(SOUND, "1") === "1";
  function beep(hz, ms, bad) {
    if (!soundOn()) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.type = bad ? "sawtooth" : "triangle"; o.frequency.value = bad ? 110 : hz;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + ms / 1000);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + ms / 1000 + 0.05);
    } catch (e) { /* Son indisponible : le jeu continue en silence */ }
  }

  let state = "intro", seq = [], pos = 0, timers = [], isRec = false, score = 0;
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clearAll = () => { timers.forEach(clearTimeout); timers = []; };
  function light(k, ms) {
    const b = root.querySelector(`[data-p="${k}"]`); if (!b) return;
    b.classList.add("is-lit"); beep(PADS[k].hz, ms);
    later(() => b.classList.remove("is-lit"), ms);
  }
  function playSeq() {
    state = "watch"; pos = 0; render();
    const speed = Math.max(260, 620 - seq.length * 30);
    seq.forEach((k, i) => later(() => light(k, speed * 0.75), 650 + i * speed));
    later(() => { state = "input"; render(); }, 650 + seq.length * speed);
  }
  function nextRound() { seq.push(Math.floor(Math.random() * 4)); playSeq(); }
  function start() { clearAll(); seq = []; score = 0; isRec = false; nextRound(); }
  function press(k) {
    if (state !== "input") return;
    if (k !== seq[pos]) {
      state = "end"; score = seq.length - 1; beep(0, 450, true);
      const b = +get(KEY, 0); if (score > b) { put(KEY, score); isRec = b > 0; }
      const box = root.querySelector(".pl-box"); if (box) box.classList.add("pl-shake");
      later(render, 500);
      return;
    }
    light(k, 220); pos++;
    if (pos === seq.length) { state = "good"; score = seq.length; setMsg(T[lang()].good); const pads = root.querySelector(".sm-pads"); if (pads) pads.classList.remove("is-input"); later(nextRound, 700); }
  }
  function setMsg(s) { const m = root.querySelector("[data-msg]"); if (m) m.textContent = s; }
  function render() {
    const t = T[lang()], best = +get(KEY, 0);
    const soundBtn = `<button type="button" class="sm-sound" data-sound aria-pressed="${soundOn()}" title="${esc(t.sound)}">${soundOn() ? "🔊" : "🔇"}</button>`;
    if (state === "end") {
      const [, emo, name, txt] = t.ranks.find(([min]) => score >= min);
      root.innerHTML = `<div class="pl-box fn-end sm">
          <span class="fn-end__emo" aria-hidden="true">${emo}</span>
          <p class="qz-n">${esc(t.res(score))} · ${esc(t.best)} : ${Math.max(best, score)}${isRec ? ` · ${esc(t.rec)}` : ""}</p>
          <h2>${esc(name)}</h2><p>${esc(txt)}</p>
          <div class="pl-actions"><button type="button" class="pl-btn" data-start>${esc(t.again)}</button><a class="pl-btn pl-btn--ghost" href="bonus.html">${esc(t.more)}</a></div></div>`;
      root.querySelector("[data-start]").focus({ preventScroll: true });
      return;
    }
    const msg = state === "intro" ? t.intro : state === "watch" ? t.watch : state === "input" ? t.yours : t.good;
    root.innerHTML = `<div class="pl-box sm">
        <div class="sm-top"><p class="qz-n">${state === "intro" ? (best ? `${esc(t.best)} : ${best}` : "&nbsp;") : `${esc(t.round)} ${seq.length}${best ? ` · ${esc(t.best)} : ${best}` : ""}`}</p>${soundBtn}</div>
        <p class="pl-msg sm-msg" data-msg aria-live="polite">${esc(msg)}</p>
        <div class="sm-pads${state === "input" ? " is-input" : ""}">${PADS.map((p, k) => `<button type="button" class="sm-pad sm-pad--${k}" data-p="${k}" aria-label="${esc(t.pad[k])}"${state === "input" ? "" : " tabindex=\"-1\""}><span aria-hidden="true">${p.emo}</span></button>`).join("")}</div>
        ${state === "intro" ? `<div class="pl-actions sm-actions"><button type="button" class="pl-btn" data-start>${esc(t.start)}</button></div>` : ""}
      </div>`;
    if (state === "intro") root.querySelector("[data-start]").focus({ preventScroll: true });
  }
  root.addEventListener("pointerdown", (e) => { const b = e.target.closest("[data-p]"); if (b && e.button === 0) { e.preventDefault(); press(+b.dataset.p); } });
  root.addEventListener("keydown", (e) => { const b = e.target.closest("[data-p]"); if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); if (!e.repeat) press(+b.dataset.p); } });
  root.addEventListener("click", (e) => {
    if (e.target.closest("[data-start]")) { start(); return; }
    if (e.target.closest("[data-sound]")) { put(SOUND, soundOn() ? "0" : "1"); const b = root.querySelector("[data-sound]"); b.textContent = soundOn() ? "🔊" : "🔇"; b.setAttribute("aria-pressed", soundOn()); }
  });
  // Touches 1-4 pour jouer au clavier
  document.addEventListener("keydown", (e) => { if (state === "input" && "1234".includes(e.key) && !e.repeat && !e.target.closest("input,textarea,select")) press(+e.key - 1); });
  // Onglet caché pendant la démonstration : on la rejoue au retour
  document.addEventListener("visibilitychange", () => { if (!document.hidden && state === "watch") { clearAll(); playSeq(); } });
  document.addEventListener("pg:lang", () => { if (state !== "watch") render(); });
  render();
})();
