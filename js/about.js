/* About page: factions list, filterable story arcs, and Gintama trivia quiz */
(function () {
  "use strict";

  function renderFactions(factions, characters) {
    const grid = document.getElementById("factions-grid");
    if (!grid || !Array.isArray(factions)) return;

    const counts = {};
    (characters || []).forEach(function (c) {
      counts[c.faction] = (counts[c.faction] || 0) + 1;
    });

    grid.textContent = "";
    factions.forEach(function (f) {
      const card = document.createElement("article");
      card.className = "faction-card";
      if (f.color) card.style.borderTopColor = f.color;

      const h3 = document.createElement("h3");
      h3.textContent = f.name;

      const jp = document.createElement("span");
      jp.className = "faction-jp";
      jp.textContent = f.japaneseName || "";

      const desc = document.createElement("p");
      desc.textContent = f.description || "";

      const foot = document.createElement("div");
      foot.className = "faction-foot";

      const n = counts[f.id] || 0;
      const count = document.createElement("span");
      count.textContent = n + (n === 1 ? " character" : " characters");

      const link = document.createElement("a");
      link.className = "link";
      link.href = "profiles.html?faction=" + encodeURIComponent(f.id);
      link.textContent = "View →";

      foot.appendChild(count);
      foot.appendChild(link);
      card.appendChild(h3);
      card.appendChild(jp);
      card.appendChild(desc);
      card.appendChild(foot);
      grid.appendChild(card);
    });
  }

  function initArcs(arcs, characters) {
    const listEl = document.getElementById("arcs-timeline");
    const filtersEl = document.getElementById("arc-filters");
    if (!listEl || !Array.isArray(arcs)) return;

    const charMap = new Map();
    (characters || []).forEach(function (c) { charMap.set(c.id, c); });

    let activeCat = "all";

    function render() {
      const items = activeCat === "all"
        ? arcs
        : arcs.filter(function (a) { return a.category === activeCat; });

      listEl.textContent = "";
      items.forEach(function (arc) {
        const row = document.createElement("article");
        row.className = "arc-item";

        const top = document.createElement("div");
        top.className = "arc-top";

        const h3 = document.createElement("h3");
        h3.textContent = arc.title;

        const ep = document.createElement("span");
        ep.className = "arc-ep";
        ep.textContent = arc.episodes;

        top.appendChild(h3);
        top.appendChild(ep);

        const p = document.createElement("p");
        p.textContent = arc.summary;

        row.appendChild(top);
        row.appendChild(p);

        if (Array.isArray(arc.featuredCharacters) && arc.featuredCharacters.length) {
          const chars = document.createElement("div");
          chars.className = "arc-chars";
          arc.featuredCharacters.forEach(function (id) {
            const c = charMap.get(id);
            if (!c) return;
            const a = document.createElement("a");
            a.className = "arc-char-link";
            a.href = "profiles.html#" + encodeURIComponent(c.id);
            a.textContent = c.name;
            chars.appendChild(a);
          });
          if (chars.children.length) row.appendChild(chars);
        }

        listEl.appendChild(row);
      });
    }

    if (filtersEl) {
      filtersEl.addEventListener("click", function (event) {
        const btn = event.target.closest("button[data-category]");
        if (!btn) return;
        activeCat = btn.dataset.category;
        filtersEl.querySelectorAll("button[data-category]").forEach(function (b) {
          const active = b.dataset.category === activeCat;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        render();
      });
    }

    render();
  }

  function initQuiz(questions, ranks) {
    const qView = document.getElementById("quiz-question-view");
    const rView = document.getElementById("quiz-result-view");
    const progEl = document.getElementById("quiz-progress-label");
    const scoreEl = document.getElementById("quiz-live-score");
    const bestEl = document.getElementById("quiz-best-score");
    const qTextEl = document.getElementById("quiz-question-text");
    const optsEl = document.getElementById("quiz-options");
    const fbEl = document.getElementById("quiz-feedback");
    const nextBtn = document.getElementById("quiz-next-btn");
    const rankEl = document.getElementById("quiz-rank-title");
    const finalEl = document.getElementById("quiz-final-score");
    const commentEl = document.getElementById("quiz-rank-comment");
    const restartBtn = document.getElementById("quiz-restart-btn");

    if (!qView || !optsEl || !Array.isArray(questions) || !questions.length) return;

    const app = window.GintamaApp || {
      storage: { get: function (_k, fb) { return fb; }, set: function () { return false; } }
    };

    const total = questions.length;
    let idx = 0;
    let score = 0;
    let answered = false;

    function updateBest() {
      if (!bestEl) return;
      const saved = app.storage.get("quiz_best", null);
      if (typeof saved === "number" && saved >= 0 && saved <= total) {
        bestEl.textContent = "Best: " + saved + " / " + total;
        bestEl.hidden = false;
      }
    }

    function renderQuestion() {
      answered = false;
      const q = questions[idx];
      qView.hidden = false;
      if (rView) rView.hidden = true;
      if (progEl) progEl.textContent = "Question " + (idx + 1) + " of " + total;
      if (scoreEl) scoreEl.textContent = "Score: " + score;
      if (qTextEl) qTextEl.textContent = q.question;
      if (fbEl) {
        fbEl.hidden = true;
        fbEl.textContent = "";
      }
      if (nextBtn) {
        nextBtn.hidden = true;
        nextBtn.textContent = idx === total - 1 ? "See Results" : "Next Question";
      }

      optsEl.textContent = "";
      q.options.forEach(function (label, i) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-opt";
        btn.dataset.optionIndex = String(i);
        btn.textContent = label;
        optsEl.appendChild(btn);
      });
    }

    function showResult() {
      qView.hidden = true;
      if (rView) rView.hidden = false;
      if (progEl) progEl.textContent = "Finished";
      if (scoreEl) scoreEl.textContent = "Score: " + score + " / " + total;

      const prevBest = app.storage.get("quiz_best", null);
      if (typeof prevBest !== "number" || score > prevBest) {
        app.storage.set("quiz_best", score);
      }
      updateBest();

      const match = (ranks || []).find(function (r) {
        return score >= r.minScore && score <= r.maxScore;
      }) || { rank: "Gintama Fan", comment: "Nice run!" };

      if (rankEl) rankEl.textContent = match.rank;
      if (finalEl) finalEl.textContent = "You got " + score + " out of " + total + " right.";
      if (commentEl) commentEl.textContent = match.comment;
    }

    optsEl.addEventListener("click", function (event) {
      if (answered) return;
      const btn = event.target.closest("button[data-option-index]");
      if (!btn) return;
      const chosen = parseInt(btn.dataset.optionIndex, 10);
      if (Number.isNaN(chosen)) return;

      answered = true;
      const q = questions[idx];
      const ok = chosen === q.answerIndex;
      if (ok) score += 1;

      optsEl.querySelectorAll("button[data-option-index]").forEach(function (b) {
        const i = parseInt(b.dataset.optionIndex, 10);
        b.disabled = true;
        if (i === q.answerIndex) b.classList.add("is-correct");
        else if (i === chosen && !ok) b.classList.add("is-wrong");
      });

      if (scoreEl) scoreEl.textContent = "Score: " + score;
      if (fbEl) {
        fbEl.hidden = false;
        fbEl.className = "quiz-feedback " + (ok ? "is-correct" : "is-wrong");
        fbEl.textContent = (ok ? "✓ Correct! " : "✕ Not quite. ") + (q.explanation || "");
      }
      if (nextBtn) {
        nextBtn.hidden = false;
        nextBtn.focus();
      }
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        if (!answered) return;
        if (idx + 1 < total) {
          idx += 1;
          renderQuestion();
        } else {
          showResult();
        }
      });
    }

    if (restartBtn) {
      restartBtn.addEventListener("click", function () {
        idx = 0;
        score = 0;
        renderQuestion();
        const first = optsEl.querySelector("button[data-option-index]");
        if (first) first.focus();
      });
    }

    updateBest();
    renderQuestion();
  }

  document.addEventListener("DOMContentLoaded", function () {
    const data = window.GintamaData || {};
    renderFactions(data.factions, data.characters);
    initArcs(data.arcs, data.characters);
    initQuiz(data.quiz, data.quizRanks);
  });
})();
