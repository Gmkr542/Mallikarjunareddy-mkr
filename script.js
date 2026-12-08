"use strict";

const FILE_SYSTEM = {
  root: {
    name: "Home Directory",
    parent: null,
    items: [
      {
        id: "projects",
        type: "folder",
        kindLabel: "DIR",
        title: "Projects",
        subtitle: "3 Live Full-Stack & AI Apps",
        badge: "3 items",
        targetPath: "root/projects",
        description:
          "Production-deployed full-stack web applications and modular AI systems built with FastAPI, React, Next.js, Supabase, and Groq LLM pipelines."
      },
      {
        id: "skills",
        type: "folder",
        kindLabel: "DIR",
        title: "Technical Skills",
        subtitle: "Languages, AI/LLM, Backend & Cloud",
        badge: "6 modules",
        targetPath: "root/skills",
        description:
          "Core engineering stack covering Python, JavaScript (ES6+), FastAPI, React, PostgreSQL with Row-Level Security, and Groq LLM integrations."
      },
      {
        id: "education",
        type: "folder",
        kindLabel: "DIR",
        title: "Education",
        subtitle: "B.Tech CSE • JNTUA (2022–2026)",
        badge: "3 records",
        targetPath: "root/education",
        description:
          "Academic qualifications from Secondary School through B.Tech in Computer Science and Engineering."
      },
      {
        id: "achievements",
        type: "folder",
        kindLabel: "DIR",
        title: "Certifications & Awards",
        subtitle: "NPTEL, Hackathon, 50+ DSA",
        badge: "4 items",
        targetPath: "root/achievements",
        description:
          "Verified cloud certifications, inter-college hackathon prototype, competitive coding milestones, and open-source workflows."
      },
      {
        id: "resume-file",
        type: "file",
        kindLabel: "PDF",
        title: "Resume_GangiReddy.pdf",
        subtitle: "Software & AI Developer CV",
        badge: "CV",
        description:
          "Computer Science and Engineering developer experienced in Python, FastAPI, React, REST APIs, PostgreSQL, Supabase, and Groq LLM services with structured JSON outputs.",
        highlights: [
          "Name: Gangi Reddy Malli Karjuna Reddy",
          "Education: B.Tech CSE, Tadipatri Engineering College (JNTUA), 2022–2026",
          "Contact: gmkrs2003@gmail.com | +91 9392476668",
          "Location: Tadipatri, Andhra Pradesh, India",
          "GitHub: github.com/Gmkr542"
        ],
        tags: ["Python", "FastAPI", "React", "Supabase", "Groq API", "PostgreSQL", "Docker"],
        githubUrl: "https://github.com/Gmkr542"
      }
    ]
  },

  "root/projects": {
    name: "Projects",
    parent: "root",
    items: [
      {
        id: "factygo",
        type: "folder",
        kindLabel: "APP",
        title: "Factygo",
        subtitle: "Evidence-First AI Investigation Workspace",
        badge: "LIVE",
        live: true,
        targetPath: "root/projects/factygo",
        tags: ["FastAPI", "Next.js", "Groq API", "pytest"],
        description:
          "Evidence-first AI verification & citation auditor that verifies claims against live primary sources, checks math & timelines, and audits AI citations.",
        highlights: [
          "Auto-detects DOIs, PMIDs, arXiv IDs, and URLs with live web retrieval and article parsing.",
          "Classifies sources as supporting, contradicting, or contextual with strength scores.",
          "Deterministic fallback scoring returns UNVERIFIED or INSUFFICIENT_EVIDENCE instead of guessing."
        ],
        liveUrl: "https://factygo-web.onrender.com/",
        githubUrl: "https://github.com/Gmkr542/Factygo"
      },
      {
        id: "chatly",
        type: "folder",
        kindLabel: "APP",
        title: "Chatly",
        subtitle: "Connect and Share — Realtime Social App",
        badge: "LIVE",
        live: true,
        targetPath: "root/projects/chatly",
        tags: ["React", "Vite", "Supabase", "PostgreSQL"],
        description:
          "Responsive social network and real-time messaging app with RLS security hardening, Group AI Insights, and CI/CD pipelines.",
        highlights: [
          "Email/password & OAuth sign-in, public/private profiles, follow requests, likes, comments, and bookmarks.",
          "Real-time direct & group chat with replies, message editing, and delivery/read receipts.",
          "Incremental SQL migrations with PostgreSQL Row-Level Security, regression tests, and GitHub Actions."
        ],
        liveUrl: "https://chatly-vc54.onrender.com/",
        githubUrl: "https://github.com/Gmkr542/chatly"
      },
      {
        id: "bugfalse",
        type: "folder",
        kindLabel: "APP",
        title: "BugFalse — ErrorHunter",
        subtitle: "AI-Powered Developer Debugging Workspace",
        badge: "LIVE",
        live: true,
        targetPath: "root/projects/bugfalse",
        tags: ["Python", "FastAPI", "Groq API", "JS"],
        description:
          "Developer debugging workspace that analyzes Python code, explains failures, generates corrected code, and surfaces practical improvements.",
        highlights: [
          "5-step debugging loop: Detect -> Understand -> Diagnose -> Fix -> Verify.",
          "Uses Groq LLM inference to generate structured explanations and corrected code.",
          "Graceful backend connection handling with reload-free live web preview."
        ],
        liveUrl: "https://bugfalse.github.io/",
        githubUrl: "https://github.com/Gmkr542/Bugfalse"
      }
    ]
  },

  "root/projects/factygo": {
    name: "Factygo",
    parent: "root/projects",
    items: [
      {
        id: "factygo-overview",
        type: "file",
        kindLabel: "DOC",
        title: "README.md",
        subtitle: "Evidence Over Assumption Architecture",
        badge: "MD",
        description:
          "Factygo investigates claims and audits AI outputs against live primary sources with capped confidence scoring.",
        highlights: [
          "Supports Claim Verification and AI Text & Citation Auditing modes.",
          "Groq LLM calls with validated Pydantic JSON output and heuristic fallbacks.",
          "Modular backend with rate limiting, quota tracking, and pytest suites."
        ],
        tags: ["FastAPI", "Next.js", "Pydantic", "Groq API", "Docker", "Render"],
        liveUrl: "https://factygo-web.onrender.com/",
        githubUrl: "https://github.com/Gmkr542/Factygo"
      },
      {
        id: "factygo-services",
        type: "file",
        kindLabel: "PY",
        title: "backend/app/services/",
        subtitle: "Modular Investigation Engine",
        badge: "CODE",
        description:
          "Core backend pipeline organized into independent, testable Python modules.",
        highlights: [
          "search_service.py & article_parser.py: Live retrieval and clean text extraction.",
          "evidence_service.py & citation_auditor.py: Stance classification and DOI/PMID/URL verification.",
          "verdict_service.py & rate_limit.py: Deterministic verdict calculation and quota protection."
        ],
        tags: ["Python", "FastAPI", "pytest", "Modular Architecture"],
        liveUrl: "https://factygo-web.onrender.com/",
        githubUrl: "https://github.com/Gmkr542/Factygo"
      }
    ]
  },

  "root/projects/chatly": {
    name: "Chatly",
    parent: "root/projects",
    items: [
      {
        id: "chatly-overview",
        type: "file",
        kindLabel: "DOC",
        title: "README.md",
        subtitle: "Social Feed & Realtime Messaging",
        badge: "MD",
        description:
          "Full-featured social media and group messaging platform powered by React, Vite, and Supabase.",
        highlights: [
          "Feed, user discovery, notifications, bookmarks, and private follow-request workflows.",
          "Group chat management with Group AI Insights edge function.",
          "Automated CI workflow running regression tests, Vite build, and Docker image verification."
        ],
        tags: ["React", "Vite", "Supabase", "Docker", "GitHub Actions"],
        liveUrl: "https://chatly-vc54.onrender.com/",
        githubUrl: "https://github.com/Gmkr542/chatly"
      },
      {
        id: "chatly-db",
        type: "file",
        kindLabel: "SQL",
        title: "supabase/migrations/",
        subtitle: "PostgreSQL Schema & RLS Policies",
        badge: "DB",
        description:
          "Database security hardening and incremental schema migrations.",
        highlights: [
          "Row-Level Security (RLS) policies protecting private profiles and group messages.",
          "RPC functions for secure group creation and post view tracking.",
          "Dedicated security audit SQL scripts and Node.js regression test suites."
        ],
        tags: ["PostgreSQL", "RLS", "Supabase Auth", "Realtime"],
        liveUrl: "https://chatly-vc54.onrender.com/",
        githubUrl: "https://github.com/Gmkr542/chatly"
      }
    ]
  },

  "root/projects/bugfalse": {
    name: "BugFalse — ErrorHunter",
    parent: "root/projects",
    items: [
      {
        id: "bugfalse-overview",
        type: "file",
        kindLabel: "DOC",
        title: "README.md",
        subtitle: "ErrorHunter AI Debugging Workflow",
        badge: "MD",
        description:
          "Turns confusing Python errors into actionable fixes with structured explanations and improved code.",
        highlights: [
          "FastAPI routes for runtime execution, GitHub repository import, and AI debugging.",
          "Engineering principles: Clarity, Developer Experience, Privacy, and Reliability.",
          "Hosted frontend on GitHub Pages with FastAPI backend integration."
        ],
        tags: ["Python", "FastAPI", "Groq API", "HTML5", "CSS3", "JavaScript"],
        liveUrl: "https://bugfalse.github.io/",
        githubUrl: "https://github.com/Gmkr542/Bugfalse"
      }
    ]
  },

  "root/skills": {
    name: "Technical Skills",
    parent: "root",
    items: [
      {
        id: "skill-lang",
        type: "file",
        kindLabel: "JSON",
        title: "Languages.json",
        subtitle: "Python, JavaScript (ES6+), SQL, C",
        badge: "CORE",
        description:
          "Primary programming languages used across backend APIs, frontend interfaces, and database queries.",
        tags: ["Python", "JavaScript (ES6+)", "SQL", "C"]
      },
      {
        id: "skill-ai",
        type: "file",
        kindLabel: "JSON",
        title: "AI_and_LLM.json",
        subtitle: "Groq API, Structured JSON, LangChain",
        badge: "AI",
        description:
          "Building reliable LLM pipelines with schema validation and deterministic fallbacks.",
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
        type: "file",
        kindLabel: "JSON",
        title: "Backend_APIs.json",
        subtitle: "FastAPI, Pydantic, Node.js, Supabase",
        badge: "API",
        description:
          "Designing modular REST APIs, realtime backends, and authentication workflows.",
        tags: ["FastAPI", "Pydantic", "Node.js", "Express.js", "REST APIs", "Supabase"]
      },
      {
        id: "skill-frontend",
        type: "file",
        kindLabel: "JSON",
        title: "Frontend_UI.json",
        subtitle: "React.js, Vite, HTML5, CSS3",
        badge: "UI",
        description:
          "Creating clean, responsive, component-driven web interfaces.",
        tags: ["React.js", "Vite", "HTML5", "CSS3", "Bootstrap", "Responsive Layouts"]
      },
      {
        id: "skill-db",
        type: "file",
        kindLabel: "JSON",
        title: "Databases.json",
        subtitle: "PostgreSQL, MongoDB, RLS",
        badge: "DB",
        description:
          "Relational and document data modeling with Row-Level Security enforcement.",
        tags: ["PostgreSQL", "SQL", "MongoDB", "Row-Level Security (RLS)"]
      },
      {
        id: "skill-devops",
        type: "file",
        kindLabel: "JSON",
        title: "DevOps_and_Tools.json",
        subtitle: "Docker, GitHub Actions, pytest, Render",
        badge: "OPS",
        description:
          "Automated testing, containerization, version control, and cloud deployment.",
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
      }
    ]
  },

  "root/education": {
    name: "Education",
    parent: "root",
    items: [
      {
        id: "edu-btech",
        type: "file",
        kindLabel: "EDU",
        title: "BTech_CSE.edu",
        subtitle: "Tadipatri Engineering College (JNTUA)",
        badge: "2022–2026",
        description:
          "Bachelor of Technology in Computer Science and Engineering.",
        highlights: [
          "Institution: Tadipatri Engineering College (Affiliated to JNTUA)",
          "Duration: 2022 – 2026",
          "Key Focus: Data Structures, Cloud Computing, Full-Stack & AI Systems"
        ]
      },
      {
        id: "edu-inter",
        type: "file",
        kindLabel: "EDU",
        title: "Intermediate_MPC.edu",
        subtitle: "Narayana Junior College, Anantapur",
        badge: "2019–2021",
        description:
          "Higher Secondary Education in Mathematics, Physics, and Chemistry (MPC).",
        highlights: [
          "Institution: Narayana Junior College, Anantapur",
          "Duration: 2019 – 2021"
        ]
      },
      {
        id: "edu-ssc",
        type: "file",
        kindLabel: "EDU",
        title: "Secondary_SSC.edu",
        subtitle: "Narayana E-Techno School, Tadipatri",
        badge: "2018–2019",
        description: "Secondary School Certificate (10th Grade).",
        highlights: [
          "Institution: Narayana E-Techno School, Tadipatri",
          "Duration: 2018 – 2019"
        ]
      }
    ]
  },

  "root/achievements": {
    name: "Certifications & Achievements",
    parent: "root",
    items: [
      {
        id: "cert-nptel",
        type: "file",
        kindLabel: "CERT",
        title: "NPTEL_Cloud_Computing.cert",
        subtitle: "Cloud Architecture & Virtualization",
        badge: "NPTEL",
        description:
          "Completed NPTEL certification covering cloud architecture, virtualization, and distributed systems."
      },
      {
        id: "ach-hackathon",
        type: "file",
        kindLabel: "LOG",
        title: "InterCollege_Hackathon.log",
        subtitle: "Collaboration Web Portal Prototype",
        badge: "EVENT",
        description:
          "Built an interactive web portal prototype for inter-college student collaboration and project sharing."
      },
      {
        id: "ach-dsa",
        type: "file",
        kindLabel: "STAT",
        title: "DSA_Problem_Solving.stats",
        subtitle: "50+ Problems on LeetCode & HackerRank",
        badge: "50+",
        description:
          "Solved 50+ data structures and algorithm challenges across LeetCode and HackerRank."
      },
      {
        id: "ach-oss",
        type: "file",
        kindLabel: "GIT",
        title: "Open_Source_Workflows.git",
        subtitle: "GitHub Deployments & CI/CD",
        badge: "OSS",
        description:
          "Building and deploying full-stack web and AI projects on GitHub using branching, PRs, and GitHub Actions."
      }
    ]
  }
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

class DeveloperOSExplorer {
  constructor(fileSystem) {
    this.fs = fileSystem;
    this.state = {
      currentPath: "root",
      history: ["root"],
      historyIndex: 0,
      selectedId: null,
      searchQuery: "",
      globalSearch: true,
      theme: this.resolveInitialTheme()
    };

    this.dom = {
      tileGrid: document.getElementById("tileGrid"),
      breadcrumbs: document.getElementById("breadcrumbs"),
      folderTitle: document.getElementById("folderTitle"),
      searchBadge: document.getElementById("searchBadge"),
      itemCount: document.getElementById("itemCount"),
      statusPath: document.getElementById("statusPath"),
      inspectorPanel: document.getElementById("inspectorPanel"),
      searchInput: document.getElementById("searchInput"),
      globalSearchToggle: document.getElementById("globalSearchToggle"),
      backBtn: document.getElementById("backBtn"),
      forwardBtn: document.getElementById("forwardBtn"),
      upBtn: document.getElementById("upBtn"),
      openResumeBtn: document.getElementById("openResumeBtn"),
      themeToggleBtn: document.getElementById("themeToggleBtn"),
      themeIcon: document.getElementById("themeIcon"),
      toastRegion: document.getElementById("toastRegion"),
      navItems: Array.from(document.querySelectorAll(".nav-item")),
      copyButtons: Array.from(document.querySelectorAll(".copy-chip"))
    };

    this.searchIndex = this.buildSearchIndex();
  }

  resolveInitialTheme() {
    try {
      const saved = localStorage.getItem("gmkr_os_theme");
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
      localStorage.setItem("gmkr_os_theme", theme);
    } catch (_) {
      // Ignore storage access restrictions
    }
  }

  buildSearchIndex() {
    const entries = [];
    Object.entries(this.fs).forEach(([folderPath, folder]) => {
      folder.items.forEach((item) => {
        const corpus = [
          item.title,
          item.subtitle,
          item.description,
          item.kindLabel,
          item.badge,
          ...(item.tags || []),
          ...(item.highlights || [])
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        entries.push({
          ...item,
          _folderPath: folderPath,
          _folderName: folder.name,
          _corpus: corpus
        });
      });
    });
    return entries;
  }

  init() {
    this.applyTheme(this.state.theme);
    this.bindEvents();

    const initialHash = this.parseHash();
    if (initialHash && this.fs[initialHash.path]) {
      this.navigateTo(initialHash.path, {
        pushHistory: false,
        updateHash: false,
        preselectId: initialHash.itemId
      });
    } else {
      this.navigateTo("root", { pushHistory: false, updateHash: false });
    }
  }

  parseHash() {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw) return null;
    const [pathPart, queryPart] = raw.split("?");
    const decodedPath = decodeURIComponent(pathPart || "");
    if (!this.fs[decodedPath]) return null;
    const params = new URLSearchParams(queryPart || "");
    return {
      path: decodedPath,
      itemId: params.get("item") || null
    };
  }

  syncHash() {
    const encodedPath = encodeURIComponent(this.state.currentPath).replace(/%2F/g, "/");
    const suffix = this.state.selectedId
      ? `?item=${encodeURIComponent(this.state.selectedId)}`
      : "";
    const nextHash = `#${encodedPath}${suffix}`;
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

  navigateTo(path, options = {}) {
    const {
      pushHistory = true,
      updateHash = true,
      preselectId = null,
      preserveSearch = false
    } = options;

    if (!this.fs[path]) return;

    this.state.currentPath = path;
    this.state.selectedId = preselectId;

    if (!preserveSearch) {
      this.state.searchQuery = "";
      if (this.dom.searchInput) this.dom.searchInput.value = "";
    }

    if (pushHistory) {
      this.state.history = this.state.history.slice(0, this.state.historyIndex + 1);
      if (this.state.history[this.state.history.length - 1] !== path) {
        this.state.history.push(path);
        this.state.historyIndex = this.state.history.length - 1;
      }
    }

    this.render();
    if (updateHash) this.syncHash();
  }

  goBack() {
    if (this.state.historyIndex > 0) {
      this.state.historyIndex -= 1;
      this.navigateTo(this.state.history[this.state.historyIndex], {
        pushHistory: false
      });
    }
  }

  goForward() {
    if (this.state.historyIndex < this.state.history.length - 1) {
      this.state.historyIndex += 1;
      this.navigateTo(this.state.history[this.state.historyIndex], {
        pushHistory: false
      });
    }
  }

  goUp() {
    const parent = this.fs[this.state.currentPath]?.parent;
    if (parent) {
      this.navigateTo(parent);
    }
  }

  getVisibleItems() {
    const q = this.state.searchQuery.trim().toLowerCase();
    if (!q) {
      return this.fs[this.state.currentPath].items.map((item) => ({
        ...item,
        _folderPath: this.state.currentPath,
        _folderName: this.fs[this.state.currentPath].name
      }));
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const pool = this.state.globalSearch
      ? this.searchIndex
      : this.searchIndex.filter((entry) => entry._folderPath === this.state.currentPath);

    return pool.filter((entry) => terms.every((term) => entry._corpus.includes(term)));
  }

  render() {
    this.updateNavButtons();
    this.updateSidebarActive();
    this.renderBreadcrumbs();
    const visibleItems = this.renderTiles();
    const selected =
      visibleItems.find((i) => i.id === this.state.selectedId) ||
      this.searchIndex.find((i) => i.id === this.state.selectedId) ||
      null;

    if (selected) {
      this.renderInspector(selected);
    } else {
      this.renderEmptyInspector();
    }
  }

  updateNavButtons() {
    if (this.dom.backBtn) {
      this.dom.backBtn.disabled = this.state.historyIndex <= 0;
    }
    if (this.dom.forwardBtn) {
      this.dom.forwardBtn.disabled =
        this.state.historyIndex >= this.state.history.length - 1;
    }
    if (this.dom.upBtn) {
      this.dom.upBtn.disabled = !this.fs[this.state.currentPath]?.parent;
    }
  }

  updateSidebarActive() {
    const activePath = this.state.currentPath;
    this.dom.navItems.forEach((btn) => {
      const target = btn.dataset.path;
      const isMatch =
        target === "root"
          ? activePath === "root"
          : activePath === target || activePath.startsWith(`${target}/`);
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-current", isMatch ? "page" : "false");
    });
  }

  renderBreadcrumbs() {
    if (!this.dom.breadcrumbs) return;
    const parts = this.state.currentPath.split("/");
    let acc = "";

    this.dom.breadcrumbs.innerHTML = parts
      .map((part, idx) => {
        acc = idx === 0 ? part : `${acc}/${part}`;
        const label = escapeHtml(this.fs[acc]?.name || part);
        const isLast = idx === parts.length - 1;
        return `
          <button
            type="button"
            class="crumb ${isLast ? "current" : ""}"
            data-path="${escapeHtml(acc)}"
            ${isLast ? 'aria-current="location"' : ""}
          >${label}</button>
          ${!isLast ? '<span class="crumb-sep" aria-hidden="true">/</span>' : ""}
        `;
      })
      .join("");

    if (this.dom.statusPath) {
      const q = this.state.searchQuery.trim();
      const base = `~/${this.state.currentPath.replace(/^root/, "Gmkr542")}`;
      this.dom.statusPath.textContent = q ? `${base} [filter: "${q}"]` : base;
    }
  }

  renderTiles() {
    if (!this.dom.tileGrid) return [];
    const folder = this.fs[this.state.currentPath];
    const q = this.state.searchQuery.trim();
    const isGlobalQuery = Boolean(q && this.state.globalSearch);

    if (this.dom.folderTitle) {
      this.dom.folderTitle.textContent = isGlobalQuery
        ? `Search Results for "${q}"`
        : folder.name;
    }

    if (this.dom.searchBadge) {
      this.dom.searchBadge.hidden = !isGlobalQuery;
    }

    const items = this.getVisibleItems();

    if (this.dom.itemCount) {
      this.dom.itemCount.textContent = `${items.length} item${items.length === 1 ? "" : "s"}`;
    }

    if (items.length === 0) {
      this.dom.tileGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching files or folders</h3>
          <p>No items matched "${escapeHtml(q)}". Try another keyword or clear the active filter.</p>
          <button type="button" class="btn btn-secondary" id="clearFilterBtn">Clear Filter</button>
        </div>
      `;
      return items;
    }

    this.dom.tileGrid.innerHTML = items
      .map((item) => {
        const isSelected = this.state.selectedId === item.id;
        const showLocation = isGlobalQuery && item._folderPath !== this.state.currentPath;
        const locationLabel = `~/${item._folderPath.replace(/^root/, "Gmkr542")}`;

        return `
          <div
            class="tile ${isSelected ? "selected" : ""}"
            data-id="${escapeHtml(item.id)}"
            data-folder="${escapeHtml(item._folderPath)}"
            role="option"
            aria-selected="${isSelected ? "true" : "false"}"
            tabindex="0"
          >
            <div>
              <div class="tile-top">
                <span class="tile-kind ${item.type === "folder" ? "is-folder" : ""}">[${escapeHtml(item.kindLabel)}]</span>
                <span class="tile-badge ${item.live ? "live" : ""}">${escapeHtml(item.badge)}</span>
              </div>
              <div class="tile-title">${escapeHtml(item.title)}</div>
              <div class="tile-subtitle">${escapeHtml(item.subtitle)}</div>
              ${showLocation ? `<div class="tile-location">${escapeHtml(locationLabel)}</div>` : ""}
            </div>
            ${
              Array.isArray(item.tags) && item.tags.length > 0
                ? `<div class="tile-tags">${item.tags
                    .slice(0, 3)
                    .map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`)
                    .join("")}</div>`
                : ""
            }
          </div>
        `;
      })
      .join("");

    return items;
  }

  renderEmptyInspector() {
    if (!this.dom.inspectorPanel) return;
    this.dom.inspectorPanel.innerHTML = `
      <div class="inspector-empty">
        <h3>Select a File or Folder</h3>
        <p>Click any tile to inspect details, or double-click folders to explore inside.</p>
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
        <div class="inspector-type">${escapeHtml(item.type.toUpperCase())} &bull; ${escapeHtml(item.badge)}</div>
      </div>

      <p class="inspector-desc">${escapeHtml(item.description || item.subtitle)}</p>

      ${
        Array.isArray(item.highlights) && item.highlights.length > 0
          ? `
        <div class="inspector-section">
          <h4>Key Highlights</h4>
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

      <div class="inspector-actions">
        ${
          item.type === "folder" && item.targetPath
            ? `<button type="button" class="btn btn-primary" data-open-folder="${escapeHtml(item.targetPath)}">Open Folder &#8594;</button>`
            : ""
        }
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
      </div>
    `;
  }

  selectItem(item) {
    if (!item) return;
    this.state.selectedId = item.id;
    this.render();
    this.syncHash();
  }

  bindEvents() {
    this.dom.backBtn?.addEventListener("click", () => this.goBack());
    this.dom.forwardBtn?.addEventListener("click", () => this.goForward());
    this.dom.upBtn?.addEventListener("click", () => this.goUp());

    this.dom.themeToggleBtn?.addEventListener("click", () => {
      const next = this.state.theme === "dark" ? "light" : "dark";
      this.applyTheme(next);
      this.showToast(`Switched to ${next} theme`);
    });

    this.dom.globalSearchToggle?.addEventListener("change", (e) => {
      this.state.globalSearch = Boolean(e.target.checked);
      this.render();
    });

    this.dom.searchInput?.addEventListener("input", (e) => {
      this.state.searchQuery = e.target.value;
      this.render();
    });

    this.dom.breadcrumbs?.addEventListener("click", (e) => {
      const crumb = e.target.closest(".crumb");
      if (crumb && !crumb.classList.contains("current") && crumb.dataset.path) {
        this.navigateTo(crumb.dataset.path);
      }
    });

    this.dom.tileGrid?.addEventListener("click", (e) => {
      if (e.target.closest("#clearFilterBtn")) {
        this.state.searchQuery = "";
        if (this.dom.searchInput) this.dom.searchInput.value = "";
        this.render();
        return;
      }
      const tileEl = e.target.closest(".tile");
      if (!tileEl) return;
      const item = this.searchIndex.find((entry) => entry.id === tileEl.dataset.id);
      if (item) {
        this.selectItem(item);
      }
    });

    this.dom.tileGrid?.addEventListener("dblclick", (e) => {
      const tileEl = e.target.closest(".tile");
      if (!tileEl) return;
      const item = this.searchIndex.find((entry) => entry.id === tileEl.dataset.id);
      if (!item) return;
      if (item.type === "folder" && item.targetPath) {
        this.navigateTo(item.targetPath);
      } else if (item._folderPath && item._folderPath !== this.state.currentPath) {
        this.navigateTo(item._folderPath, { preselectId: item.id });
      }
    });

    this.dom.tileGrid?.addEventListener("keydown", (e) => {
      const tileEl = e.target.closest(".tile");
      if (!tileEl) return;
      const tiles = Array.from(this.dom.tileGrid.querySelectorAll(".tile"));
      const currentIndex = tiles.indexOf(tileEl);

      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const item = this.searchIndex.find((entry) => entry.id === tileEl.dataset.id);
        if (!item) return;
        if (e.key === "Enter" && item.type === "folder" && item.targetPath) {
          this.navigateTo(item.targetPath);
        } else {
          this.selectItem(item);
        }
        return;
      }

      if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        const delta = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
        const nextIndex = (currentIndex + delta + tiles.length) % tiles.length;
        const nextTile = tiles[nextIndex];
        if (nextTile) {
          nextTile.focus();
          const nextItem = this.searchIndex.find((entry) => entry.id === nextTile.dataset.id);
          if (nextItem) this.selectItem(nextItem);
        }
      }
    });

    this.dom.inspectorPanel?.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-folder]");
      if (openBtn) {
        this.navigateTo(openBtn.dataset.openFolder);
      }
    });

    this.dom.navItems.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.path) this.navigateTo(btn.dataset.path);
      });
    });

    this.dom.openResumeBtn?.addEventListener("click", () => {
      this.navigateTo("root", { preselectId: "resume-file" });
    });

    this.dom.copyButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.dataset.copy;
        const label = value && value.includes("@") ? "email" : "phone";
        if (value) this.copyText(value, label);
      });
    });

    window.addEventListener("hashchange", () => {
      const parsed = this.parseHash();
      if (parsed) {
        this.navigateTo(parsed.path, {
          pushHistory: false,
          updateHash: false,
          preselectId: parsed.itemId
        });
      }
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
        return;
      }

      if (e.altKey && e.key === "ArrowLeft") {
        e.preventDefault();
        this.goBack();
      } else if (e.altKey && e.key === "ArrowRight") {
        e.preventDefault();
        this.goForward();
      } else if (e.key === "Backspace" && !isTyping) {
        e.preventDefault();
        this.goUp();
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const explorer = new DeveloperOSExplorer(FILE_SYSTEM);
  explorer.init();
});
