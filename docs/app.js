(function () {
  const papers = window.CWM_PAPERS || [];
  const meta = window.CWM_META || {};

  const PAGE_CONFIG = {
    overview: {
      eyebrow: "CODE AGENT × GENERATIVE RENDERING",
      title: "Awesome Code World Models",
      desc: "Curated visual showcase of Code World Models (CWM) that decouple executable WorldState from neural video rendering, alongside benchmarks and agentic 3D/video pipelines."
    },
    core: {
      eyebrow: "CORE PARADIGM · WORLDSTATE + NEURAL RENDERER",
      title: "Core Code World Models",
      desc: "Methods where coding agents, rule graphs, or lightweight engines maintain persistent, editable WorldState and condition DiT / video diffusion models strictly for visual rendering."
    },
    benchmarks: {
      eyebrow: "EVALUATION & DATA INFRASTRUCTURE",
      title: "Datasets & Benchmarks",
      desc: "Benchmarks and datasets for proxy-guided video generation, executable 3D/4D scene reconstruction, rule-render alignment, and long-horizon world memory."
    },
    extended: {
      eyebrow: "COMPATIBLE AGENTIC PIPELINES",
      title: "Extended 3D & Code-Driven Video",
      desc: "Representative frameworks using coding agents for programmatic video synthesis, playable game creation, and executable Blender / Three.js / UE 3D scene modeling."
    },
    leaderboard: {
      eyebrow: "COMMUNITY IMPACT · GITHUB STARS & GOOGLE SCHOLAR",
      title: "Impact Leaderboard",
      desc: "Open-source repositories ranked by verified GitHub Stars (snapshot on " + (meta.updatedAt || "2026-11-30") + ") with live badges and direct Google Scholar citation links."
    }
  };

  const CAT_LABELS = {
    core: "Core CWM",
    benchmarks: "Benchmark",
    extended: "Extended"
  };

  let state = {
    page: "overview",
    query: "",
    subfilter: "all",
    sort: "date"
  };

  const elHero = document.getElementById("pageHero");
  const elControls = document.getElementById("controlsBar");
  const elSubFilters = document.getElementById("subFilters");
  const elContent = document.getElementById("pageContent");
  const elSearch = document.getElementById("searchInput");
  const elSort = document.getElementById("sortSelect");
  const elModal = document.getElementById("paperModal");

  // Theme initialization
  const savedTheme = localStorage.getItem("cwm-theme");
  if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  document.getElementById("themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("cwm-theme", next);
  });

  // Update counts & footer date
  document.getElementById("count-core").textContent = papers.filter(p => p.category === "core").length;
  document.getElementById("count-benchmarks").textContent = papers.filter(p => p.category === "benchmarks").length;
  document.getElementById("count-extended").textContent = papers.filter(p => p.category === "extended").length;
  if (meta.updatedAt) {
    document.getElementById("updatedAt").textContent = meta.updatedAt;
  }

  function scholarUrl(title) {
    return "https://scholar.google.com/scholar?q=" + encodeURIComponent('"' + title + '"');
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatStars(n) {
    if (n === null || n === undefined) return "";
    return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(n);
  }

  function parsePageFromHash() {
    const raw = (window.location.hash || "#/overview").replace(/^#\/?/, "").toLowerCase();
    return PAGE_CONFIG[raw] ? raw : "overview";
  }

  function renderLinks(p) {
    const items = [];
    const l = p.links || {};
    if (l.paper) items.push(`<a class="link-pill primary" href="${l.paper}" target="_blank" rel="noopener">Paper</a>`);
    if (l.code) items.push(`<a class="link-pill" href="${l.code}" target="_blank" rel="noopener">Code</a>`);
    if (l.project) items.push(`<a class="link-pill" href="${l.project}" target="_blank" rel="noopener">Project</a>`);
    if (l.dataset) items.push(`<a class="link-pill" href="${l.dataset}" target="_blank" rel="noopener">Dataset</a>`);
    if (l.model) items.push(`<a class="link-pill" href="${l.model}" target="_blank" rel="noopener">Model</a>`);
    if (l.blog) items.push(`<a class="link-pill" href="${l.blog}" target="_blank" rel="noopener">Blog</a>`);
    items.push(`<a class="link-pill" href="${scholarUrl(p.title)}" target="_blank" rel="noopener">Scholar</a>`);
    return items.join("");
  }

  function renderCard(p) {
    const starBadge = (p.stars !== null && p.stars !== undefined)
      ? `<span class="pill pill-star">★ ${formatStars(p.stars)}</span>`
      : "";
    return `
      <article class="paper-card" data-id="${escapeHtml(p.id)}">
        <div class="cover-box" data-preview="${escapeHtml(p.id)}">
          <img src="${escapeHtml(p.cover)}" alt="${escapeHtml(p.name)} cover" loading="lazy" />
          <div class="cover-overlay-top">
            <span class="pill pill-${p.category}">${CAT_LABELS[p.category] || p.category}</span>
            ${starBadge}
          </div>
          <span class="cover-date">${escapeHtml(p.venue)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-name">${escapeHtml(p.name)}</h3>
          <p class="card-title" title="${escapeHtml(p.title)}">${escapeHtml(p.title)}</p>
          <p class="card-summary">${escapeHtml(p.summary)}</p>
          <div class="card-links">${renderLinks(p)}</div>
        </div>
      </article>
    `;
  }

  function filterAndSort(list) {
    const q = state.query.trim().toLowerCase();
    let res = list.filter(p => {
      if (state.subfilter !== "all") {
        if (state.page === "overview" || state.page === "leaderboard") {
          if (p.category !== state.subfilter) return false;
        } else {
          if (p.subcategory !== state.subfilter) return false;
        }
      }
      if (!q) return true;
      const hay = [p.name, p.title, p.summary, p.venue, p.subcategory, p.repo || ""].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (state.sort === "stars") {
      res.sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1) || b.date.localeCompare(a.date));
    } else if (state.sort === "name") {
      res.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      res.sort((a, b) => b.date.localeCompare(a.date) || (b.stars ?? -1) - (a.stars ?? -1));
    }
    return res;
  }

  function renderHero() {
    const cfg = PAGE_CONFIG[state.page];
    const totalStars = papers.reduce((acc, p) => acc + (p.stars || 0), 0);
    const statsHtml = state.page === "overview" ? `
      <div class="stats-row">
        <a href="#/core" class="stat-card">
          <span class="stat-val">${papers.filter(p => p.category === "core").length}</span>
          <span class="stat-label">Core CWM Papers</span>
        </a>
        <a href="#/benchmarks" class="stat-card">
          <span class="stat-val">${papers.filter(p => p.category === "benchmarks").length}</span>
          <span class="stat-label">Datasets & Benchmarks</span>
        </a>
        <a href="#/extended" class="stat-card">
          <span class="stat-val">${papers.filter(p => p.category === "extended").length}</span>
          <span class="stat-label">Extended 3D / Video</span>
        </a>
        <a href="#/leaderboard" class="stat-card">
          <span class="stat-val">${(totalStars / 1000).toFixed(1)}k+</span>
          <span class="stat-label">Tracked GitHub Stars</span>
        </a>
      </div>
    ` : "";

    elHero.innerHTML = `
      <div class="hero-inner">
        <div class="hero-eyebrow">${cfg.eyebrow}</div>
        <h1>${cfg.title}</h1>
        <p class="hero-desc">${cfg.desc}</p>
        ${statsHtml}
      </div>
    `;
  }

  function renderSubFilters() {
    let chips = [];
    if (state.page === "overview" || state.page === "leaderboard") {
      chips = [
        { val: "all", label: "All" },
        { val: "core", label: "Core CWM" },
        { val: "benchmarks", label: "Benchmarks" },
        { val: "extended", label: "Extended 3D/Video" }
      ];
    } else if (state.page === "benchmarks") {
      chips = [
        { val: "all", label: "All" },
        { val: "Benchmarks", label: "Benchmarks" },
        { val: "Datasets", label: "Datasets" }
      ];
    } else if (state.page === "extended") {
      chips = [
        { val: "all", label: "All" },
        { val: "Code-Driven Video & Game", label: "Code-Driven Video & Game" },
        { val: "Executable 3D & Mesh", label: "Executable 3D & Mesh" }
      ];
    }

    elSubFilters.innerHTML = chips.map(c =>
      `<button type="button" class="chip ${state.subfilter === c.val ? "active" : ""}" data-sub="${escapeHtml(c.val)}">${escapeHtml(c.label)}</button>`
    ).join("");

    elSubFilters.querySelectorAll(".chip").forEach(btn => {
      btn.addEventListener("click", () => {
        state.subfilter = btn.dataset.sub;
        renderContent();
        renderSubFilters();
      });
    });
  }

  function renderLeaderboard() {
    const withRepos = papers.filter(p => p.repo && p.stars !== null && p.stars !== undefined);
    const prevSort = state.sort;
    const list = filterAndSort(withRepos);
    if (prevSort === "date") {
      // On leaderboard, default ordering is stars desc unless user chose date/name explicitly
    }
    if (!list.length) {
      elContent.innerHTML = `<div class="empty-state">No matching open-source repositories found.</div>`;
      return;
    }

    const rows = list.map((p, idx) => `
      <tr>
        <td class="lb-rank ${idx < 3 ? "top-3" : ""}">#${idx + 1}</td>
        <td>
          <div class="lb-project">
            <img class="lb-thumb" src="${escapeHtml(p.cover)}" alt="${escapeHtml(p.name)}" data-preview="${escapeHtml(p.id)}" loading="lazy" />
            <div>
              <strong>${escapeHtml(p.name)}</strong>
              <div style="font-size:0.78rem;color:var(--text-soft);">${escapeHtml(p.title)}</div>
            </div>
          </div>
        </td>
        <td><span class="cat-tag ${p.category}">${CAT_LABELS[p.category]}</span></td>
        <td style="font-family:'JetBrains Mono',monospace;font-size:0.8rem;white-space:nowrap;">${escapeHtml(p.date.slice(0, 7))}</td>
        <td class="lb-stars">★ ${p.stars.toLocaleString()}</td>
        <td>
          <a class="link-pill" href="${scholarUrl(p.title)}" target="_blank" rel="noopener">Google Scholar ↗</a>
        </td>
        <td>
          <div class="card-links">${renderLinks(p)}</div>
        </td>
      </tr>
    `).join("");

    elContent.innerHTML = `
      <div class="lb-card">
        <div class="lb-table-wrap">
          <table class="lb-table">
            <thead>
              <tr>
                <th style="text-align:center;">Rank</th>
                <th>Project / Paper</th>
                <th>Category</th>
                <th>Release</th>
                <th>GitHub Stars</th>
                <th>Citations</th>
                <th>Links</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderContent() {
    if (state.page === "leaderboard") {
      renderLeaderboard();
      bindPreviewTriggers();
      return;
    }

    if (state.page === "overview" && !state.query && state.subfilter === "all" && state.sort === "date") {
      const sections = [
        { key: "core", title: "Core Paradigm: Code World Models", href: "#/core", limit: 6 },
        { key: "benchmarks", title: "Datasets & Benchmarks", href: "#/benchmarks", limit: 6 },
        { key: "extended", title: "Extended Directions: Agentic 3D & Video", href: "#/extended", limit: 6 }
      ];
      elContent.innerHTML = sections.map(sec => {
        const subset = papers
          .filter(p => p.category === sec.key)
          .sort((a, b) => b.date.localeCompare(a.date) || (b.stars ?? -1) - (a.stars ?? -1));
        return `
          <div class="section-heading">
            <h2>${sec.title}</h2>
            <a class="section-link" href="${sec.href}">View all ${subset.length} papers →</a>
          </div>
          <div class="paper-grid">${subset.slice(0, sec.limit).map(renderCard).join("")}</div>
        `;
      }).join("");
      bindPreviewTriggers();
      return;
    }

    const base = state.page === "overview" ? papers : papers.filter(p => p.category === state.page);
    const filtered = filterAndSort(base);
    if (!filtered.length) {
      elContent.innerHTML = `<div class="empty-state">No papers match your current search or filter.</div>`;
      return;
    }
    elContent.innerHTML = `<div class="paper-grid">${filtered.map(renderCard).join("")}</div>`;
    bindPreviewTriggers();
  }

  function openModal(id) {
    const p = papers.find(x => x.id === id);
    if (!p) return;
    document.getElementById("modalCover").src = p.cover;
    document.getElementById("modalCover").alt = p.title;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalSummary").textContent = p.summary;
    document.getElementById("modalLinks").innerHTML = renderLinks(p);
    const badges = [
      `<span class="cat-tag ${p.category}">${CAT_LABELS[p.category]}</span>`,
      `<span class="link-pill">${escapeHtml(p.venue)} (${escapeHtml(p.date)})</span>`
    ];
    if (p.stars !== null && p.stars !== undefined) {
      badges.push(`<span class="link-pill" style="color:var(--star-color);">★ ${p.stars.toLocaleString()} Stars</span>`);
    }
    document.getElementById("modalBadges").innerHTML = badges.join("");
    elModal.classList.add("open");
    elModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    elModal.classList.remove("open");
    elModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function bindPreviewTriggers() {
    elContent.querySelectorAll("[data-preview]").forEach(node => {
      node.addEventListener("click", () => openModal(node.dataset.preview));
    });
  }

  document.getElementById("modalBackdrop").addEventListener("click", closeModal);
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && elModal.classList.contains("open")) closeModal();
  });

  elSearch.addEventListener("input", () => {
    state.query = elSearch.value;
    renderContent();
  });

  elSort.addEventListener("change", () => {
    state.sort = elSort.value;
    renderContent();
  });

  function syncRoute() {
    const nextPage = parsePageFromHash();
    state.page = nextPage;
    state.subfilter = "all";
    state.sort = nextPage === "leaderboard" ? "stars" : "date";
    elSort.value = state.sort;

    document.querySelectorAll(".nav-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.page === nextPage);
    });

    elControls.style.display = "block";
    renderHero();
    renderSubFilters();
    renderContent();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  window.addEventListener("hashchange", syncRoute);
  syncRoute();
})();
