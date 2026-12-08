// Hero : apparition au chargement, léger effet 3D à la souris,
// lampe qui change le thème et horloge sur le mur.
(function () {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;
  const THEME_KEY = "portfolio-theme";
  const SPRING = "linear(0, 0.0438, 0.1421, 0.2606, 0.3803, 0.4912, 0.5887, 0.6716, 0.7404, 0.7964, 0.8415, 0.8773, 0.9055, 0.9276, 0.9447, 0.9579, 0.9681, 0.9758, 0.9818, 0.9863, 0.9897, 0.9923, 0.9942, 0.9957, 0.9968, 0.9976, 0.9982, 0.9987, 1)";
  const readTheme = () => { try { return localStorage.getItem(THEME_KEY); } catch (_) { return null; } };
  const saveTheme = (v) => { try { localStorage.setItem(THEME_KEY, v); } catch (_) {} };
  const LAMP = {
    fr: ["Éteindre la lampe — mode clair", "Rallumer la lampe — mode sombre"],
    en: ["Turn off the lamp — light mode", "Turn the lamp back on — dark mode"]
  };
  const I18N = {
    fr: { role: "Analyste de données", text: "Faire parler les données est ma passion", sub: ["Des chiffres bruts aux décisions claires"], alt: "Bureau de nuit : un ordinateur portable affiche le tableau de bord du portfolio de Wael Dhifaoui, analyste de données." },
    en: { role: "Data analyst", text: "Making data speak is my passion", sub: ["From raw numbers to clear decisions"], alt: "Desk at night: a laptop shows the dashboard of Wael Dhifaoui’s portfolio, data analyst." }
  };

  document.querySelectorAll("[data-hr-hero]").forEach((hero) => {
    const role = hero.querySelector(".hr-badge");
    const text = hero.querySelector(".hr-text");
    const img = hero.querySelector(".hr-scene__img--on");
    const imgOff = hero.querySelector(".hr-scene__img--off");
    const lamp = hero.querySelector(".hr-lamp");
    let lang = "fr";

    function setLang(code) {
      lang = I18N[code] ? code : I18N[(code || "").slice(0, 2)] ? code.slice(0, 2) : "fr";
      const t = I18N[lang];
      role.textContent = t.role;
      text.innerHTML = `<span class="hr-text__main">${t.text}</span>${[].concat(t.sub || []).map((x) => `<span class="hr-text__sub">${x}</span>`).join("")}`;
      img.alt = t.alt;
      labelLamp();
    }
    // La lampe : interrupteur du thème
    function labelLamp() {
      const light = root.dataset.theme === "light";
      const l = (LAMP[lang] || LAMP.fr)[light ? 1 : 0];
      lamp.dataset.tip = l; lamp.setAttribute("aria-label", l);
      if (lamp.nextElementSibling && lamp.nextElementSibling.classList.contains("hr-lamp-fx")) lamp.nextElementSibling.dataset.tip = l;
      lamp.setAttribute("aria-pressed", String(light));   // bouton bascule "mode clair"
    }
    function setTheme(theme) {
      root.dataset.theme = theme === "light" ? "light" : "dark";
      saveTheme(root.dataset.theme);
      labelLamp();
      document.dispatchEvent(new CustomEvent("theme:change", { detail: { theme: root.dataset.theme } }));
    }
    // Jour / nuit : changement immédiat, sans aucune animation (ni cercle, ni fondu des photos)
    function toggleTheme() {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      root.classList.add("theme-instant");
      setTheme(next);
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-instant")));
    }
    lamp.addEventListener("click", () => toggleTheme());
    window.HRTheme = { toggle: toggleTheme, set: setTheme };   // utilisé par le tableau de bord (bouton jour / nuit)
    document.addEventListener("theme:change", labelLamp);
    if (!root.dataset.theme) root.dataset.theme = readTheme() === "light" ? "light" : "dark";
    imgOff.alt = "";
    setLang(document.documentElement.lang || "fr");
    document.addEventListener("hd:lang", (e) => setLang(e.detail.lang));
    window.HR = window.HR || {};
    window.HR.setLang = setLang;
    window.HR.setTheme = setTheme;

    // Apparition au chargement, quand l'image est prête
    const ready = () => requestAnimationFrame(() => hero.classList.add("is-ready"));
    // Apparition terminée : on retire l'animation pour que le nom redevienne du texte "normal"
    // (plus de flou ni de calque résiduel) -> toujours net, même après un clic sur la lampe
    hero.addEventListener("animationend", (e) => { if (e.target.classList.contains("hr-reveal")) e.target.classList.add("is-shown"); });
    // L'apparition ne se joue qu'une fois par visite : en revenant d'une autre page, l'accueil s'affiche directement, net
    let seen = false; try { seen = sessionStorage.getItem("hr-intro") === "1"; sessionStorage.setItem("hr-intro", "1"); } catch (e) {}
    if (seen) hero.querySelectorAll(".hr-reveal").forEach((el) => el.classList.add("is-shown"));
    addEventListener("pageshow", (e) => { if (e.persisted) hero.querySelectorAll(".hr-reveal").forEach((el) => el.classList.add("is-shown")); });
    if (img.complete) ready(); else { img.addEventListener("load", ready, { once: true }); img.addEventListener("error", ready, { once: true }); }
    // Photos jour ET nuit décodées d'avance : au clic sur la lampe, l'autre photo s'affiche sans aucun délai
    addEventListener("load", () => hero.querySelectorAll("img").forEach((im) => { if (im.decode) im.decode().catch(() => {}); }), { once: true });

    // Parallaxe de l'illustration : ressort critique (aucun dépassement), part de la position affichée
    return;   // photo fixe : plus de parallaxe (voir hr-hero.css "PHOTO FIXE")
    if (reduce || !fine) return;
    const S = { x: 0, y: 0, vx: 0, vy: 0, h: 0, vh: 0 }, T = { x: 0, y: 0, h: 0 };
    let raf = 0, last = 0;
    const K = Math.pow((2 * Math.PI) / 0.6, 2), C = (4 * Math.PI) / 0.6;   // response 0,6 s, amortissement 1
    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      S.vx += (K * (T.x - S.x) - C * S.vx) * dt; S.x += S.vx * dt;
      S.vy += (K * (T.y - S.y) - C * S.vy) * dt; S.y += S.vy * dt;
      S.vh += (K * (T.h - S.h) - C * S.vh) * dt; S.h += S.vh * dt;   // intensité du reflet
      hero.style.setProperty("--hr-px", S.x.toFixed(4));
      hero.style.setProperty("--hr-py", S.y.toFixed(4));
      hero.style.setProperty("--hr-gx", (50 + S.x * 45).toFixed(2) + "%");
      hero.style.setProperty("--hr-gy", (50 + S.y * 45).toFixed(2) + "%");
      hero.style.setProperty("--hr-hover", Math.max(0, Math.min(1, S.h)).toFixed(4));
      const still = [["x", "vx"], ["y", "vy"], ["h", "vh"]].every(([k, v]) => Math.abs(T[k] - S[k]) < 1e-3 && Math.abs(S[v]) < 1e-3);
      raf = still ? 0 : requestAnimationFrame(frame);
    }
    const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      T.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      T.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      T.h = 1;
      run();
    });
    hero.addEventListener("pointerleave", () => { T.x = 0; T.y = 0; T.h = 0; run(); });
  });
})();

// Horloge : la ville dépend de la langue (Paris en français, Londres en anglais).
// L'heure affichée est celle de cette ville (fuseau horaire de la ville, pas celui du visiteur).
// Mise à jour à chaque minute pile, et quand la langue change ("hd:lang").
(function () {
  "use strict";
  const CITY = {
    fr: { tz: "Europe/Paris",  name: "Paris" },
    en: { tz: "Europe/London", name: "London" }
  };
  document.querySelectorAll("[data-hr-hero] .hr-clock").forEach((clock) => {
    const dateEl = clock.querySelector(".hr-clock__date"), cityEl = clock.querySelector(".hr-clock__city");
    const hEl = clock.querySelector(".hr-clock__h"), mEl = clock.querySelector(".hr-clock__m");
    let lang = CITY[document.documentElement.lang] ? document.documentElement.lang : "fr", timer = 0;
    function render() {
      const now = new Date(), c = CITY[lang] || CITY.fr;
      let d = new Intl.DateTimeFormat(lang, { day: "numeric", month: "short", year: "numeric", timeZone: c.tz }).format(now);
      d = d.replace(/\.(?=\s|$)/g, "");   // "20 oct. 2026" -> "20 oct 2026" (comme l'écran d'origine)
      dateEl.textContent = d.charAt(0).toUpperCase() + d.slice(1);
      cityEl.textContent = c.name;
      const hm = new Intl.DateTimeFormat("fr", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: c.tz }).formatToParts(now);
      hEl.textContent = hm.find((p) => p.type === "hour").value.padStart(2, "0");
      mEl.textContent = hm.find((p) => p.type === "minute").value.padStart(2, "0");
      clock.setAttribute("aria-label", c.name + " — " + now.toLocaleString(lang, { dateStyle: "full", timeStyle: "short", timeZone: c.tz }));
    }
    function tick() { render(); clearTimeout(timer); timer = setTimeout(tick, 60000 - (Date.now() % 60000) + 20); }
    tick();
    document.addEventListener("hd:lang", (e) => { lang = CITY[e.detail.lang] ? e.detail.lang : "fr"; render(); });
    document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });   // retour sur l'onglet : à l'heure tout de suite
  });
})();
