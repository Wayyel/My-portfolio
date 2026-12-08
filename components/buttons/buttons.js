// Boutons de l'accueil : traduit les titres quand la langue change (event hd:lang).
(function () {
  "use strict";
  const TEXT = {"cv": {"fr": ["CV interactif", "Parcours & expériences"], "en": ["Interactive CV", "Background & experience"]}, "cp": {"fr": ["Compétences", "Outils & savoir-faire"], "en": ["Skills", "Tools & know-how"]}, "sb": {"fr": ["Mon histoire", "Histoires illustrées"], "en": ["Storybook", "Illustrated stories"]}, "bd": {"fr": ["Bande dessinée", "Planches & récits"], "en": ["Comics", "Pages & stories"]}, "sn": {"fr": ["Envoyer une note", "Écris-moi un mot"], "en": ["Send a note", "Drop me a line"]}, "bonus": {"fr": ["Bonus", "Petits jeux"], "en": ["Bonus", "Mini games"]}};
  const btns = [...document.querySelectorAll("[data-nb]")];
  function setLang(code) {
    btns.forEach((b) => {
      const T = TEXT[b.dataset.nb], t = T[code] || T[(code || "").slice(0, 2)] || T.fr;
      b.querySelector(".nb__title").textContent = t[0];
      b.querySelector(".nb__sub").textContent = t[1];
      b.setAttribute("aria-label", t[0] + " — " + t[1]);
    });
  }
  setLang(document.documentElement.lang || "fr");
  document.addEventListener("hd:lang", (e) => setLang(e.detail.lang));
})();
