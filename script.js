"use strict";

const PROFILE_CONFIG = {
  monogram: "GR",
  name: "Gangi Reddy Malli Karjuna Reddy",
  role: "Software & AI Developer • @Gmkr542",
  availability: "Open to Software & AI Roles",
  location: "Tadipatri, Andhra Pradesh, India",
  email: "gmkrs2003@gmail.com",
  phone: "+91 9392476668",
  githubHandle: "github.com/Gmkr542",
  githubUrl: "https://github.com/Gmkr542",
  summary:
    "Computer Science and Engineering developer experienced in Python, FastAPI, React, REST APIs, PostgreSQL, Supabase, and Groq LLM workflows with validated structured JSON outputs and deterministic scoring.",
  coreStack: [
    "Python",
    "JavaScript",
    "FastAPI",
    "React",
    "Groq API",
    "Pydantic",
    "PostgreSQL",
    "Supabase",
    "Docker",
    "pytest"
  ],
  education: {
    degree: "B.Tech — Computer Science & Engineering",
    period: "2022–2026",
    institution: "Tadipatri Engineering College (Affiliated to JNTUA)"
  },
  resumeHighlights: [
    "NPTEL Cloud Computing Certification",
    "50+ DSA Problems Solved (LeetCode & HackerRank)",
    "Inter-College Hackathon Collaboration Portal Prototype"
  ]
};

const PORTFOLIO_TILES = [
  {
    id: "factygo",
    category: "projects",
    categoryLabel: "Project",
    title: "Factygo",
    subtitle: "Evidence-First AI Investigation Workspace",
    shortResumeDesc:
      "Evidence-first AI verification & citation auditor with DOI/PMID/arXiv detection and deterministic verdict scoring.",
    badge: "LIVE",
    live: true,
    featured: true,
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
    shortResumeDesc:
      "Real-time social network & messaging app hardened with PostgreSQL Row-Level Security and Group AI Insights.",
    badge: "LIVE",
    live: true,
    featured: true,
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
    shortResumeDesc:
      "AI debugging workspace running a 5-step Detect-to-Verify pipeline with FastAPI and Groq inference.",
    badge: "LIVE",
    live: true,
    featured: true,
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
    id: "skill-fullstack",
    category: "skills",
    categoryLabel: "Skill",
    title: "Full-Stack Web Engineering",
    subtitle: "Python, JavaScript, FastAPI, React & Node.js",
    badge: "STACK",
    description:
      "End-to-end application development pairing modular FastAPI and Node.js REST backends with responsive React and Vite interfaces.",
    highlights: [
      "Languages: Python, JavaScript (ES6+), SQL, C.",
      "Backend: FastAPI, Pydantic, Node.js, Express.js, REST APIs, Supabase.",
      "Frontend: React.js, Vite, HTML5, CSS3, Bootstrap, Responsive Layouts."
    ],
    tags: ["Python", "JavaScript", "FastAPI", "React", "Vite", "Node.js", "Pydantic"]
  },
  {
    id: "skill-ai-data",
    category: "skills",
    categoryLabel: "Skill",
    title: "Deterministic AI & Databases",
    subtitle: "Groq API, Structured JSON, PostgreSQL & RLS",
    badge: "AI & DB",
    description:
      "Hallucination-resistant LLM workflows backed by strict JSON schema validation, heuristic fallbacks, and Row-Level Security databases.",
    highlights: [
      "AI Workflows: Groq API, Prompt Engineering, Structured JSON Outputs, Output Validation, LangChain.",
      "Databases: PostgreSQL, SQL, MongoDB, Row-Level Security (RLS), RPC Functions."
    ],
    tags: ["Groq API", "Structured JSON", "PostgreSQL", "Supabase", "MongoDB", "RLS"]
  },
  {
    id: "skill-devops",
    category: "skills",
    categoryLabel: "Skill",
    title: "Testing, DevOps & Cloud",
    subtitle: "Docker, GitHub Actions, pytest & Render",
    badge: "OPS",
    description:
      "Automated regression testing, containerization, Git collaboration workflows, and production cloud deployment.",
    highlights: [
      "Testing & QA: pytest, API validation with Postman, regression test suites.",
      "Cloud & CI/CD: Docker, Git, GitHub, GitHub Actions, Linux CLI, Render."
    ],
    tags: ["Docker", "GitHub Actions", "pytest", "Git", "Render", "Linux CLI"]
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
  constructor(profile, tiles) {
    this.profile = profile;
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
      clearSearchBtn: document.getElementById("clearSearchBtn"),
      printResumeBtn: document.getElementById("printResumeBtn"),
      themeToggleBtn: document.getElementById("themeToggleBtn"),
      themeIcon: document.getElementById("themeIcon"),
      toastRegion: document.getElementById("toastRegion"),
      pillButtons: Array.from(document.querySelectorAll(".pill-btn")),
      resumeContacts: document.getElementById("resumeContacts"),
      resumeSummary: document.getElementById("resumeSummary"),
      resumeCoreStack: document.getElementById("resumeCoreStack"),
      resumeProjects: document.getElementById("resumeProjects"),
      resumeEducation: document.getElementById("resumeEducation"),
      resumeHighlights: document.getElementById("resumeHighlights"),
      resumeGithubLink: document.getElementById("resumeGithubLink")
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
    this.renderResumeSidebar();
    this.applyHashState();
    this.bindEvents();
    this.render();
  }

  renderResumeSidebar() {
    const p = this.profile;

    if (this.dom.resumeContacts) {
      const githubHref = sanitizeUrl(p.githubUrl);
      this.dom.resumeContacts.innerHTML = `
        <span class="contact-item">${escapeHtml(p.location)}</span>
        <div class="contact-item">
          <a href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>
          <button type="button" class="copy-chip" data-copy="${escapeHtml(p.email)}" data-label="email" aria-label="Copy email">Copy</button>
        </div>
        <div class="contact-item">
          <a href="tel:${escapeHtml(p.phone.replace(/\s+/g, ""))}">${escapeHtml(p.phone)}</a>
          <button type="button" class="copy-chip" data-copy="${escapeHtml(p.phone)}" data-label="phone" aria-label="Copy phone">Copy</button>
        </div>
        ${
          githubHref
            ? `<div class="contact-item">
                <a href="${escapeHtml(githubHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.githubHandle)} <span aria-hidden="true">&#8599;</span></a>
              </div>`
            : ""
        }
      `;
    }

    if (this.dom.resumeSummary) {
      this.dom.resumeSummary.textContent = p.summary;
    }

    if (this.dom.resumeCoreStack) {
      this.dom.resumeCoreStack.innerHTML = p.coreStack
        .map(
          (skill) =>
            `<button type="button" class="r-chip" data-filter-tag="${escapeHtml(skill)}">${escapeHtml(skill)}</button>`
        )
        .join("");
    }

    if (this.dom.resumeProjects) {
      const featuredProjects = this.tiles.filter((t) => t.category === "projects" && t.featured);
      this.dom.resumeProjects.innerHTML = featuredProjects
        .map((proj) => {
          const liveHref = sanitizeUrl(proj.liveUrl);
          return `
            <li>
              <div class="resume-item-head">
                <button type="button" class="resume-project-btn" data-select-tile="${escapeHtml(proj.id)}">${escapeHtml(proj.title)}</button>
                ${
                  liveHref
                    ? `<a href="${escapeHtml(liveHref)}" target="_blank" rel="noopener noreferrer">Live &#8599;</a>`
                    : ""
                }
              </div>
              <p>${escapeHtml(proj.shortResumeDesc || proj.subtitle)}</p>
            </li>
          `;
        })
        .join("");
    }

    if (this.dom.resumeEducation) {
      this.dom.resumeEducation.innerHTML = `
        <div class="resume-item-head">
          <strong>${escapeHtml(p.education.degree)}</strong>
          <span class="resume-year">${escapeHtml(p.education.period)}</span>
        </div>
        <p>${escapeHtml(p.education.institution)}</p>
      `;
    }

    if (this.dom.resumeHighlights) {
      this.dom.resumeHighlights.innerHTML = p.resumeHighlights
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");
    }

    if (this.dom.resumeGithubLink) {
      const githubHref = sanitizeUrl(p.githubUrl);
      if (githubHref) this.dom.resumeGithubLink.href = githubHref;
    }
  }

  applyHashState() {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw) return;
    const [catPart, tilePart] = raw.split("/");
    if (catPart && CATEGORY_TITLES[catPart]) {
      this.state.category = catPart;
    }
    if (tilePart && this.tiles.some((t) => t.id === tilePart)) {
      this.state.selectedId = tilePart;
    }
  }

  syncHash() {
    const nextHash = `#${this.state.category}/${this.state.selectedId}`;
    if (window.location.hash !== nextHash) {
      history.replaceState(null, "", nextHash);
    }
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

  filterByTag(tag) {
    const current = this.state.searchQuery.trim().toLowerCase();
    const next = current === tag.toLowerCase() ? "" : tag;
    this.state.category = "all";
    this.state.searchQuery = next;
    if (this.dom.searchInput) this.dom.searchInput.value = next;
    this.render();
  }

  selectTile(id) {
    const item = this.tiles.find((t) => t.id === id);
    if (!item) return;

    this.state.selectedId = id;
    this.syncHash();

    // Targeted DOM update without re-rendering the entire tile grid
    const tileEls = this.dom.tileGrid?.querySelectorAll(".tile") || [];
    let foundInDom = false;
    tileEls.forEach((el) => {
      const isMatch = el.dataset.id === id;
      if (isMatch) foundInDom = true;
      el.classList.toggle("selected", isMatch);
      el.setAttribute("aria-selected", isMatch ? "true" : "false");
    });

    if (!foundInDom) {
      this.state.category = "all";
      this.state.searchQuery = "";
      if (this.dom.searchInput) this.dom.searchInput.value = "";
      this.render();
      return;
    }

    this.renderInspector(item);
  }

  render() {
    this.updateCategoryPills();
    this.updateActiveSkillChips();
    if (this.dom.clearSearchBtn) {
      this.dom.clearSearchBtn.hidden = !this.state.searchQuery.trim();
    }

    const visibleTiles = this.renderTiles();
    const selected =
      visibleTiles.find((t) => t.id === this.state.selectedId) ||
      visibleTiles[0] ||
      null;

    if (selected) {
      this.state.selectedId = selected.id;
      this.syncHash();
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

  updateActiveSkillChips() {
    const activeQuery = this.state.searchQuery.trim().toLowerCase();
    this.dom.resumeCoreStack?.querySelectorAll(".r-chip").forEach((chip) => {
      const tag = (chip.dataset.filterTag || "").toLowerCase();
      chip.classList.toggle("active", Boolean(activeQuery) && tag === activeQuery);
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

    const activeId = items.some((t) => t.id === this.state.selectedId)
      ? this.state.selectedId
      : items[0].id;

    this.dom.tileGrid.innerHTML = items
      .map((item) => {
        const isSelected = activeId === item.id;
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
            ${item.tags
              .map(
                (t) =>
                  `<button type="button" class="chip" data-filter-tag="${escapeHtml(t)}">${escapeHtml(t)}</button>`
              )
              .join("")}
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

    this.dom.printResumeBtn?.addEventListener("click", () => window.print());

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

    this.dom.clearSearchBtn?.addEventListener("click", () => {
      this.state.searchQuery = "";
      if (this.dom.searchInput) {
        this.dom.searchInput.value = "";
        this.dom.searchInput.focus();
      }
      this.render();
    });

    this.dom.tileGrid?.addEventListener("click", (e) => {
      if (e.target.closest("[data-external-link]")) return;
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

    document.addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        this.copyText(copyBtn.dataset.copy, copyBtn.dataset.label || "text");
        return;
      }

      const tagBtn = e.target.closest("[data-filter-tag]");
      if (tagBtn) {
        this.filterByTag(tagBtn.dataset.filterTag);
        return;
      }

      const selectBtn = e.target.closest("[data-select-tile]");
      if (selectBtn) {
        this.selectTile(selectBtn.dataset.selectTile);
      }
    });

    window.addEventListener("hashchange", () => {
      this.applyHashState();
      this.render();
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
  const app = new TilePortfolioApp(PROFILE_CONFIG, PORTFOLIO_TILES);
  app.init();
});
