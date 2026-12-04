/* Profiles page: character carousel, search, faction filters, favorites, and deep links */
(function () {
  "use strict";

  const FACTIONS = [
    { id: "all", label: "All" },
    { id: "yorozuya", label: "Yorozuya" },
    { id: "shinsengumi", label: "Shinsengumi" },
    { id: "jouishishi", label: "Jouishishi" },
    { id: "kiheitai", label: "Kiheitai" },
    { id: "kabukicho", label: "Kabukicho" },
    { id: "favorites", label: "Favorites" }
  ];
  const VALID_FACTIONS = new Set(FACTIONS.map((f) => f.id));

  const DETAIL_TABS = [
    { id: "overview", label: "Overview" },
    { id: "details", label: "Trivia & Arcs" }
  ];

  function safeDecode(str) {
    try {
      return decodeURIComponent(str || "");
    } catch (_err) {
      return "";
    }
  }

  function buildPortraitCol(char, activeTab, isFav, el) {
    const col = el("div", { className: "profile-portrait-col" });
    const initialSrc = (activeTab === "details" && char.altImagePath)
      ? char.altImagePath
      : char.imagePath;

    const img = el("img", {
      className: "profile-portrait-img",
      src: initialSrc,
      alt: char.name,
      dataset: {
        overviewSrc: char.imagePath,
        detailsSrc: char.altImagePath || char.imagePath
      }
    });

    img.addEventListener("error", () => {
      if (img.dataset.fallbackTried !== "1" && char.imagePath && img.getAttribute("src") !== char.imagePath) {
        img.dataset.fallbackTried = "1";
        img.src = char.imagePath;
        return;
      }
      img.remove();
      col.appendChild(
        el("div", { className: "portrait-fallback" }, [
          el("span", { text: char.japaneseName || char.name })
        ])
      );
    });
    col.appendChild(img);

    if (char.japaneseName) {
      col.appendChild(el("span", {
        className: "portrait-kanji-tag",
        "aria-hidden": "true",
        text: char.japaneseName
      }));
    }

    col.appendChild(el("button", {
      type: "button",
      className: "fav-btn" + (isFav ? " is-favorited" : ""),
      dataset: { action: "toggle-fav", charId: char.id },
      "aria-pressed": String(isFav),
      "aria-label": isFav ? "Remove from favorites" : "Add to favorites",
      text: isFav ? "★" : "☆"
    }));

    return col;
  }

  function buildOverviewPanel(char, hidden, el) {
    const children = [el("p", { className: "profile-bio", text: char.bio })];

    if (char.quickFacts) {
      const factPairs = [
        ["Birthday", char.quickFacts.birthday],
        ["Height", char.quickFacts.height],
        ["Weapon", char.quickFacts.weapon],
        ["Favorite", char.quickFacts.favorite]
      ].filter((pair) => Boolean(pair[1]));

      if (factPairs.length) {
        children.push(el(
          "dl",
          { className: "facts-list" },
          factPairs.map((pair) => el("div", null, [
            el("dt", { text: pair[0] }),
            el("dd", { text: pair[1] })
          ]))
        ));
      }
    }

    if (char.quote && char.quote.text) {
      children.push(el("blockquote", {
        className: "profile-quote",
        text: "“" + char.quote.text + "”"
      }));
    }

    const panel = el("div", {
      className: "detail-panel",
      dataset: { panel: "overview" }
    }, children);
    panel.hidden = hidden;
    return panel;
  }

  function buildDetailsPanel(char, hidden, el) {
    const children = [];

    if (Array.isArray(char.trivia) && char.trivia.length) {
      children.push(el(
        "ul",
        { className: "trivia-list" },
        char.trivia.map((item) => el("li", { text: item }))
      ));
    }

    if (Array.isArray(char.keyArcs) && char.keyArcs.length) {
      children.push(el(
        "div",
        { className: "arc-tags" },
        char.keyArcs.map((arc) => el("span", { className: "arc-tag", text: arc }))
      ));
    }

    const panel = el("div", {
      className: "detail-panel",
      dataset: { panel: "details" }
    }, children);
    panel.hidden = hidden;
    return panel;
  }

  function buildVoiceClipBox(char, el) {
    if (!char.audioPath) return null;

    const src = el("source", { src: char.audioPath, type: "audio/mpeg" });
    const audio = el("audio", {
      controls: true,
      preload: "metadata",
      "aria-label": char.name + " voice clip"
    }, [src]);

    const box = el("div", { className: "voice-clip-box" }, [
      el("div", { className: "voice-clip-head" }, [
        el("span", {
          className: "voice-clip-label",
          text: "🔊 " + (char.audioTitle || (char.name + " Voice Clip"))
        }),
        el("span", { className: "voice-clip-badge", text: "Voice Clip" })
      ]),
      audio
    ]);

    src.addEventListener("error", () => box.remove());
    audio.addEventListener("error", () => box.remove());
    return box;
  }

  function buildProfileCard(char, activeTab, isFav, el) {
    const accent = char.accent || "#2d7fc1";
    document.documentElement.style.setProperty("--char-accent", accent);

    const tabBar = el(
      "div",
      { className: "detail-tabs", role: "tablist" },
      DETAIL_TABS.map((t) => {
        const sel = activeTab === t.id;
        return el("button", {
          type: "button",
          className: "detail-tab" + (sel ? " is-active" : ""),
          dataset: { action: "switch-tab", tab: t.id },
          role: "tab",
          "aria-selected": String(sel),
          text: t.label
        });
      })
    );

    const content = el("div", { className: "profile-content" }, [
      el("div", { className: "profile-title-row" }, [
        el("h2", { className: "name", text: char.name }),
        el("span", { className: "faction-stamp", text: char.factionLabel })
      ]),
      char.epithet ? el("p", { className: "profile-tagline", text: char.epithet }) : null,
      tabBar,
      buildOverviewPanel(char, activeTab !== "overview", el),
      buildDetailsPanel(char, activeTab !== "details", el),
      buildVoiceClipBox(char, el),
      el("div", { className: "profile-actions" }, [
        el("a", {
          className: "btn-learn-more",
          href: char.wikiUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "LEARN MORE"
        })
      ])
    ]);

    const article = el("article", { className: "profile", id: char.id }, [
      buildPortraitCol(char, activeTab, isFav, el),
      content
    ]);
    article.style.setProperty("--char-accent", accent);
    return article;
  }

  function initProfiles() {
    if (!document.getElementById("profiles-app")) return;

    const app = window.GintamaApp;
    const allChars = (window.GintamaData && Array.isArray(window.GintamaData.characters))
      ? window.GintamaData.characters
      : [];
    if (!app) return;

    const el = app.el;
    const validIds = new Set(allChars.map((c) => c.id));

    const stageEl = document.getElementById("profile-stage");
    const carouselEl = document.getElementById("profile-carousel");
    const emptyEl = document.getElementById("profiles-empty");
    const emptyMsgEl = document.getElementById("empty-state-msg");
    const filtersEl = document.getElementById("faction-filters");
    const railEl = document.getElementById("character-rail");
    const counterEl = document.getElementById("slide-counter");
    const searchInput = document.getElementById("character-search");
    const clearBtn = document.getElementById("search-clear-btn");
    const prevBtn = document.getElementById("prev-slide-btn");
    const nextBtn = document.getElementById("next-slide-btn");
    const randomBtn = document.getElementById("random-char-btn");
    const resetBtn = document.getElementById("reset-filters-btn");

    if (!stageEl || !filtersEl || !railEl) return;

    const savedFavs = app.storage.get("favorites", []);
    const favorites = new Set(
      Array.isArray(savedFavs) ? savedFavs.filter((id) => validIds.has(id)) : []
    );

    const state = {
      faction: "all",
      search: "",
      activeIndex: 0,
      activeTab: "overview",
      filtered: allChars.slice()
    };

    function syncUrl(charId) {
      if (!charId) return;
      try {
        const params = new URLSearchParams(window.location.search);
        if (state.faction !== "all" && state.faction !== "favorites") {
          params.set("faction", state.faction);
        } else {
          params.delete("faction");
        }
        const qs = params.toString();
        const url = (qs ? "?" + qs : window.location.pathname) + "#" + encodeURIComponent(charId);
        if (window.history && typeof window.history.replaceState === "function") {
          window.history.replaceState(null, "", url);
        }
      } catch (_err) {
        // Safe under restrictive file:// policies
      }
    }

    function computeFiltered() {
      const q = state.search.trim().toLowerCase();
      return allChars.filter((c) => {
        if (state.faction === "favorites" && !favorites.has(c.id)) return false;
        if (state.faction !== "all" && state.faction !== "favorites" && c.faction !== state.faction) return false;
        if (!q) return true;
        const haystack = [c.name, c.japaneseName, c.epithet, c.factionLabel, c.bio]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    function renderFilters() {
      filtersEl.textContent = "";
      FACTIONS.forEach((f) => {
        const active = state.faction === f.id;
        filtersEl.appendChild(el("button", {
          type: "button",
          className: "filter-tab" + (active ? " is-active" : ""),
          dataset: { faction: f.id },
          "aria-pressed": String(active),
          text: f.id === "favorites" ? "★ Favorites (" + favorites.size + ")" : f.label
        }));
      });
    }

    function renderRail() {
      railEl.textContent = "";
      state.filtered.forEach((char, idx) => {
        const active = idx === state.activeIndex;
        railEl.appendChild(el("button", {
          type: "button",
          className: "rail-btn" + (active ? " is-active" : ""),
          role: "tab",
          "aria-selected": String(active),
          dataset: { index: String(idx) },
          text: char.name + (favorites.has(char.id) ? " ★" : "")
        }));
      });
    }

    function render(opts) {
      const options = opts || {};
      app.pauseAllAudio(stageEl);

      const list = state.filtered;
      const total = list.length;
      renderFilters();

      if (clearBtn) clearBtn.hidden = state.search.length === 0;

      if (total === 0) {
        if (carouselEl) carouselEl.hidden = true;
        if (emptyEl) emptyEl.hidden = false;
        if (emptyMsgEl) {
          emptyMsgEl.textContent = state.faction === "favorites" && !state.search.trim()
            ? "No favorites saved yet. Click the star on any character portrait to bookmark them."
            : "Try clearing your search or switching back to All.";
        }
        if (counterEl) counterEl.textContent = "0 / 0";
        if (prevBtn) prevBtn.disabled = true;
        if (nextBtn) nextBtn.disabled = true;
        if (randomBtn) randomBtn.disabled = true;
        stageEl.textContent = "";
        renderRail();
        return;
      }

      if (carouselEl) carouselEl.hidden = false;
      if (emptyEl) emptyEl.hidden = true;

      state.activeIndex = ((state.activeIndex % total) + total) % total;
      const activeChar = list[state.activeIndex];

      if (prevBtn) prevBtn.disabled = total <= 1;
      if (nextBtn) nextBtn.disabled = total <= 1;
      if (randomBtn) randomBtn.disabled = total <= 1;
      if (counterEl) counterEl.textContent = (state.activeIndex + 1) + " / " + total;

      stageEl.textContent = "";
      stageEl.appendChild(buildProfileCard(activeChar, state.activeTab, favorites.has(activeChar.id), el));
      renderRail();

      if (!options.skipHashUpdate) syncUrl(activeChar.id);
    }

    function applyFilter(preferredId) {
      const prev = state.filtered[state.activeIndex];
      const keepId = preferredId || (prev ? prev.id : null);
      state.filtered = computeFiltered();
      if (keepId && state.filtered.length) {
        const idx = state.filtered.findIndex((c) => c.id === keepId);
        state.activeIndex = idx !== -1 ? idx : 0;
      } else {
        state.activeIndex = 0;
      }
      render();
    }

    function goNext() {
      if (state.filtered.length <= 1) return;
      state.activeIndex = (state.activeIndex + 1) % state.filtered.length;
      render();
    }

    function goPrev() {
      if (state.filtered.length <= 1) return;
      state.activeIndex = (state.activeIndex - 1 + state.filtered.length) % state.filtered.length;
      render();
    }

    function goRandom() {
      if (state.filtered.length <= 1) return;
      let next = state.activeIndex;
      while (next === state.activeIndex) {
        next = Math.floor(Math.random() * state.filtered.length);
      }
      state.activeIndex = next;
      render();
    }

    function switchTab(nextTab) {
      if (nextTab !== "overview" && nextTab !== "details") return;
      state.activeTab = nextTab;

      stageEl.querySelectorAll(".detail-tab").forEach((t) => {
        const active = t.dataset.tab === nextTab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      stageEl.querySelectorAll(".detail-panel").forEach((p) => {
        p.hidden = p.dataset.panel !== nextTab;
      });

      const portraitImg = stageEl.querySelector(".profile-portrait-img");
      if (!portraitImg) return;
      const targetSrc = nextTab === "details"
        ? portraitImg.dataset.detailsSrc
        : portraitImg.dataset.overviewSrc;
      if (targetSrc && portraitImg.getAttribute("src") !== targetSrc) {
        portraitImg.classList.remove("is-swapping");
        void portraitImg.offsetWidth;
        portraitImg.src = targetSrc;
        portraitImg.classList.add("is-swapping");
      }
    }

    // Event bindings
    if (prevBtn) prevBtn.addEventListener("click", goPrev);
    if (nextBtn) nextBtn.addEventListener("click", goNext);
    if (randomBtn) randomBtn.addEventListener("click", goRandom);

    filtersEl.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-faction]");
      if (!btn || !VALID_FACTIONS.has(btn.dataset.faction)) return;
      state.faction = btn.dataset.faction;
      applyFilter();
    });

    railEl.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-index]");
      if (!btn) return;
      const idx = parseInt(btn.dataset.index, 10);
      if (!Number.isNaN(idx) && idx >= 0 && idx < state.filtered.length) {
        state.activeIndex = idx;
        render();
      }
    });

    stageEl.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-action]");
      if (!btn) return;
      if (btn.dataset.action === "toggle-fav") {
        const id = btn.dataset.charId;
        if (!validIds.has(id)) return;
        if (favorites.has(id)) favorites.delete(id);
        else favorites.add(id);
        app.storage.set("favorites", Array.from(favorites));
        applyFilter(id);
      } else if (btn.dataset.action === "switch-tab") {
        switchTab(btn.dataset.tab);
      }
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.search = searchInput.value;
        applyFilter();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        state.search = "";
        applyFilter();
        searchInput.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.faction = "all";
        state.search = "";
        if (searchInput) searchInput.value = "";
        applyFilter();
      });
    }

    document.addEventListener("keydown", (event) => {
      const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    });

    let touchX = 0;
    let touchY = 0;
    stageEl.addEventListener("touchstart", (e) => {
      if (!e.changedTouches.length) return;
      touchX = e.changedTouches[0].clientX;
      touchY = e.changedTouches[0].clientY;
    }, { passive: true });

    stageEl.addEventListener("touchend", (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchX;
      const dy = e.changedTouches[0].clientY - touchY;
      if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        if (dx < 0) goNext();
        else goPrev();
      }
    }, { passive: true });

    // Initial deep-link handling (?faction=... and #characterId)
    const params = new URLSearchParams(window.location.search);
    const qFaction = (params.get("faction") || "").toLowerCase();
    if (VALID_FACTIONS.has(qFaction)) state.faction = qFaction;

    const rawHash = safeDecode(window.location.hash.replace(/^#/, "")).toLowerCase();
    state.filtered = computeFiltered();
    if (rawHash && validIds.has(rawHash)) {
      const idx = state.filtered.findIndex((c) => c.id === rawHash);
      if (idx !== -1) {
        state.activeIndex = idx;
      } else if (!VALID_FACTIONS.has(qFaction)) {
        state.faction = "all";
        state.filtered = computeFiltered();
        const allIdx = state.filtered.findIndex((c) => c.id === rawHash);
        state.activeIndex = allIdx !== -1 ? allIdx : 0;
      }
    }

    window.addEventListener("hashchange", () => {
      const nextHash = safeDecode(window.location.hash.replace(/^#/, "")).toLowerCase();
      if (!nextHash || !validIds.has(nextHash)) return;
      let idx = state.filtered.findIndex((c) => c.id === nextHash);
      if (idx === -1) {
        state.faction = "all";
        state.search = "";
        if (searchInput) searchInput.value = "";
        state.filtered = computeFiltered();
        idx = state.filtered.findIndex((c) => c.id === nextHash);
      }
      if (idx !== -1) {
        state.activeIndex = idx;
        render({ skipHashUpdate: true });
      }
    });

    window.nextSlide = goNext;
    window.prevSlide = goPrev;
    render({ skipHashUpdate: !rawHash });
  }

  document.addEventListener("DOMContentLoaded", initProfiles);
})();
