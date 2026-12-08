// Accueil : réduit le cadre pour qu'il tienne dans la fenêtre, sans scroll.
(function () {
  "use strict";
  const frame = document.querySelector("[data-fit]");
  if (!frame) return;
  const phone = matchMedia("(max-width: 760px)");
  const margin = () => (phone.matches ? 0 : 16);   // espace minimal autour du cadre (px) - téléphone : plein écran

  function fit() {
    // Taille réelle du cadre (sans échelle) : offsetWidth/offsetHeight ignorent transform
    const s = Math.min(1,
      ((window.visualViewport ? visualViewport.height : innerHeight) - margin() * 2) / frame.offsetHeight,
      (innerWidth - margin() * 2) / frame.offsetWidth);
    frame.style.setProperty("--fit", s.toFixed(4));
    // Taille naturelle du cadre, partagée avec les autres pages : leur footer prend exactement la même échelle
    try { sessionStorage.setItem("hd-frame", JSON.stringify({ vw: innerWidth, W: frame.offsetWidth, H: frame.offsetHeight })); } catch (e) {}
  }

  let raf = 0;
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); };
  addEventListener("resize", schedule);
  if (window.visualViewport) visualViewport.addEventListener("resize", schedule);   // barre d'adresse mobile qui apparaît / disparaît
  phone.addEventListener("change", schedule);
  new ResizeObserver(schedule).observe(frame);   // images ou polices chargées, langue changée...
  if (document.fonts) document.fonts.ready.then(schedule);
  fit();

  // Hors ligne + installation sur l'écran d'accueil (sw.js, à la racine du site en ligne)
  if ("serviceWorker" in navigator && location.protocol === "https:") addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
})();
