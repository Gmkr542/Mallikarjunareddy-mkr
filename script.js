"use strict";

const PORTFOLIO_TILES = [
  {
    id: "factygo",
    category: "projects",
    categoryLabel: "Project",
    title: "Factygo",
    subtitle: "Evidence-First AI Investigation Workspace",
    badge: "LIVE",
    live: true,
    description:
      "Evidence-first AI verification and citation auditor that verifies claims against live primary sources, checks math and timelines, and audits AI citations with deterministic confidence scoring.",
    highlights: [
      "Auto-detects DOIs, PMIDs, arXiv IDs, and URLs with live web retrieval and article parsing.",
      "Classifies sources as supporting, contradicting, or contextual with strength scores.",
      "Modular FastAPI backend (search_service, evidence_service, citation_auditor, verdict_service) with validated Pydantic JSON outputs and pytest suites."
    ],
    tags: ["FastAPI", "Next.js", "Groq API", "Pydantic", "pytest", "Render"],
    liveUrl: "https://factygo-web.onrender.com/",
    githubUrl: "https://github.com/Gmkr542/Factygo"
  },
  {
    id: "chatly",
    category: "projects",
    categoryLabel: "Project",
    title: "Chatly",
    subtitle: "Connect and Share — Realtime Social App",
    badge: "LIVE",
    live: true,
    description:
      "Responsive social network and real-time messaging platform with PostgreSQL Row-Level Security hardening, Group AI Insights, and automated CI/CD pipelines.",
    highlights: [
      "Email/password and OAuth sign-in, public/private profiles, follow requests, likes, comments, and bookmarks.",
      "Real-time direct and group chat with replies, message editing, delivery/read receipts, and Group AI Insights edge function.",
      "Incremental SQL migrations with PostgreSQL Row-Level Security (RLS), RPC functions, regression tests, and GitHub Actions."
    ],
    tags: ["React", "Vite", "Supabase", "PostgreSQL", "RLS", "Docker"],
    liveUrl: "https://chatly-vc54.onrender.com/",
    githubUrl: "https://github.com/Gmkr542/chatly"
  },
  {
    id: "bugfalse",
    category: "projects",
    categoryLabel: "Project",
    title: "BugFalse — ErrorHunter",
    subtitle: "AI-Powered Developer Debugging Workspace",
    badge: "LIVE",
    live: true,
    description:
      "Developer debugging workspace that analyzes Python code, explains runtime failures, generates corrected code, and surfaces practical code improvements.",
    highlights: [
      "Structured 5-step debugging loop: Detect -> Understand -> Diagnose -> Fix -> Verify.",
      "FastAPI routes supporting runtime code execution, GitHub repository URL imports, and Groq LLM inference.",
      "Graceful backend connection handling with reload-free live web preview."
    ],
    tags: ["Python", "FastAPI", "Groq API", "JavaScript", "HTML5", "CSS3"],
    liveUrl: "https://bugfalse.github.io/",
    githubUrl: "https://github.com/Gmkr542/Bugfalse"
  },
  {
    id: "resume",
    category: "all",
    categoryLabel: "Resume",
    title: "Gangi Reddy Malli Karjuna Reddy",
    subtitle: "Software & AI Developer Curriculum Vitae",
    badge: "CV",
    description:
      "Computer Science and Engineering developer experienced in Python, FastAPI, React, REST APIs, PostgreSQL, Supabase, and Groq LLM services with structured JSON outputs.",
    highlights: [
      "Full Name: Gangi Reddy Malli Karjuna Reddy",
      "Degree: B.Tech in Computer Science and Engineering, Tadipatri Engineering College (JNTUA)",
      "Email: gmkrs2003@gmail.com | Phone: +91 9392476668",
      "Location: Tadipatri, Andhra Pradesh, India"
    ],
    tags: ["Python", "FastAPI", "React", "Supabase", "Groq API", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/Gmkr542"
  },
  {
    id: "skill-lang",
    category: "skills",
    categoryLabel: "Skill",
    title: "Programming Languages",
    subtitle: "Python, JavaScript (ES6+), SQL, C",
    badge: "CORE",
    description:
      "Primary programming languages used across backend services, interactive frontend interfaces, and relational database queries.",
    tags: ["Python", "JavaScript (ES6+)", "SQL", "C"]
  },
  {
    id: "skill-ai",
    category: "skills",
    categoryLabel: "Skill",
    title: "AI & LLM Workflows",
    subtitle: "Groq API, Structured JSON, LangChain",
    badge: "AI",
    description:
      "Building deterministic, hallucination-resistant LLM pipelines with schema validation and heuristic fallbacks.",
    tags: [
      "Groq API",
      "Prompt Engineering",
      "Structured JSON Outputs",
      "Output Validation",
      "LangChain"
    ]
  },
  {
    id: "skill-backend",
    category: "skills",
    categoryLabel: "Skill",
    title: "Backend & REST APIs",
    subtitle: "FastAPI, Pydantic, Node.js, Supabase",
    badge: "API",
    description:
      "Designing modular REST APIs, realtime WebSocket/Supabase backends, and secure authentication workflows.",
    tags: ["FastAPI", "Pydantic", "Node.js", "Express.js", "REST APIs", "Supabase"]
  },
  {
    id: "skill-frontend",
    category: "skills",
    categoryLabel: "Skill",
    title: "Frontend Engineering",
    subtitle: "React.js, Vite, HTML5, CSS3",
    badge: "UI",
    description:
      "Creating responsive, accessible, component-driven web applications with modern CSS and JavaScript.",
    tags: ["React.js", "Vite", "HTML5", "CSS3", "Bootstrap", "Responsive Layouts"]
  },
  {
    id: "skill-db",
    category: "skills",
    categoryLabel: "Skill",
    title: "Databases & Security",
    subtitle: "PostgreSQL, MongoDB, Row-Level Security",
    badge: "DB",
    description:
      "Relational and document data modeling with strict PostgreSQL Row-Level Security (RLS) policy enforcement.",
    tags: ["PostgreSQL", "SQL", "MongoDB", "Row-Level Security (RLS)"]
  },
  {
    id: "skill-devops",
    category: "skills",
    categoryLabel: "Skill",
    title: "DevOps, Testing & Cloud",
    subtitle: "Docker, GitHub Actions, pytest, Render",
    badge: "OPS",
    description:
      "Automated regression testing, containerization, Git workflows, and cloud application deployment.",
    tags: [
      "pytest",
      "Git",
      "GitHub",
      "GitHub Actions",
      "Docker",
      "Postman",
      "Linux CLI",
      "Render"
    ]
  },
  {
    id: "edu-btech",
    category: "education",
    categoryLabel: "Education",
    title: "B.Tech in Computer Science & Engineering",
    subtitle: "Tadipatri Engineering College (JNTUA)",
    badge: "2022–2026",
    description:
      "Bachelor of Technology in Computer Science and Engineering affiliated to Jawaharlal Nehru Technological University Anantapur (JNTUA).",
    highlights: [
      "Institution: Tadipatri Engineering College (JNTUA)",
      "Coursework: 2022 – 2026",
      "Core Areas: Data Structures & Algorithms, Cloud Computing, Full-Stack & AI Systems"
    ]
  },
  {
    id: "edu-inter",
    category: "education",
    categoryLabel: "Education",
    title: "Intermediate (MPC)",
    subtitle: "Narayana Junior College, Anantapur",
    badge: "2019–2021",
    description:
      "Higher Secondary Education in Mathematics, Physics, and Chemistry.",
    highlights: [
      "Institution: Narayana Junior College, Anantapur",
      "Duration: 2019 – 2021"
    ]
  },
  {
    id: "edu-ssc",
    category: "education",
    categoryLabel: "Education",
    title: "Secondary School Certificate (SSC)",
    subtitle: "Narayana E-Techno School, Tadipatri",
    badge: "2018–2019",
    description: "Secondary School Certificate (10th Grade).",
    highlights: [
      "Institution: Narayana E-Techno School, Tadipatri",
      "Duration: 2018 – 2019"
    ]
  },
  {
    id: "cert-nptel",
    category: "achievements",
    categoryLabel: "Certification",
    title: "NPTEL Cloud Computing",
    subtitle: "Cloud Architecture & Virtualization",
    badge: "NPTEL",
    description:
      "Completed NPTEL SWAYAM certification covering cloud architecture, virtualization, and distributed computing systems."
  },
  {
    id: "ach-hackathon",
    category: "achievements",
    categoryLabel: "Achievement",
    title: "Inter-College Hackathon Prototype",
    subtitle: "Student Collaboration Web Portal",
    badge: "EVENT",
    description:
      "Built an interactive web portal prototype enabling inter-college student collaboration and project sharing."
  },
  {
    id: "ach-dsa",
    category: "achievements",
    categoryLabel: "Milestone",
    title: "50+ DSA Problems Solved",
    subtitle: "LeetCode & HackerRank",
    badge: "50+",
    description:
      "Solved 50+ data structures and algorithmic problem-solving challenges across LeetCode and HackerRank."
  },
  {
    id: "ach-oss",
    category: "achievements",
    categoryLabel: "Workflow",
    title: "Open-Source & CI/CD Workflows",
    subtitle: "GitHub Deployments & Actions",
    badge: "GIT",
    description:
      "Building, testing, and deploying production full-stack and AI applications on GitHub using feature branching, pull requests, and GitHub Actions."
  }
];

const CATEGORY_TITLES = {
  all: "All Portfolio Tiles",
  projects: "Live Projects",
  skills: "Technical Skills",
  education: "Education",
  achievements: "Certifications & Achievements"
};

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url, window.location.origin);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch (_) {
    return null;
  }
  return null;
}

class TilePortfolioApp {
  constructor(tiles) {
    this.tiles = tiles.map((tile) => ({
      ...tile,
      _corpus: [
        tile.title,
        tile.subtitle,
        tile.description,
        tile.categoryLabel,
        tile.badge,
        ...(tile.tags || []),
        ...(tile.highlights || [])
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
    }));

    this.state = {
      category: "all",
      searchQuery: "",
      selectedId: "factygo",
      theme: this.resolveInitialTheme()
    };

    this.dom = {
      tileGrid: document.getElementById("tileGrid"),
      sectionTitle: document.getElementById("sectionTitle"),
      itemCount: document.getElementById("itemCount"),
      inspectorPanel: document.getElementById("inspectorPanel"),
      searchInput: document.getElementById("searchInput"),
      openResumeBtn: document.getElementById("openResumeBtn"),
      themeToggleBtn: document.getElementById("themeToggleBtn"),
      themeIcon: document.getElementById("themeIcon"),
      toastRegion: document.getElementById("toastRegion"),
      pillButtons: Array.from(document.querySelectorAll(".pill-btn")),
      copyButtons: Array.from(document.querySelectorAll(".copy-chip"))
    };
  }

  resolveInitialTheme() {
    try {
      const saved = localStorage.getItem("gmkr_portfolio_theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {
      // Ignore storage access restrictions
    }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  applyTheme(theme) {
    this.state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    if (this.dom.themeIcon) {
      this.dom.themeIcon.innerHTML = theme === "dark" ? "&#9788;" : "&#9790;";
    }
    try {
      localStorage.setItem("gmkr_portfolio_theme", theme);
    } catch (_) {
      // Ignore storage access restrictions
    }
  }

  init() {
    this.applyTheme(this.state.theme);
    this.bindEvents();
    this.render();
  }

  showToast(message) {
    if (!this.dom.toastRegion) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    this.dom.toastRegion.appendChild(toast);
    window.setTimeout(() => {
      toast.remove();
    }, 2400);
  }

  async copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        helper.remove();
      }
      this.showToast(`Copied ${label}: ${text}`);
    } catch (_) {
      this.showToast(`Unable to copy ${label}`);
    }
  }

  getFilteredTiles() {
    const q = this.state.searchQuery.trim().toLowerCase();
    const terms = q ? q.split(/\s+/).filter(Boolean) : [];

    return this.tiles.filter((tile) => {
      const categoryMatch =
        this.state.category === "all" || tile.category === this.state.category;
      if (!categoryMatch) return false;
      if (terms.length === 0) return true;
      return terms.every((term) => tile._corpus.includes(term));
    });
  }

  setCategory(category) {
    if (!CATEGORY_TITLES[category]) return;
    this.state.category = category;
    this.render();
  }

  selectTile(id) {
    this.state.selectedId = id;
    this.render();
  }

  render() {
    this.updateCategoryPills();
    const visibleTiles = this.renderTiles();
    const selected =
      visibleTiles.find((t) => t.id === this.state.selectedId) ||
      this.tiles.find((t) => t.id === this.state.selectedId) ||
      visibleTiles[0] ||
      null;

    if (selected) {
      this.renderInspector(selected);
    } else {
      this.renderEmptyInspector();
    }
  }

  updateCategoryPills() {
    this.dom.pillButtons.forEach((btn) => {
      const isActive = btn.dataset.category === this.state.category;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  }

  renderTiles() {
    if (!this.dom.tileGrid) return [];
    const q = this.state.searchQuery.trim();
    const baseTitle = CATEGORY_TITLES[this.state.category] || "Portfolio Tiles";

    if (this.dom.sectionTitle) {
      this.dom.sectionTitle.textContent = q ? `${baseTitle} — "${q}"` : baseTitle;
    }

    const items = this.getFilteredTiles();

    if (this.dom.itemCount) {
      this.dom.itemCount.textContent = `${items.length} tile${items.length === 1 ? "" : "s"}`;
    }

    if (items.length === 0) {
      this.dom.tileGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching tiles</h3>
          <p>No portfolio tiles matched "${escapeHtml(q)}". Try another keyword or reset filters.</p>
          <button type="button" class="btn btn-secondary" id="clearFilterBtn">Reset Filters</button>
        </div>
      `;
      return items;
    }

    this.dom.tileGrid.innerHTML = items
      .map((item) => {
        const isSelected = this.state.selectedId === item.id;
        const liveUrl = sanitizeUrl(item.liveUrl);
        const githubUrl = sanitizeUrl(item.githubUrl);

        return `
          <article
            class="tile ${isSelected ? "selected" : ""}"
            data-id="${escapeHtml(item.id)}"
            role="option"
            aria-selected="${isSelected ? "true" : "false"}"
            tabindex="0"
          >
            <div>
              <div class="tile-top">
                <span class="tile-category ${item.category === "projects" ? "is-project" : ""}">${escapeHtml(item.categoryLabel)}</span>
                <span class="tile-badge ${item.live ? "live" : ""}">${escapeHtml(item.badge)}</span>
              </div>
              <h3 class="tile-title">${escapeHtml(item.title)}</h3>
              <p class="tile-subtitle">${escapeHtml(item.subtitle)}</p>
            </div>

            <div class="tile-bottom">
              ${
                Array.isArray(item.tags) && item.tags.length > 0
                  ? `<div class="tile-tags">${item.tags
                      .slice(0, 3)
                      .map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`)
                      .join("")}</div>`
                  : ""
              }
              ${
                liveUrl || githubUrl
                  ? `<div class="tile-launch-row">
                      ${
                        liveUrl
                          ? `<a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer" class="tile-launch-btn" data-external-link="true">Launch &#8599;</a>`
                          : ""
                      }
                      ${
                        githubUrl
                          ? `<a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener noreferrer" class="tile-source-btn" data-external-link="true">Source &#8599;</a>`
                          : ""
                      }
                    </div>`
                  : ""
              }
            </div>
          </article>
        `;
      })
      .join("");

    return items;
  }

  renderEmptyInspector() {
    if (!this.dom.inspectorPanel) return;
    this.dom.inspectorPanel.innerHTML = `
      <div class="inspector-empty">
        <h3>Select a Tile</h3>
        <p>Click any tile to view full details, highlights, and launch links.</p>
      </div>
    `;
  }

  renderInspector(item) {
    if (!this.dom.inspectorPanel) return;
    const liveUrl = sanitizeUrl(item.liveUrl);
    const githubUrl = sanitizeUrl(item.githubUrl);

    this.dom.inspectorPanel.innerHTML = `
      <div class="inspector-header">
        <div class="inspector-title">${escapeHtml(item.title)}</div>
        <div class="inspector-type">${escapeHtml(item.categoryLabel.toUpperCase())} &bull; ${escapeHtml(item.badge)}</div>
      </div>

      <p class="inspector-desc">${escapeHtml(item.description || item.subtitle)}</p>

      ${
        Array.isArray(item.highlights) && item.highlights.length > 0
          ? `
        <div class="inspector-section">
          <h4>Highlights</h4>
          <ul class="bullet-list">
            ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </div>`
          : ""
      }

      ${
        Array.isArray(item.tags) && item.tags.length > 0
          ? `
        <div class="inspector-section">
          <h4>Tech Stack</h4>
          <div class="chip-wrap">
            ${item.tags.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>`
          : ""
      }

      ${
        liveUrl || githubUrl
          ? `<div class="inspector-actions">
              ${
                liveUrl
                  ? `<a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Launch Live App &#8599;</a>`
                  : ""
              }
              ${
                githubUrl
                  ? `<a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">View GitHub Source &#8599;</a>`
                  : ""
              }
            </div>`
          : ""
      }
    `;
  }

  bindEvents() {
    this.dom.themeToggleBtn?.addEventListener("click", () => {
      const next = this.state.theme === "dark" ? "light" : "dark";
      this.applyTheme(next);
      this.showToast(`Switched to ${next} theme`);
    });

    this.dom.pillButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.category) {
          this.setCategory(btn.dataset.category);
        }
      });
    });

    this.dom.searchInput?.addEventListener("input", (e) => {
      this.state.searchQuery = e.target.value;
      this.render();
    });

    this.dom.tileGrid?.addEventListener("click", (e) => {
      if (e.target.closest("[data-external-link]")) {
        return;
      }
      if (e.target.closest("#clearFilterBtn")) {
        this.state.category = "all";
        this.state.searchQuery = "";
        if (this.dom.searchInput) this.dom.searchInput.value = "";
        this.render();
        return;
      }
      const tileEl = e.target.closest(".tile");
      if (tileEl && tileEl.dataset.id) {
        this.selectTile(tileEl.dataset.id);
      }
    });

    this.dom.tileGrid?.addEventListener("dblclick", (e) => {
      if (e.target.closest("[data-external-link]")) return;
      const tileEl = e.target.closest(".tile");
      if (!tileEl) return;
      const item = this.tiles.find((t) => t.id === tileEl.dataset.id);
      const targetUrl = sanitizeUrl(item?.liveUrl || item?.githubUrl);
      if (targetUrl) {
        window.open(targetUrl, "_blank", "noopener,noreferrer");
      }
    });

    this.dom.tileGrid?.addEventListener("keydown", (e) => {
      const tileEl = e.target.closest(".tile");
      if (!tileEl) return;
      const tiles = Array.from(this.dom.tileGrid.querySelectorAll(".tile"));
      const currentIndex = tiles.indexOf(tileEl);

      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const item = this.tiles.find((t) => t.id === tileEl.dataset.id);
        if (!item) return;
        this.selectTile(item.id);
        if (e.key === "Enter") {
          const targetUrl = sanitizeUrl(item.liveUrl || item.githubUrl);
          if (targetUrl) {
            window.open(targetUrl, "_blank", "noopener,noreferrer");
          }
        }
        return;
      }

      if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        const delta = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
        const nextIndex = (currentIndex + delta + tiles.length) % tiles.length;
        const nextTile = tiles[nextIndex];
        if (nextTile && nextTile.dataset.id) {
          nextTile.focus();
          this.selectTile(nextTile.dataset.id);
        }
      }
    });

    this.dom.openResumeBtn?.addEventListener("click", () => {
      this.state.category = "all";
      this.state.searchQuery = "";
      if (this.dom.searchInput) this.dom.searchInput.value = "";
      this.selectTile("resume");
      this.dom.inspectorPanel?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    this.dom.copyButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.dataset.copy;
        const label = value && value.includes("@") ? "email" : "phone";
        if (value) this.copyText(value, label);
      });
    });

    document.addEventListener("keydown", (e) => {
      const targetTag = document.activeElement?.tagName;
      const isTyping = targetTag === "INPUT" || targetTag === "TEXTAREA";

      if (e.key === "/" && !isTyping) {
        e.preventDefault();
        this.dom.searchInput?.focus();
        this.dom.searchInput?.select();
        return;
      }

      if (e.key === "Escape") {
        if (this.state.searchQuery) {
          this.state.searchQuery = "";
          if (this.dom.searchInput) this.dom.searchInput.value = "";
          this.render();
        } else if (isTyping) {
          document.activeElement.blur();
        }
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const app = new TilePortfolioApp(PORTFOLIO_TILES);
  app.init();
});
