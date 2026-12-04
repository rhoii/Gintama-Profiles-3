/* Home page: featured cast cards and random quote board */
(function () {
  "use strict";

  const FEATURED_IDS = ["gintoki", "kagura", "shinpachi", "hijikata", "okita", "katsura"];

  function renderFeatured(characters, el) {
    const grid = document.getElementById("featured-characters-grid");
    if (!grid || !Array.isArray(characters) || !characters.length) return;

    const byId = new Map(characters.map((c) => [c.id, c]));
    const list = FEATURED_IDS.map((id) => byId.get(id)).filter(Boolean);

    grid.textContent = "";
    list.forEach((char) => {
      const card = el(
        "a",
        {
          className: "featured-card",
          href: "profiles.html#" + encodeURIComponent(char.id)
        },
        [
          el("div", { className: "featured-thumb" }, [
            el("img", { src: char.imagePath, alt: char.name, loading: "lazy" })
          ]),
          el("div", { className: "featured-meta" }, [
            el("h3", { text: char.name }),
            el("span", { text: char.factionLabel })
          ])
        ]
      );

      if (char.accent) card.style.setProperty("--char-accent", char.accent);
      grid.appendChild(card);
    });
  }

  function initQuotes(quotes, characters, app) {
    const textEl = document.getElementById("quote-text");
    const speakerEl = document.getElementById("quote-speaker");
    const linkEl = document.getElementById("quote-profile-link");
    const newBtn = document.getElementById("new-quote-btn");
    const copyBtn = document.getElementById("copy-quote-btn");
    const statusEl = document.getElementById("copy-status");
    if (!textEl || !speakerEl || !Array.isArray(quotes) || !quotes.length) return;

    const validIds = new Set((characters || []).map((c) => c.id));
    let current = null;
    let statusTimer = null;

    function pickNext() {
      if (quotes.length === 1) return quotes[0];
      let next = quotes[Math.floor(Math.random() * quotes.length)];
      if (current && next.id === current.id) {
        const idx = quotes.findIndex((q) => q.id === current.id);
        next = quotes[(idx + 1) % quotes.length];
      }
      return next;
    }

    function show(quote) {
      current = quote;
      textEl.textContent = "“" + quote.text + "”";
      speakerEl.textContent = "";
      speakerEl.appendChild(app.el("strong", { text: quote.speaker }));
      if (quote.context) {
        speakerEl.appendChild(document.createTextNode(" — " + quote.context));
      }

      if (linkEl) {
        if (quote.characterId && validIds.has(quote.characterId)) {
          linkEl.href = "profiles.html#" + encodeURIComponent(quote.characterId);
          linkEl.hidden = false;
        } else {
          linkEl.hidden = true;
        }
      }
    }

    if (newBtn) {
      newBtn.addEventListener("click", () => show(pickNext()));
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (!current) return;
        app.copyText("“" + current.text + "” — " + current.speaker, (ok) => {
          if (!statusEl) return;
          statusEl.textContent = ok ? "Copied!" : "Could not copy";
          if (statusTimer) window.clearTimeout(statusTimer);
          statusTimer = window.setTimeout(() => { statusEl.textContent = ""; }, 2200);
        });
      });
    }

    show(pickNext());
  }

  document.addEventListener("DOMContentLoaded", () => {
    const data = window.GintamaData || {};
    const app = window.GintamaApp;
    if (!app) return;

    renderFeatured(data.characters, app.el);
    initQuotes(data.quotes, data.characters, app);
  });
})();
