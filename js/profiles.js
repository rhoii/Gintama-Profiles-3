/* Profiles page: clean character slider with search, filters, favorites & deep links */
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
  const VALID_FACTIONS = new Set(FACTIONS.map(function (f) { return f.id; }));

  const CHAR_ACCENTS = {
    gintoki: "#2d7fc1",
    kagura: "#c93842",
    shinpachi: "#325288",
    sadaharu: "#d44b5a",
    hijikata: "#b58124",
    okita: "#b52838",
    kondo: "#8c691e",
    katsura: "#178a74",
    takasugi: "#6c3ca0",
    sakamoto: "#c47418",
    otae: "#c4457d",
    tsukuyo: "#5844a3",
    hasegawa: "#54636b"
  };

  function safeDecode(str) {
    try {
      return decodeURIComponent(str || "");
    } catch (_err) {
      return "";
    }
  }

  function initProfiles() {
    if (!document.getElementById("profiles-app")) return;

    const allChars = (window.GintamaData && Array.isArray(window.GintamaData.characters))
      ? window.GintamaData.characters
      : [];
    const app = window.GintamaApp || {
      storage: { get: function (_k, fb) { return fb; }, set: function () { return false; } },
      pauseAllAudio: function () {}
    };

    const validIds = new Set(allChars.map(function (c) { return c.id; }));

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
      Array.isArray(savedFavs) ? savedFavs.filter(function (id) { return validIds.has(id); }) : []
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
      return allChars.filter(function (c) {
        if (state.faction === "favorites" && !favorites.has(c.id)) return false;
        if (state.faction !== "all" && state.faction !== "favorites" && c.faction !== state.faction) return false;
        if (!q) return true;
        const text = [c.name, c.japaneseName, c.epithet, c.factionLabel, c.bio]
          .join(" ")
          .toLowerCase();
        return text.indexOf(q) !== -1;
      });
    }

    function renderFilters() {
      filtersEl.textContent = "";
      FACTIONS.forEach(function (f) {
        const btn = document.createElement("button");
        btn.type = "button";
        const active = state.faction === f.id;
        btn.className = "filter-tab" + (active ? " is-active" : "");
        btn.dataset.faction = f.id;
        btn.setAttribute("aria-pressed", String(active));
        btn.textContent = f.id === "favorites" ? "★ Favorites (" + favorites.size + ")" : f.label;
        filtersEl.appendChild(btn);
      });
    }

    function renderRail() {
      railEl.textContent = "";
      state.filtered.forEach(function (char, idx) {
        const btn = document.createElement("button");
        btn.type = "button";
        const active = idx === state.activeIndex;
        btn.className = "rail-btn" + (active ? " is-active" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(active));
        btn.dataset.index = String(idx);
        btn.textContent = char.name + (favorites.has(char.id) ? " ★" : "");
        railEl.appendChild(btn);
      });
    }

    function buildCard(char) {
      const accent = CHAR_ACCENTS[char.id] || "#2d7fc1";
      document.documentElement.style.setProperty("--char-accent", accent);

      const article = document.createElement("article");
      article.className = "profile";
      article.id = char.id;
      article.style.setProperty("--char-accent", accent);

      // Left column: real character portrait + vertical Japanese stamp
      const portraitCol = document.createElement("div");
      portraitCol.className = "profile-portrait-col";

      const img = document.createElement("img");
      img.className = "profile-portrait-img";
      const initialImgSrc = (state.activeTab === "details" && char.altImagePath) ? char.altImagePath : char.imagePath;
      img.src = initialImgSrc;
      img.dataset.overviewSrc = char.imagePath;
      img.dataset.detailsSrc = char.altImagePath || char.imagePath;
      img.alt = char.name;
      img.addEventListener("error", function () {
        if (img.dataset.fallbackTried !== "1" && char.imagePath && img.getAttribute("src") !== char.imagePath) {
          img.dataset.fallbackTried = "1";
          img.src = char.imagePath;
          return;
        }
        img.remove();
        const fb = document.createElement("div");
        fb.className = "portrait-fallback";
        const jp = document.createElement("span");
        jp.textContent = char.japaneseName || char.name;
        fb.appendChild(jp);
        portraitCol.appendChild(fb);
      });
      portraitCol.appendChild(img);

      if (char.japaneseName) {
        const kanjiTag = document.createElement("span");
        kanjiTag.className = "portrait-kanji-tag";
        kanjiTag.textContent = char.japaneseName;
        kanjiTag.setAttribute("aria-hidden", "true");
        portraitCol.appendChild(kanjiTag);
      }

      const isFav = favorites.has(char.id);
      const favBtn = document.createElement("button");
      favBtn.type = "button";
      favBtn.className = "fav-btn" + (isFav ? " is-favorited" : "");
      favBtn.dataset.action = "toggle-fav";
      favBtn.dataset.charId = char.id;
      favBtn.setAttribute("aria-pressed", String(isFav));
      favBtn.setAttribute("aria-label", isFav ? "Remove from favorites" : "Add to favorites");
      favBtn.textContent = isFav ? "★" : "☆";
      portraitCol.appendChild(favBtn);

      // Right column: character info
      const content = document.createElement("div");
      content.className = "profile-content";

      const titleRow = document.createElement("div");
      titleRow.className = "profile-title-row";

      const h2 = document.createElement("h2");
      h2.className = "name";
      h2.textContent = char.name;

      const stamp = document.createElement("span");
      stamp.className = "faction-stamp";
      stamp.textContent = char.factionLabel;

      titleRow.appendChild(h2);
      titleRow.appendChild(stamp);
      content.appendChild(titleRow);

      if (char.epithet) {
        const tagline = document.createElement("p");
        tagline.className = "profile-tagline";
        tagline.textContent = char.epithet;
        content.appendChild(tagline);
      }

      // Tabs: Overview vs Trivia & Arcs
      const tabBar = document.createElement("div");
      tabBar.className = "detail-tabs";
      tabBar.setAttribute("role", "tablist");
      [
        { id: "overview", label: "Overview" },
        { id: "details", label: "Trivia & Arcs" }
      ].forEach(function (t) {
        const tb = document.createElement("button");
        tb.type = "button";
        const sel = state.activeTab === t.id;
        tb.className = "detail-tab" + (sel ? " is-active" : "");
        tb.dataset.action = "switch-tab";
        tb.dataset.tab = t.id;
        tb.setAttribute("role", "tab");
        tb.setAttribute("aria-selected", String(sel));
        tb.textContent = t.label;
        tabBar.appendChild(tb);
      });
      content.appendChild(tabBar);

      // Overview panel
      const overview = document.createElement("div");
      overview.className = "detail-panel";
      overview.dataset.panel = "overview";
      overview.hidden = state.activeTab !== "overview";

      const bio = document.createElement("p");
      bio.className = "profile-bio";
      bio.textContent = char.bio;
      overview.appendChild(bio);

      if (char.quickFacts) {
        const dl = document.createElement("dl");
        dl.className = "facts-list";
        [
          ["Birthday", char.quickFacts.birthday],
          ["Height", char.quickFacts.height],
          ["Weapon", char.quickFacts.weapon],
          ["Favorite", char.quickFacts.favorite]
        ].forEach(function (pair) {
          if (!pair[1]) return;
          const wrap = document.createElement("div");
          const dt = document.createElement("dt");
          dt.textContent = pair[0];
          const dd = document.createElement("dd");
          dd.textContent = pair[1];
          wrap.appendChild(dt);
          wrap.appendChild(dd);
          dl.appendChild(wrap);
        });
        overview.appendChild(dl);
      }

      if (char.quote && char.quote.text) {
        const bq = document.createElement("blockquote");
        bq.className = "profile-quote";
        bq.textContent = "“" + char.quote.text + "”";
        overview.appendChild(bq);
      }
      content.appendChild(overview);

      // Trivia & Arcs panel
      const details = document.createElement("div");
      details.className = "detail-panel";
      details.dataset.panel = "details";
      details.hidden = state.activeTab !== "details";

      if (Array.isArray(char.trivia) && char.trivia.length) {
        const ul = document.createElement("ul");
        ul.className = "trivia-list";
        char.trivia.forEach(function (t) {
          const li = document.createElement("li");
          li.textContent = t;
          ul.appendChild(li);
        });
        details.appendChild(ul);
      }

      if (Array.isArray(char.keyArcs) && char.keyArcs.length) {
        const tags = document.createElement("div");
        tags.className = "arc-tags";
        char.keyArcs.forEach(function (arc) {
          const span = document.createElement("span");
          span.className = "arc-tag";
          span.textContent = arc;
          tags.appendChild(span);
        });
        details.appendChild(tags);
      }
      content.appendChild(details);

      // Comic Voice Clip Box (plays real downloaded Gintama meme MP3s!)
      if (char.audioPath) {
        const audioSlot = document.createElement("div");
        audioSlot.className = "voice-clip-box";

        const head = document.createElement("div");
        head.className = "voice-clip-head";

        const label = document.createElement("span");
        label.className = "voice-clip-label";
        label.textContent = "🔊 " + (char.audioTitle || (char.name + " Voice Clip"));

        const badge = document.createElement("span");
        badge.className = "voice-clip-badge";
        badge.textContent = "Voice Clip";

        head.appendChild(label);
        head.appendChild(badge);

        const audio = document.createElement("audio");
        audio.controls = true;
        audio.preload = "metadata";
        audio.setAttribute("aria-label", char.name + " voice clip");

        const src = document.createElement("source");
        src.src = char.audioPath;
        src.type = "audio/mpeg";
        audio.appendChild(src);

        src.addEventListener("error", function () { audioSlot.remove(); });
        audio.addEventListener("error", function () { audioSlot.remove(); });

        audioSlot.appendChild(head);
        audioSlot.appendChild(audio);
        content.appendChild(audioSlot);
      }

      // Classic LEARN MORE link
      const actions = document.createElement("div");
      actions.className = "profile-actions";
      const learn = document.createElement("a");
      learn.className = "btn-learn-more";
      learn.href = char.wikiUrl;
      learn.target = "_blank";
      learn.rel = "noopener noreferrer";
      learn.textContent = "LEARN MORE";
      actions.appendChild(learn);
      content.appendChild(actions);

      article.appendChild(portraitCol);
      article.appendChild(content);
      return article;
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
      stageEl.appendChild(buildCard(activeChar));
      renderRail();

      if (!options.skipHashUpdate) syncUrl(activeChar.id);
    }

    function applyFilter(preferredId) {
      const prev = state.filtered[state.activeIndex];
      const keepId = preferredId || (prev ? prev.id : null);
      state.filtered = computeFiltered();
      if (keepId && state.filtered.length) {
        const idx = state.filtered.findIndex(function (c) { return c.id === keepId; });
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

    if (prevBtn) prevBtn.addEventListener("click", goPrev);
    if (nextBtn) nextBtn.addEventListener("click", goNext);
    if (randomBtn) randomBtn.addEventListener("click", goRandom);

    filtersEl.addEventListener("click", function (event) {
      const btn = event.target.closest("button[data-faction]");
      if (!btn || !VALID_FACTIONS.has(btn.dataset.faction)) return;
      state.faction = btn.dataset.faction;
      applyFilter();
    });

    railEl.addEventListener("click", function (event) {
      const btn = event.target.closest("button[data-index]");
      if (!btn) return;
      const idx = parseInt(btn.dataset.index, 10);
      if (!Number.isNaN(idx) && idx >= 0 && idx < state.filtered.length) {
        state.activeIndex = idx;
        render();
      }
    });

    stageEl.addEventListener("click", function (event) {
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
        const nextTab = btn.dataset.tab;
        if (nextTab === "overview" || nextTab === "details") {
          state.activeTab = nextTab;
          stageEl.querySelectorAll(".detail-tab").forEach(function (t) {
            const active = t.dataset.tab === nextTab;
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", String(active));
          });
          stageEl.querySelectorAll(".detail-panel").forEach(function (p) {
            p.hidden = p.dataset.panel !== nextTab;
          });
          const portraitImg = stageEl.querySelector(".profile-portrait-img");
          if (portraitImg) {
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
        }
      }
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.search = searchInput.value;
        applyFilter();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", function () {
        searchInput.value = "";
        state.search = "";
        applyFilter();
        searchInput.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.faction = "all";
        state.search = "";
        if (searchInput) searchInput.value = "";
        applyFilter();
      });
    }

    document.addEventListener("keydown", function (event) {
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
    stageEl.addEventListener("touchstart", function (e) {
      if (!e.changedTouches.length) return;
      touchX = e.changedTouches[0].clientX;
      touchY = e.changedTouches[0].clientY;
    }, { passive: true });
    stageEl.addEventListener("touchend", function (e) {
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
      const idx = state.filtered.findIndex(function (c) { return c.id === rawHash; });
      if (idx !== -1) {
        state.activeIndex = idx;
      } else if (!VALID_FACTIONS.has(qFaction)) {
        state.faction = "all";
        state.filtered = computeFiltered();
        const allIdx = state.filtered.findIndex(function (c) { return c.id === rawHash; });
        state.activeIndex = allIdx !== -1 ? allIdx : 0;
      }
    }

    window.addEventListener("hashchange", function () {
      const nextHash = safeDecode(window.location.hash.replace(/^#/, "")).toLowerCase();
      if (!nextHash || !validIds.has(nextHash)) return;
      let idx = state.filtered.findIndex(function (c) { return c.id === nextHash; });
      if (idx === -1) {
        state.faction = "all";
        state.search = "";
        if (searchInput) searchInput.value = "";
        state.filtered = computeFiltered();
        idx = state.filtered.findIndex(function (c) { return c.id === nextHash; });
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
