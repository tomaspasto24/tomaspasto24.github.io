(function () {
  "use strict";

  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");

  function setNav(open) {
    if (!nav || !toggle) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".visually-hidden").textContent = open ? "Cerrar menú" : "Abrir menú";
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function (event) {
        setNav(false);
        var id = link.hash;
        var target = id ? document.querySelector(id) : null;
        if (target && link.pathname.replace(/^\//, "") === location.pathname.replace(/^\//, "")) {
          event.preventDefault();
          target.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            block: "start"
          });
          history.pushState(null, "", id);
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
  }

  var topBtn = document.querySelector(".scrollToTopBtn");
  if (topBtn) {
    if (!topBtn.getAttribute("aria-label")) {
      topBtn.setAttribute("aria-label", "Volver arriba");
    }
    topBtn.setAttribute("href", "#top");

    topBtn.addEventListener("click", function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      var heading = document.querySelector("h1");
      if (heading) heading.focus({ preventScroll: true });
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "absolute";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(field);
      if (ok) resolve();
      else reject(new Error("copy failed"));
    });
  }

  document.querySelectorAll(".copy-btn[data-copy]").forEach(function (button) {
    var label = button.textContent;
    var status = button.parentNode.querySelector(".copy-status");
    var timer = null;

    button.addEventListener("click", function () {
      copyText(button.getAttribute("data-copy"))
        .then(function () {
          button.textContent = "¡Copiado!";
          button.classList.add("is-copied");
          if (status) status.textContent = "Email copiado al portapapeles.";
        })
        .catch(function () {
          if (status) status.textContent = "No se pudo copiar. Seleccioná el email manualmente.";
        })
        .then(function () {
          clearTimeout(timer);
          timer = setTimeout(function () {
            button.textContent = label;
            button.classList.remove("is-copied");
            if (status) status.textContent = "";
          }, 2000);
        });
    });
  });

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  if (window.AOS) {
    window.AOS.init({
      disable: prefersReducedMotion(),
      duration: 650,
      once: true,
      offset: 40
    });
  }

  if (document.querySelector('nav[aria-label="Breadcrumb"], nav[aria-label="Migas de pan"]')) {
    document.querySelectorAll(".awe-section-header").forEach(function (hero) {
      hero.setAttribute("hidden", "");
      hero.setAttribute("aria-hidden", "true");
    });
  }
})();
