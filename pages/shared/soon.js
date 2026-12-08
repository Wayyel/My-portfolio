// Écran "bientôt disponible" pour les pages pas encore prêtes.
(function () {
  "use strict";
  const root = document.querySelector("[data-soon]");
  if (!root) return;
  const lang = () => (window.PG && window.PG.lang()) || "fr";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = (fr, en) => ({ fr, en });
  const LINK = {
    story: ["storybook.html", L("Lire mon histoire", "Read the Storybook")],
    cv: ["cv-interactif.html", L("Voir le CV interactif", "See the interactive CV")],
    note: ["envoyer-note.html", L("Envoyer une note", "Send a note")]
  };
  const PAGES = {
    bd: { img: "palette", badge: L("En préparation", "Coming soon"),
      title: L("Ça se dessine…", "It’s being drawn…"),
      text: L("La bande dessinée est en cours de création. Stay tuned !", "The comic is in the works. Stay tuned!"),
      links: [] },
    login: { img: "key", badge: L("Accès libre", "Open access"),
      title: L("Pas besoin de compte", "No account needed"),
      text: L("Tout le portfolio est en accès libre : CV, projets, compétences et jeux, sans inscription. Un espace personnel arrivera peut-être plus tard.",
        "The whole portfolio is open: CV, projects, skills and games, no sign-up. A personal space may come later."),
      links: ["cv", "note"] }
  };
  const P = PAGES[root.dataset.soon] || PAGES.bd;
  function render() {
    const l = lang(), T = (v) => v[l] || v.fr;
    root.innerHTML = `<div class="sn-card">
        <img class="sn-img" src="shared/img/${P.img}.webp" alt="" width="160" height="160">
        <span class="sn-badge">${esc(T(P.badge))}</span>
        <h2>${esc(T(P.title))}</h2>
        <p>${esc(T(P.text))}</p>
        ${P.links.length ? `<div class="sn-links">` : ""}${P.links.map((k, i) => `<a class="sn-btn${i ? " sn-btn--ghost" : ""}" href="${LINK[k][0]}">${esc(T(LINK[k][1]))}${i ? "" : " →"}</a>`).join("")}${P.links.length ? "</div>" : ""}
      </div>`;
  }
  document.addEventListener("pg:lang", render);
  render();
})();
