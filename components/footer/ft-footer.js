// Footer : traductions. Suit la langue du header (hd:lang).
(function () {
  "use strict";
  const I18N = {
    fr: { made: "Réalisé avec soin", privacy: "Politique de confidentialité", social: "Réseaux sociaux", email: "E-mail", open: "ouvre un nouvel onglet" },
    en: { made: "Crafted with care", privacy: "Privacy policy", social: "Social networks", email: "Email", open: "opens in a new tab" }
  };

  document.querySelectorAll("[data-ft-footer]").forEach((ft) => {
    const made = ft.querySelector(".ft-made__label");
    const privacy = ft.querySelector(".ft-link");
    const list = ft.querySelector(".ft-social");
    const icons = [...ft.querySelectorAll(".ft-ico")];

    function setLang(code) {
      const t = I18N[code] || I18N[(code || "").slice(0, 2)] || I18N.fr;
      made.textContent = t.made;
      privacy.textContent = t.privacy;
      list.setAttribute("aria-label", t.social);
      icons.forEach((a) => {
        const name = a.dataset.net === "email" ? t.email : a.dataset.name;
        a.dataset.label = name;   // info-bulle
        const ext = a.target === "_blank" ? " (" + t.open + ")" : "";
        a.setAttribute("aria-label", name + ext);
      });
    }
    setLang(document.documentElement.lang || "fr");
    document.addEventListener("hd:lang", (e) => setLang(e.detail.lang));   // suit le header
    window.FT = window.FT || {};
    window.FT.setLang = setLang;
  });
})();
