/* Portafolio Ciberseguridad V — interacciones mínimas, sin dependencias */
(function () {
  "use strict";

  // Menú móvil
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Año del pie de página
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Lightbox para la galería
  var btns = document.querySelectorAll("[data-lightbox]");
  if (btns.length) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML =
      '<button class="close" type="button" aria-label="Cerrar">×</button>' +
      '<img alt="Captura ampliada">' +
      '<div class="cap"></div>';
    document.body.appendChild(box);

    var img = box.querySelector("img");
    var cap = box.querySelector(".cap");
    var close = box.querySelector(".close");

    function open(src, text) {
      img.src = src;
      img.alt = text || "Captura ampliada";
      cap.textContent = text || "";
      box.classList.add("open");
      document.body.style.overflow = "hidden";
      close.focus();
    }
    function hide() {
      box.classList.remove("open");
      document.body.style.overflow = "";
    }

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        open(btn.getAttribute("data-lightbox"), btn.getAttribute("data-caption"));
      });
    });
    close.addEventListener("click", hide);
    box.addEventListener("click", function (e) { if (e.target === box) hide(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
  }

  // Animación suave al hacer scroll
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(function (el) { obs.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
  }
})();
