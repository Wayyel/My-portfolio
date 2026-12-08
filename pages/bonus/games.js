// Page Bonus : génère les boutons des jeux.
(function () {
  "use strict";
  const box = document.querySelector("[data-games]");
  if (!box) return;
  const lang = () => (window.PG && window.PG.lang()) || "fr";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = (fr, en) => ({ fr, en });
  const TYPE = {
    series: L("Suites", "Sequences"), riddle: L("Devinettes", "Riddles"),
    math: L("Casse-tête", "Brain teaser"), game: L("Réflexes", "Reflexes"),
    sql: L("Data · SQL", "Data · SQL"), chart: L("Data · graphiques", "Data · charts"),
    tf: L("Data · culture", "Data · trivia"), eye: L("Observation", "Observation"), music: L("Musique · mémoire", "Music · memory"), draw: L("Créatif", "Creative"), mem: L("Mémoire", "Memory")
  };
  const HEAD = L("Petits jeux", "Little games");
  const ITEMS = [
    { href: "suites-logiques.html", type: "series", img: "puzzle", t: L("Le génie des suites", "Sequence genius"),
      d: L("Qu’est-ce qui vient ensuite ?", "What comes next?") },
    { href: "devinettes.html", type: "riddle", img: "thinking", t: L("Devinettes à tiroirs", "Tricky riddles"),
      d: L("Six énigmes, chrono en marche.", "Six riddles, clock ticking.") },
    { href: "maths-piegees.html", type: "math", img: "abacus", t: L("Maths piégées", "Trick maths"),
      d: L("Faciles… en apparence.", "Easy… on the surface.") },
    { href: "reflexes.html", type: "game", img: "ninja", t: L("Réflexes de ninja", "Ninja reflexes"),
      d: L("Cliquez au vert, le plus vite possible.", "Click on green, as fast as you can.") },
    { href: "memoire-outils.html", type: "mem", img: "party", t: L("Mémoire des outils", "Tool memory"),
      d: L("Retrouvez les paires d’outils.", "Find the pairs of tools.") },
    { href: "dessine-la-tendance.html", type: "draw", img: "crystal", t: L("Dessine la tendance", "Draw the trend"),
      d: L("", "") },
    { href: "oeil-de-lynx.html", type: "eye", img: "question", t: L("Œil de lynx", "Lynx eye"), d: L("", "") },
    { href: "echo-des-couleurs.html", type: "music", img: "brain", t: L("Écho des couleurs", "Colour echo"), d: L("", "") }
  ];
  const COLORS = {"suites-logiques": ["#ffb020", "255,176,32", "#ffc95c"], "devinettes": ["#14e0b4", "20,224,180", "#19f0c8"], "maths-piegees": ["#0a8fff", "10,143,255", "#16e6ff"], "reflexes": ["#8a3dff", "138,61,255", "#b98cff"],
    "memoire-outils": ["#2aa8f0", "42,168,240", "#6cc8ff"], "dessine-la-tendance": ["#ff5a7a", "255,90,122", "#ff8aa0"], "oeil-de-lynx": ["#22c55e", "34,197,94", "#5ee08a"], "echo-des-couleurs": ["#6366f1", "99,102,241", "#9fa2ff"]};
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function render() {
    const l = lang();
    box.innerHTML = `<nav class="gm-grid" aria-label="${esc(HEAD[l])}">${ITEMS.map((it) => {
      const [c, rgb, ic] = COLORS[it.href.replace(".html", "")];
      return `<a class="nb gm" href="${it.href}" style="--c:${c};--c-rgb:${rgb};--ic:${ic}">
        <span class="nb__icon"><img src="bonus/img/${it.img}.webp" alt="" width="256" height="256"></span>
        <span class="nb__txt"><span class="gm__type">${esc(TYPE[it.type][l])}</span><span class="nb__title">${esc(it.t[l])}</span></span>
        <span class="nb__arrow">${ARROW}</span></a>`;
    }).join("")}</nav>`;
  }
  document.addEventListener("pg:lang", render);
  render();
})();
