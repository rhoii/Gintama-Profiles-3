/* About page: factions grid, filterable story arcs, and Gintama trivia quiz */
(function () {
  "use strict";

  function renderFactions(factions, characters, el) {
    const grid = document.getElementById("factions-grid");
    if (!grid || !Array.isArray(factions)) return;

    const counts = {};
    (characters || []).forEach((c) => {
      counts[c.faction] = (counts[c.faction] || 0) + 1;
    });

    grid.textContent = "";
    factions.forEach((f) => {
      const n = counts[f.id] || 0;
      const card = el("article", { className: "faction-card" }, [
        el("h3", { text: f.name }),
        el("span", { className: "faction-jp", text: f.japaneseName || "" }),
        el("p", { text: f.description || "" }),
        el("div", { className: "faction-foot" }, [
          el("span", { text: n + (n === 1 ? " character" : " characters") }),
          el("a", {
            className: "link",
            href: "profiles.html?faction=" + encodeURIComponent(f.id),
            text: "View →"
          })
        ])
      ]);
      if (f.color) card.style.borderTopColor = f.color;
      grid.appendChild(card);
    });
  }

  function initArcs(arcs, characters, el) {
    const listEl = document.getElementById("arcs-timeline");
    const filtersEl = document.getElementById("arc-filters");
    if (!listEl || !Array.isArray(arcs)) return;

    const charMap = new Map((characters || []).map((c) => [c.id, c]));
    let activeCat = "all";

    function render() {
      const items = activeCat === "all"
        ? arcs
        : arcs.filter((a) => a.category === activeCat);

      listEl.textContent = "";
      items.forEach((arc) => {
        const charLinks = (arc.featuredCharacters || [])
          .map((id) => charMap.get(id))
          .filter(Boolean)
          .map((c) => el("a", {
            className: "arc-char-link",
            href: "profiles.html#" + encodeURIComponent(c.id),
            text: c.name
          }));

        const row = el("article", { className: "arc-item" }, [
          el("div", { className: "arc-top" }, [
            el("h3", { text: arc.title }),
            el("span", { className: "arc-ep", text: arc.episodes })
          ]),
          el("p", { text: arc.summary }),
          charLinks.length ? el("div", { className: "arc-chars" }, charLinks) : null
        ]);

        listEl.appendChild(row);
      });
    }

    if (filtersEl) {
      filtersEl.addEventListener("click", (event) => {
        const btn = event.target.closest("button[data-category]");
        if (!btn) return;
        activeCat = btn.dataset.category;
        filtersEl.querySelectorAll("button[data-category]").forEach((b) => {
          const active = b.dataset.category === activeCat;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        render();
      });
    }

    render();
  }

  function initQuiz(questions, ranks, app) {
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
      q.options.forEach((label, i) => {
        optsEl.appendChild(app.el("button", {
          type: "button",
          className: "quiz-opt",
          dataset: { optionIndex: String(i) },
          text: label
        }));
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

      const match = (ranks || []).find((r) => score >= r.minScore && score <= r.maxScore)
        || { rank: "Gintama Fan", comment: "Nice run!" };

      if (rankEl) rankEl.textContent = match.rank;
      if (finalEl) finalEl.textContent = "You got " + score + " out of " + total + " right.";
      if (commentEl) commentEl.textContent = match.comment;
    }

    optsEl.addEventListener("click", (event) => {
      if (answered) return;
      const btn = event.target.closest("button[data-option-index]");
      if (!btn) return;
      const chosen = parseInt(btn.dataset.optionIndex, 10);
      if (Number.isNaN(chosen)) return;

      answered = true;
      const q = questions[idx];
      const ok = chosen === q.answerIndex;
      if (ok) score += 1;

      optsEl.querySelectorAll("button[data-option-index]").forEach((b) => {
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
      nextBtn.addEventListener("click", () => {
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
      restartBtn.addEventListener("click", () => {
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

  document.addEventListener("DOMContentLoaded", () => {
    const data = window.GintamaData || {};
    const app = window.GintamaApp;
    if (!app) return;

    renderFactions(data.factions, data.characters, app.el);
    initArcs(data.arcs, data.characters, app.el);
    initQuiz(data.quiz, data.quizRanks, app);
  });
})();
