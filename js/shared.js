/* Shared utilities: storage, DOM builder, clipboard, audio cleanup, mobile nav */
(function () {
  "use strict";

  const STORAGE_PREFIX = "gintama_profiles_";

  const storage = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (_err) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
        return true;
      } catch (_err) {
        return false;
      }
    }
  };

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((key) => {
        const val = attrs[key];
        if (val === undefined || val === null || val === false) return;
        if (key === "className") node.className = val;
        else if (key === "text") node.textContent = val;
        else if (key === "dataset") {
          Object.keys(val).forEach((dKey) => {
            node.dataset[dKey] = val[dKey];
          });
        } else if (key in node && key !== "role" && !key.startsWith("aria-")) {
          node[key] = val;
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }
    if (children) {
      const list = Array.isArray(children) ? children : [children];
      list.forEach((child) => {
        if (child === null || child === undefined || child === false) return;
        node.appendChild(
          typeof child === "string" ? document.createTextNode(child) : child
        );
      });
    }
    return node;
  }

  function pauseAllAudio(root) {
    const scope = root || document;
    scope.querySelectorAll("audio").forEach((audio) => {
      try {
        if (!audio.paused) audio.pause();
        audio.currentTime = 0;
      } catch (_err) {
        // Ignore if audio is not ready
      }
    });
  }

  function fallbackCopy(text, done) {
    try {
      const area = el("textarea", { value: text, readonly: "" });
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      done(Boolean(ok));
    } catch (_err) {
      done(false);
    }
  }

  function copyText(text, done) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        () => done(true),
        () => fallbackCopy(text, done)
      );
      return;
    }
    fallbackCopy(text, done);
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

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (toggle.getAttribute("aria-expanded") === "true" && header && !header.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
      }
    });
  }

  window.GintamaApp = {
    storage,
    el,
    pauseAllAudio,
    copyText
  };

  document.addEventListener("DOMContentLoaded", initMobileNav);
})();
