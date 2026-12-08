// Header : menu des langues (fr / en) et statut de disponibilité.
// Quand la langue change, on envoie l'event hd:lang aux autres composants.
(function () {
  "use strict";
  const STORE = "hd-lang";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Textes du header - ajoute tes langues ici
  const I18N = {
    fr: { available: "Disponible", availableShort: "Disponible", busy: "Indisponible pour le moment", busyShort: "Indisponible", login: "Connexion", lang: "Langue", nav: "Compte et langue" },
    en: { available: "Available", availableShort: "Available", busy: "Currently unavailable", busyShort: "Unavailable", login: "Log in", lang: "Language", nav: "Account and language" },
  };

  // Langue de la visite (sessionStorage) : partagée avec toutes les pages ; nouvelle visite -> français
  const read = () => { try { return sessionStorage.getItem(STORE); } catch (_) { return null; } };
  const save = (v) => { try { sessionStorage.setItem(STORE, v); localStorage.setItem(STORE, v); } catch (_) {} };

  document.querySelectorAll("[data-hd-header]").forEach((hd) => {
    const lang = hd.querySelector(".hd-lang");
    const btn = lang.querySelector(".hd-lang__btn");
    const menu = lang.querySelector(".hd-menu");
    const opts = [...menu.querySelectorAll(".hd-opt")];
    const codeSlot = btn.querySelector(".hd-code");
    let active = 0;

    // Changement de texte en douceur : fondu bref, jamais de saut brutal
    const swapText = (el, text, animate) => {
      if (el.textContent === text) return;
      if (!animate || reduce) { el.textContent = text; return; }
      el.classList.add("is-swapping");
      setTimeout(() => { el.textContent = text; el.classList.remove("is-swapping"); }, 140);
    };
    function render(code, animate) {
      const t = I18N[code] || I18N.fr;
      const busy = hd.dataset.status === "busy";
      swapText(hd.querySelector(".hd-avail__long"), busy ? t.busy : t.available, animate);
      swapText(hd.querySelector(".hd-avail__short"), busy ? t.busyShort : t.availableShort, animate);
      hd.querySelector(".hd-actions").setAttribute("aria-label", t.nav);
      const cur = opts.find((o) => o.dataset.lang === code) || opts[0];
      opts.forEach((o) => o.setAttribute("aria-selected", String(o === cur)));
      codeSlot.textContent = code.toUpperCase();
      btn.setAttribute("aria-label", t.lang + " : " + cur.querySelector(".hd-opt__name").textContent);
      menu.setAttribute("aria-label", t.lang);
    }
    function setLang(code, emit) {
      if (code !== "fr" && code !== "en") code = "fr";   // site en français et en anglais uniquement
      hd.dataset.lang = code;
      document.documentElement.lang = code;
      render(code, emit);
      save(code);
      if (emit) hd.dispatchEvent(new CustomEvent("hd:lang", { bubbles: true, detail: { lang: code } }));
    }
    function focusOpt(i) {
      active = (i + opts.length) % opts.length;
      opts.forEach((o, k) => o.classList.toggle("is-active", k === active));
      opts[active].scrollIntoView({ block: "nearest" });
      menu.setAttribute("aria-activedescendant", opts[active].id);
    }
    function open() {
      if (lang.classList.contains("is-open")) return;
      lang.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
      focusOpt(Math.max(0, opts.findIndex((o) => o.getAttribute("aria-selected") === "true")));
      menu.focus({ preventScroll: true });
      document.addEventListener("pointerdown", outside, true);
    }
    function close(refocus) {
      if (!lang.classList.contains("is-open")) return;
      lang.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", outside, true);
      if (refocus) btn.focus({ preventScroll: true });
    }
    const outside = (e) => { if (!lang.contains(e.target)) close(false); };
    const choose = (i, pointer) => { setLang(opts[i].dataset.lang, true); if (pointer) btn.dataset.pointer = ""; close(true); };

    btn.addEventListener("click", () => (lang.classList.contains("is-open") ? close(true) : open()));
    btn.addEventListener("pointerdown", () => { btn.dataset.pointer = ""; });
    btn.addEventListener("keydown", (e) => {
      delete btn.dataset.pointer;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
    });
    menu.addEventListener("keydown", (e) => {
      const k = e.key;
      delete btn.dataset.pointer;
      if (k === "ArrowDown") { e.preventDefault(); focusOpt(active + 1); }
      else if (k === "ArrowUp") { e.preventDefault(); focusOpt(active - 1); }
      else if (k === "Home") { e.preventDefault(); focusOpt(0); }
      else if (k === "End") { e.preventDefault(); focusOpt(opts.length - 1); }
      else if (k === "Enter" || k === " ") { e.preventDefault(); choose(active); }
      else if (k === "Escape") { e.preventDefault(); close(true); }
      else if (k === "Tab") close(false);
      else if (k.length === 1 && /\S/.test(k)) {   // recherche au clavier : "e" -> English, Español...
        const q = k.toLocaleLowerCase();
        for (let n = 1; n <= opts.length; n++) {
          const i = (active + n) % opts.length;
          const name = opts[i].querySelector(".hd-opt__name").textContent.toLocaleLowerCase();
          if (name.startsWith(q) || opts[i].dataset.lang.startsWith(q)) { focusOpt(i); break; }
        }
      }
    });
    opts.forEach((o, i) => {
      o.addEventListener("pointermove", () => focusOpt(i));
      o.addEventListener("click", () => choose(i, true));
    });


    // API minimale : window.HD.setStatus("busy" | "available"), window.HD.setLang("en")
    window.HD = window.HD || {};
    window.HD.setStatus = (s) => { hd.dataset.status = s === "busy" ? "busy" : "available"; render(hd.dataset.lang, true); };
    window.HD.setLang = (c) => setLang(c, true);

    setLang(read() || "fr", false);   // à l'ouverture du site : français ; ensuite, la langue choisie pendant la visite
  });
})();
