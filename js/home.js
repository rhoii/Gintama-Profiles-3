/* Home page: featured character portraits and random quote box */
(function () {
  "use strict";

  const FEATURED_IDS = ["gintoki", "kagura", "shinpachi", "hijikata", "okita", "katsura"];

  function copyText(text, done) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        function () { done(true); },
        function () { fallbackCopy(text, done); }
      );
      return;
    }
    fallbackCopy(text, done);
  }

  function fallbackCopy(text, done) {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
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

  function renderFeatured(characters) {
    const grid = document.getElementById("featured-characters-grid");
    if (!grid || !Array.isArray(characters) || !characters.length) return;

    const byId = new Map();
    characters.forEach(function (c) { byId.set(c.id, c); });
    const list = FEATURED_IDS.map(function (id) { return byId.get(id); }).filter(Boolean);

    const ACCENTS = {
      gintoki: "#2d7fc1",
      kagura: "#c93842",
      shinpachi: "#325288",
      hijikata: "#b58124",
      okita: "#b52838",
      katsura: "#178a74"
    };

    grid.textContent = "";
    list.forEach(function (char) {
      const card = document.createElement("a");
      card.className = "featured-card";
      card.href = "profiles.html#" + encodeURIComponent(char.id);
      if (ACCENTS[char.id]) card.style.setProperty("--char-accent", ACCENTS[char.id]);

      const thumb = document.createElement("div");
      thumb.className = "featured-thumb";

      const img = document.createElement("img");
      img.src = char.imagePath;
      img.alt = char.name;
      img.loading = "lazy";
      thumb.appendChild(img);

      const meta = document.createElement("div");
      meta.className = "featured-meta";

      const name = document.createElement("h3");
      name.textContent = char.name;

      const faction = document.createElement("span");
      faction.textContent = char.factionLabel;

      meta.appendChild(name);
      meta.appendChild(faction);
      card.appendChild(thumb);
      card.appendChild(meta);
      grid.appendChild(card);
    });
  }

  function initQuotes(quotes, characters) {
    const textEl = document.getElementById("quote-text");
    const speakerEl = document.getElementById("quote-speaker");
    const linkEl = document.getElementById("quote-profile-link");
    const newBtn = document.getElementById("new-quote-btn");
    const copyBtn = document.getElementById("copy-quote-btn");
    const statusEl = document.getElementById("copy-status");
    if (!textEl || !speakerEl || !Array.isArray(quotes) || !quotes.length) return;

    const validIds = new Set((characters || []).map(function (c) { return c.id; }));
    let current = null;
    let timer = null;

    function pickNext() {
      if (quotes.length === 1) return quotes[0];
      let next = quotes[Math.floor(Math.random() * quotes.length)];
      if (current && next.id === current.id) {
        const idx = quotes.findIndex(function (q) { return q.id === current.id; });
        next = quotes[(idx + 1) % quotes.length];
      }
      return next;
    }

    function show(quote) {
      current = quote;
      textEl.textContent = "“" + quote.text + "”";
      speakerEl.textContent = "";
      const strong = document.createElement("strong");
      strong.textContent = quote.speaker;
      speakerEl.appendChild(strong);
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
      newBtn.addEventListener("click", function () {
        show(pickNext());
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!current) return;
        copyText("“" + current.text + "” — " + current.speaker, function (ok) {
          if (!statusEl) return;
          statusEl.textContent = ok ? "Copied!" : "Could not copy";
          if (timer) window.clearTimeout(timer);
          timer = window.setTimeout(function () { statusEl.textContent = ""; }, 2200);
        });
      });
    }

    show(pickNext());
  }

  document.addEventListener("DOMContentLoaded", function () {
    const data = window.GintamaData || {};
    renderFeatured(data.characters);
    initQuotes(data.quotes, data.characters);
  });
})();
