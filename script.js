/* Shared helpers: safe localStorage, mobile nav, and audio cleanup */
(function () {
  "use strict";

  const PREFIX = "gintama_profiles_";

  const storage = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (_err) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
        return true;
      } catch (_err) {
        return false;
      }
    }
  };

  function pauseAllAudio(root) {
    const scope = root || document;
    scope.querySelectorAll("audio").forEach(function (audio) {
      try {
        if (!audio.paused) audio.pause();
        audio.currentTime = 0;
      } catch (_err) {
        // Ignore if audio is not ready
      }
    });
  }

  function initMobileNav() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (toggle.getAttribute("aria-expanded") === "true" && header && !header.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768 && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
      }
    });
  }

  window.GintamaApp = {
    storage: storage,
    pauseAllAudio: pauseAllAudio
  };

  document.addEventListener("DOMContentLoaded", initMobileNav);
})();
