"use strict";

const ICONS = {
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  cap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`
};

const PORTFOLIO_DATA = {
  personal: {
    monogram: "GR",
    avatarUrl: "mkr1.jpg",
    name: "Gangi Reddy Malli Karjuna Reddy",
    availability: "Open to Software & AI Roles",
    location: "Tadipatri, Andhra Pradesh",
    latestQualification: "B.Tech CSE • Tadipatri Engineering College (JNTUA)",
    bio:
      "Computer Science and Engineering graduate experienced in Python, FastAPI, React, REST APIs, PostgreSQL, Supabase, and Groq LLM services with validated structured JSON outputs and deterministic fallback scoring.",
    phone: "+91 9392476668",
    email: "gmkrs2003@gmail.com",
    githubLabel: "github.com/Gmkr542",
    githubUrl: "https://github.com/Gmkr542",
    linkedinLabel: "Gangi Reddy Malli Karjuna Reddy",
    linkedinUrl: "https://www.linkedin.com/in/mallikarjunareddy-g-245748223",
    education: [
      {
        degree: "B.Tech in Computer Science & Engineering",
        institution: "Tadipatri Engineering College (JNTUA)",
        period: "2022 – 2026",
        details: "Data Structures & Algorithms, Cloud Computing, Full-Stack & AI Systems"
      },
      {
        degree: "Intermediate (MPC)",
        institution: "Narayana Junior College, Anantapur",
        period: "2019 – 2021",
        details: "Mathematics, Physics, and Chemistry"
      },
      {
        degree: "Secondary School Certificate (SSC)",
        institution: "Narayana E-Techno School, Tadipatri",
        period: "2018 – 2019",
        details: "10th Grade"
      }
    ],
    achievements: [
      {
        title: "NPTEL Cloud Computing Certification",
        subtitle: "Cloud architecture, virtualization, and distributed computing systems"
      },
      {
        title: "50+ DSA Problems Solved",
        subtitle: "Data structures and algorithmic problem solving across LeetCode and HackerRank"
      },
      {
        title: "Inter-College Hackathon Prototype",
        subtitle: "Interactive web portal prototype for student collaboration and project sharing"
      },
      {
        title: "Production CI/CD & Open-Source Workflows",
        subtitle: "Git branching, pull requests, regression test suites, Docker builds, and GitHub Actions"
      }
    ]
  },

  projects: [
    {
      id: "factygo",
      title: "Factygo",
      subtitle: "Evidence-First AI Investigation Workspace",
      status: "LIVE",
      summary:
        "Evidence-first AI verification and citation auditor that verifies claims against live primary sources, checks math and timelines, and audits AI citations with deterministic confidence scoring.",
      highlights: [
        "Auto-detects DOIs, PMIDs, arXiv IDs, and URLs with live web retrieval and article parsing.",
        "Classifies sources as supporting, contradicting, or contextual with evidence strength scores.",
        "Modular FastAPI backend (search_service, evidence_service, citation_auditor, verdict_service) with validated Pydantic JSON outputs.",
        "Deterministic fallback scoring returns UNVERIFIED or INSUFFICIENT_EVIDENCE instead of guessing, backed by pytest suites."
      ],
      skills: ["Python", "FastAPI", "Next.js", "Groq API", "Pydantic", "pytest", "Render"],
      liveUrl: "https://factygo-web.onrender.com/",
      githubUrl: "https://github.com/Gmkr542/Factygo"
    },
    {
      id: "chatly",
      title: "Chatly",
      subtitle: "Connect and Share — Realtime Social App",
      status: "LIVE",
      summary:
        "Responsive social network and real-time messaging platform hardened with PostgreSQL Row-Level Security (RLS), Group AI Insights, and automated CI/CD pipelines.",
      highlights: [
        "Email/password and OAuth sign-in, public/private profiles, follow requests, likes, comments, and bookmarks.",
        "Real-time direct and group chat with replies, message editing, delivery/read receipts, and Group AI Insights edge function.",
        "Incremental SQL migrations with PostgreSQL Row-Level Security (RLS) policies and RPC functions.",
        "Automated GitHub Actions workflow running Node.js regression tests, Vite production builds, and Docker verification."
      ],
      skills: ["React", "Vite", "JavaScript", "Supabase", "PostgreSQL", "RLS", "Docker", "GitHub Actions"],
      liveUrl: "https://chatly-vc54.onrender.com/",
      githubUrl: "https://github.com/Gmkr542/chatly"
    },
    {
      id: "bugfalse",
      title: "BugFalse — ErrorHunter",
      subtitle: "AI-Powered Debugging Workspace",
      status: "LIVE",
      summary:
        "Interactive debugging workspace that analyzes Python code, explains runtime failures, generates corrected code, and surfaces practical code improvements.",
      highlights: [
        "Structured 5-step debugging loop: Detect -> Understand -> Diagnose -> Fix -> Verify.",
        "FastAPI endpoints supporting runtime code execution, GitHub repository URL imports, and Groq LLM inference.",
        "Graceful backend connection handling with reload-free live web preview."
      ],
      skills: ["Python", "FastAPI", "Groq API", "JavaScript", "HTML5", "CSS3"],
      liveUrl: "https://bugfalse.github.io/",
      githubUrl: "https://github.com/Gmkr542/Bugfalse"
    }
  ],

  skills: [
    {
      id: "python",
      name: "Python",
      category: "Programming Language",
      summary:
        "Primary backend and AI engineering language used for modular REST services, data parsing, deterministic scoring pipelines, and automated pytest test suites.",
      capabilities: [
        "Designing clean, modular service layers (search, parsing, evidence scoring, and verdict engines).",
        "Type-safe data modeling and runtime validation with Pydantic schemas.",
        "Writing unit and integration test suites using pytest."
      ]
    },
    {
      id: "fastapi",
      name: "FastAPI",
      category: "Backend Framework",
      summary:
        "High-performance asynchronous Python web framework used to build structured REST APIs, rate-limited endpoints, and AI workflow pipelines.",
      capabilities: [
        "Building modular routers, dependency-injected services, and OpenAPI-documented endpoints.",
        "Implementing quota tracking, rate limiting, and graceful error/fallback responses.",
        "Deploying containerized FastAPI backends to Render."
      ]
    },
    {
      id: "react",
      name: "React",
      category: "Frontend Library",
      summary:
        "Component-driven UI engineering for responsive web applications, interactive workspaces, and real-time social feeds.",
      capabilities: [
        "Building stateful, responsive interfaces with React and Vite.",
        "Integrating real-time subscriptions, optimistic UI updates, and REST API clients."
      ]
    },
    {
      id: "javascript",
      name: "JavaScript",
      category: "Programming Language",
      summary:
        "Modern ES6+ JavaScript used across interactive browser interfaces, asynchronous API integrations, and regression testing.",
      capabilities: [
        "DOM architecture, event delegation, state management, and accessible keyboard navigation.",
        "Node.js scripting and automated regression test execution."
      ]
    },
    {
      id: "groq-api",
      name: "Groq API",
      category: "AI & LLM Integration",
      summary:
        "Low-latency LLM inference integrated into deterministic, schema-validated AI workflows rather than unconstrained black-box prompts.",
      capabilities: [
        "Structured JSON output generation with strict schema validation and heuristic fallbacks.",
        "Evidence stance classification, citation auditing, and step-by-step code failure diagnosis."
      ]
    },
    {
      id: "pydantic",
      name: "Pydantic",
      category: "Data Validation",
      summary:
        "Runtime schema enforcement ensuring LLM responses and API payloads conform to strict, predictable contracts.",
      capabilities: [
        "Validating structured JSON outputs from Groq LLM pipelines.",
        "Request/response serialization and boundary validation in FastAPI."
      ]
    },
    {
      id: "postgresql",
      name: "PostgreSQL",
      category: "Relational Database",
      summary:
        "Relational schema design, incremental SQL migrations, RPC functions, and database-level access control.",
      capabilities: [
        "Authoring incremental SQL migrations and security audit scripts.",
        "Writing PostgreSQL RPC functions for atomic operations and view tracking."
      ]
    },
    {
      id: "supabase",
      name: "Supabase",
      category: "Backend-as-a-Service",
      summary:
        "Managed PostgreSQL, Authentication, Edge Functions, and Realtime subscriptions powering social and messaging features.",
      capabilities: [
        "Configuring Email/Password and OAuth authentication flows.",
        "Building real-time direct and group messaging channels and edge functions."
      ]
    },
    {
      id: "rls",
      name: "RLS",
      category: "Database Security",
      summary:
        "PostgreSQL Row-Level Security policies protecting private user profiles, follow requests, and group chat messages.",
      capabilities: [
        "Enforcing fine-grained read/write authorization directly at the database layer.",
        "Verifying policy isolation with dedicated SQL security audits."
      ]
    },
    {
      id: "docker",
      name: "Docker",
      category: "Containerization & DevOps",
      summary:
        "Packaging full-stack and backend services into reproducible containers verified in CI pipelines.",
      capabilities: [
        "Writing Dockerfiles for Python/FastAPI and Node/Vite applications.",
        "Automating container image build checks inside GitHub Actions."
      ]
    },
    {
      id: "pytest",
      name: "pytest",
      category: "Automated Testing",
      summary:
        "Automated verification of backend services, deterministic fallback logic, and API endpoints.",
      capabilities: [
        "Testing edge cases such as insufficient evidence, malformed citations, and rate limits.",
        "Maintaining reliable regression coverage before deployment."
      ]
    },
    {
      id: "github-actions",
      name: "GitHub Actions",
      category: "CI/CD Automation",
      summary:
        "Continuous integration pipelines running automated tests, frontend production builds, and Docker checks on every push.",
      capabilities: [
        "Configuring multi-step CI workflows for regression testing and build verification."
      ]
    }
  ]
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

class ProgressivePortfolioApp {
  constructor(data) {
    this.data = data;
    this.state = {
      viewType: "overview",
      activeId: null,
      tilePage: 0, // 0: [Education, Featured Projects], 1: [Skilled In, Certifications & Milestones]
      theme: this.resolveInitialTheme()
    };
    this.hoverTimer = null;

    this.dom = {
      appShell: document.getElementById("appShell"),
      profileSidebar: document.getElementById("profileSidebar"),
      sidebarContent: document.getElementById("sidebarContent"),
      mainCanvas: document.getElementById("mainCanvas"),
      toastRegion: document.getElementById("toastRegion")
    };
  }

  resolveInitialTheme() {
    try {
      const saved = localStorage.getItem("gmkr_portfolio_theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {
      // Ignore storage restrictions
    }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  applyTheme(theme) {
    this.state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("gmkr_portfolio_theme", theme);
    } catch (_) {
      // Ignore storage restrictions
    }
    this.updateThemeIcons();
  }

  updateThemeIcons() {
    const iconHtml = this.state.theme === "dark" ? "&#9788;" : "&#9790;";
    document.querySelectorAll("[data-theme-icon]").forEach((el) => {
      el.innerHTML = iconHtml;
    });
  }

  init() {
    this.applyTheme(this.state.theme);
    this.renderSidebar();
    this.applyHashState();
    this.bindEvents();
    this.render();
  }

  renderAvatarMarkup(personal) {
    const safeImg = sanitizeUrl(personal.avatarUrl);
    if (safeImg) {
      return `<img src="${escapeHtml(safeImg)}" alt="${escapeHtml(personal.name)}" onerror="this.replaceWith(document.createTextNode('${escapeHtml(personal.monogram)}'))" />`;
    }
    return escapeHtml(personal.monogram);
  }

  renderSidebar() {
    if (!this.dom.sidebarContent) return;
    const p = this.data.personal;
    const githubHref = sanitizeUrl(p.githubUrl) || "#";
    const linkedinHref = sanitizeUrl(p.linkedinUrl) || "#";
    const iconHtml = this.state.theme === "dark" ? "&#9788;" : "&#9790;";

    this.dom.sidebarContent.innerHTML = `
      <div class="sidebar-top-row">
        <div class="status-badge">
          <span class="status-dot" aria-hidden="true"></span>
          <span>${escapeHtml(p.availability)}</span>
        </div>
        <button
          type="button"
          class="icon-btn"
          data-toggle-theme="true"
          title="Toggle glass theme"
          aria-label="Toggle color theme"
        >
          <span data-theme-icon="true" aria-hidden="true">${iconHtml}</span>
        </button>
      </div>

      <div class="sidebar-profile-card">
        <div class="sidebar-identity-row">
          <div class="sidebar-avatar-ring" aria-hidden="true">
            <div class="sidebar-avatar-inner">${this.renderAvatarMarkup(p)}</div>
          </div>
          <div>
            <div class="sidebar-dev-name">${escapeHtml(p.name)}</div>
            <div class="sidebar-dev-edu">${escapeHtml(p.latestQualification)}</div>
          </div>
        </div>

        <div class="sidebar-dev-loc">
          ${ICONS.pin}
          <span>${escapeHtml(p.location)}</span>
        </div>

        <div class="sidebar-contact-bar" aria-label="Quick Contact Links">
          <a href="tel:${escapeHtml(p.phone.replace(/\s+/g, ""))}" class="sidebar-contact-icon" title="Call ${escapeHtml(p.phone)}" aria-label="Call ${escapeHtml(p.phone)}">
            ${ICONS.phone}
            <span>Call</span>
          </a>
          <a href="mailto:${escapeHtml(p.email)}" class="sidebar-contact-icon" title="Email ${escapeHtml(p.email)}" aria-label="Email ${escapeHtml(p.email)}">
            ${ICONS.mail}
            <span>Email</span>
          </a>
          <a href="${escapeHtml(githubHref)}" target="_blank" rel="noopener noreferrer" class="sidebar-contact-icon" title="GitHub" aria-label="GitHub">
            ${ICONS.github}
            <span>Git</span>
          </a>
          <a href="${escapeHtml(linkedinHref)}" target="_blank" rel="noopener noreferrer" class="sidebar-contact-icon" title="${escapeHtml(p.linkedinLabel)}" aria-label="${escapeHtml(p.linkedinLabel)}">
            ${ICONS.linkedin}
            <span>In</span>
          </a>
        </div>
      </div>

      <nav class="sidebar-section" aria-label="Projects">
        <div class="sidebar-section-head">
          <h2 class="sidebar-heading">Projects</h2>
        </div>
        <ul class="project-nav-list">
          ${this.data.projects
            .map((proj) => {
              const liveHref = sanitizeUrl(proj.liveUrl);
              return `
                <li class="project-nav-item" data-project-row="${escapeHtml(proj.id)}">
                  <button
                    type="button"
                    class="project-nav-btn"
                    data-view="project"
                    data-id="${escapeHtml(proj.id)}"
                  >
                    <span>
                      <span class="project-nav-title">${escapeHtml(proj.title)}</span>
                      <span class="project-nav-sub">${escapeHtml(proj.subtitle)}</span>
                    </span>
                    <span class="project-nav-arrow" aria-hidden="true">&#8594;</span>
                  </button>
                  ${
                    liveHref
                      ? `<a
                          href="${escapeHtml(liveHref)}"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="project-ext-link"
                          title="Open ${escapeHtml(proj.title)} live"
                          aria-label="Open ${escapeHtml(proj.title)} in new tab"
                        >&#8599;</a>`
                      : ""
                  }
                </li>
              `;
            })
            .join("")}
        </ul>
      </nav>

      <nav class="sidebar-section" aria-label="Skills">
        <div class="sidebar-section-head">
          <h2 class="sidebar-heading">Skilled In</h2>
        </div>
        <div class="skill-word-cloud">
          ${this.data.skills
            .map(
              (skill) => `
              <button
                type="button"
                class="skill-word-btn"
                data-view="skill"
                data-id="${escapeHtml(skill.id)}"
              >${escapeHtml(skill.name)}</button>
            `
            )
            .join("")}
        </div>
      </nav>

      <div class="sidebar-footer">
        <button type="button" class="btn btn-glass btn-full" data-view="overview">
          &#8592; Back to Profile
        </button>
      </div>
    `;
  }

  applyHashState() {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw || raw === "overview") {
      this.state.viewType = "overview";
      this.state.activeId = null;
      return;
    }
    const [type, id] = raw.split("/");
    if (type === "project" && this.data.projects.some((p) => p.id === id)) {
      this.state.viewType = "project";
      this.state.activeId = id;
    } else if (type === "skill" && this.data.skills.some((s) => s.id === id)) {
      this.state.viewType = "skill";
      this.state.activeId = id;
    } else {
      this.state.viewType = "overview";
      this.state.activeId = null;
    }
  }

  syncHash() {
    const nextHash =
      this.state.viewType === "overview"
        ? "#overview"
        : `#${this.state.viewType}/${this.state.activeId}`;
    if (window.location.hash !== nextHash) {
      history.replaceState(null, "", nextHash);
    }
  }

  navigate(viewType, id = null, scrollOnMobile = true) {
    this.state.viewType = viewType;
    this.state.activeId = id;
    this.syncHash();
    this.render();

    if (scrollOnMobile && window.innerWidth <= 860 && this.dom.mainCanvas) {
      this.dom.mainCanvas.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  setTilePage(pageIndex) {
    const clamped = Math.max(0, Math.min(1, pageIndex));
    if (this.state.tilePage === clamped) return;
    this.state.tilePage = clamped;
    this.renderLandingTiles();
  }

  findSkillByName(name) {
    const target = String(name || "").trim().toLowerCase();
    return this.data.skills.find((s) => s.name.toLowerCase() === target) || null;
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

  updateShellModeAndSidebar() {
    const isLanding = this.state.viewType === "overview";

    if (this.dom.appShell) {
      this.dom.appShell.classList.toggle("is-landing", isLanding);
      this.dom.appShell.classList.toggle("is-exploring", !isLanding);
    }

    if (this.dom.profileSidebar) {
      this.dom.profileSidebar.setAttribute("aria-hidden", isLanding ? "true" : "false");
    }

    document.querySelectorAll(".project-nav-item").forEach((row) => {
      const active =
        this.state.viewType === "project" && row.dataset.projectRow === this.state.activeId;
      row.classList.toggle("active", active);
      const btn = row.querySelector(".project-nav-btn");
      if (btn) btn.setAttribute("aria-current", active ? "true" : "false");
    });

    document.querySelectorAll(".skill-word-btn").forEach((btn) => {
      const active =
        this.state.viewType === "skill" && btn.dataset.id === this.state.activeId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  render() {
    this.updateShellModeAndSidebar();

    if (this.state.viewType === "project") {
      const project = this.data.projects.find((p) => p.id === this.state.activeId);
      if (project) {
        this.renderProjectDetail(project);
        return;
      }
    }

    if (this.state.viewType === "skill") {
      const skill = this.data.skills.find((s) => s.id === this.state.activeId);
      if (skill) {
        this.renderSkillDetail(skill);
        return;
      }
    }

    this.renderLandingProfile();
  }

  buildLandingTileCards() {
    const p = this.data.personal;

    const educationCard = `
      <section class="detail-card">
        <div class="card-header-row">
          <h2 class="section-heading">Education</h2>
          <span class="section-count">${p.education.length} records</span>
        </div>
        <div class="timeline-list">
          ${p.education
            .map(
              (edu) => `
              <div class="timeline-item">
                <div class="timeline-head">
                  <span class="timeline-title">${escapeHtml(edu.degree)}</span>
                  <span class="timeline-badge">${escapeHtml(edu.period)}</span>
                </div>
                <p class="timeline-sub">${escapeHtml(edu.institution)} &bull; ${escapeHtml(edu.details)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </section>
    `;

    const projectsCard = `
      <section class="detail-card">
        <div class="card-header-row">
          <h2 class="section-heading">Featured Projects</h2>
          <span class="section-count">${this.data.projects.length} live apps</span>
        </div>
        <div class="project-card-list">
          ${this.data.projects
            .map(
              (proj) => `
              <button
                type="button"
                class="project-list-btn"
                data-view="project"
                data-id="${escapeHtml(proj.id)}"
              >
                <div class="project-list-top">
                  <span class="project-list-title">${escapeHtml(proj.title)}</span>
                  <span class="project-list-meta">
                    <span class="timeline-badge live">${escapeHtml(proj.status)}</span>
                    <span class="project-open-label">Open &#8594;</span>
                  </span>
                </div>
                <p class="project-list-sub">${escapeHtml(proj.subtitle)}</p>
              </button>
            `
            )
            .join("")}
        </div>
      </section>
    `;

    const skillsCard = `
      <section class="detail-card">
        <div class="card-header-row">
          <h2 class="section-heading">Skilled In</h2>
          <span class="section-count">${this.data.skills.length} skills</span>
        </div>
        <div class="skill-word-cloud">
          ${this.data.skills
            .map(
              (skill) => `
              <button
                type="button"
                class="skill-word-btn"
                data-view="skill"
                data-id="${escapeHtml(skill.id)}"
              >${escapeHtml(skill.name)}</button>
            `
            )
            .join("")}
        </div>
      </section>
    `;

    const achievementsCard = `
      <section class="detail-card">
        <div class="card-header-row">
          <h2 class="section-heading">Certifications &amp; Milestones</h2>
          <span class="section-count">${p.achievements.length} items</span>
        </div>
        <div class="timeline-list">
          ${p.achievements
            .map(
              (ach) => `
              <div class="timeline-item">
                <div class="timeline-head">
                  <span class="timeline-title">${escapeHtml(ach.title)}</span>
                </div>
                <p class="timeline-sub">${escapeHtml(ach.subtitle)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </section>
    `;

    return this.state.tilePage === 0
      ? `${educationCard}${projectsCard}`
      : `${skillsCard}${achievementsCard}`;
  }

  renderLandingTiles() {
    const grid = document.getElementById("landingTilesGrid");
    const prevBtn = document.getElementById("tilesPrevBtn");
    const nextBtn = document.getElementById("tilesNextBtn");
    const pageLabel = document.getElementById("tilesPageLabel");
    const dots = document.querySelectorAll("[data-tile-dot]");

    if (grid) {
      grid.innerHTML = this.buildLandingTileCards();
    }
    if (prevBtn) {
      prevBtn.disabled = this.state.tilePage === 0;
    }
    if (nextBtn) {
      nextBtn.disabled = this.state.tilePage === 1;
    }
    if (pageLabel) {
      pageLabel.textContent = `${this.state.tilePage + 1} / 2`;
    }
    dots.forEach((dot) => {
      const idx = Number(dot.dataset.tileDot);
      dot.classList.toggle("active", idx === this.state.tilePage);
      dot.setAttribute("aria-pressed", idx === this.state.tilePage ? "true" : "false");
    });
  }

  renderLandingProfile() {
    if (!this.dom.mainCanvas) return;
    const p = this.data.personal;
    const githubHref = sanitizeUrl(p.githubUrl) || "#";
    const linkedinHref = sanitizeUrl(p.linkedinUrl) || "#";
    const iconHtml = this.state.theme === "dark" ? "&#9788;" : "&#9790;";

    this.dom.mainCanvas.innerHTML = `
      <div class="canvas-container">
        <section class="hero-card">
          <div class="landing-top-bar">
            <div class="status-badge">
              <span class="status-dot" aria-hidden="true"></span>
              <span>${escapeHtml(p.availability)}</span>
            </div>
            <button
              type="button"
              class="icon-btn"
              data-toggle-theme="true"
              title="Toggle glass theme"
              aria-label="Toggle color theme"
            >
              <span data-theme-icon="true" aria-hidden="true">${iconHtml}</span>
            </button>
          </div>

          <div class="profile-hero-header">
            <div class="profile-pic-frame" aria-hidden="true">
              <div class="profile-pic-inner">${this.renderAvatarMarkup(p)}</div>
            </div>
            <div class="profile-headline-block">
              <h1 class="landing-name">${escapeHtml(p.name)}</h1>
              <div class="landing-sub-meta">
                <span class="meta-inline-item">
                  ${ICONS.pin}
                  <span>${escapeHtml(p.location)}</span>
                </span>
                <span class="meta-inline-item">
                  ${ICONS.cap}
                  <span>${escapeHtml(p.latestQualification)}</span>
                </span>
              </div>
              <p class="landing-bio">${escapeHtml(p.bio)}</p>
            </div>
          </div>

          <div class="contact-pill-row" aria-label="Direct Contact and Social Profiles">
            <div class="contact-pill">
              <a href="tel:${escapeHtml(p.phone.replace(/\s+/g, ""))}" class="contact-pill-link">
                ${ICONS.phone}
                <span class="contact-pill-text">${escapeHtml(p.phone)}</span>
              </a>
              <button type="button" class="copy-chip" data-copy="${escapeHtml(p.phone)}" data-label="phone">Copy</button>
            </div>

            <div class="contact-pill">
              <a href="mailto:${escapeHtml(p.email)}" class="contact-pill-link" title="${escapeHtml(p.email)}">
                ${ICONS.mail}
                <span class="contact-pill-text">${escapeHtml(p.email)}</span>
              </a>
              <button type="button" class="copy-chip" data-copy="${escapeHtml(p.email)}" data-label="email">Copy</button>
            </div>

            <div class="contact-pill">
              <a href="${escapeHtml(githubHref)}" target="_blank" rel="noopener noreferrer" class="contact-pill-link">
                ${ICONS.github}
                <span class="contact-pill-text">${escapeHtml(p.githubLabel)} &#8599;</span>
              </a>
            </div>

            <div class="contact-pill">
              <a href="${escapeHtml(linkedinHref)}" target="_blank" rel="noopener noreferrer" class="contact-pill-link" title="${escapeHtml(p.linkedinLabel)}">
                ${ICONS.linkedin}
                <span class="contact-pill-text">${escapeHtml(p.linkedinLabel)} &#8599;</span>
              </a>
            </div>
          </div>
        </section>

        <!-- 2-Tile Window with Hover/Click Back & Front Navigation -->
        <section class="tiles-carousel-wrapper" aria-label="Profile Highlights">
          <div class="carousel-controls-bar">
            <button
              type="button"
              id="tilesPrevBtn"
              class="carousel-nav-btn"
              data-tile-dir="prev"
              aria-label="Show previous two tiles"
              ${this.state.tilePage === 0 ? "disabled" : ""}
            >&#8592; Back</button>

            <div class="carousel-status-group">
              <div class="carousel-dots" role="group" aria-label="Tile page indicators">
                <button
                  type="button"
                  class="carousel-dot ${this.state.tilePage === 0 ? "active" : ""}"
                  data-tile-dot="0"
                  aria-label="Education and Projects"
                  aria-pressed="${this.state.tilePage === 0 ? "true" : "false"}"
                ></button>
                <button
                  type="button"
                  class="carousel-dot ${this.state.tilePage === 1 ? "active" : ""}"
                  data-tile-dot="1"
                  aria-label="Skilled In and Certifications"
                  aria-pressed="${this.state.tilePage === 1 ? "true" : "false"}"
                ></button>
              </div>
              <span id="tilesPageLabel" class="carousel-page-label">${this.state.tilePage + 1} / 2</span>
            </div>

            <button
              type="button"
              id="tilesNextBtn"
              class="carousel-nav-btn"
              data-tile-dir="next"
              aria-label="Show next two tiles"
              ${this.state.tilePage === 1 ? "disabled" : ""}
            >Next &#8594;</button>
          </div>

          <div id="landingTilesGrid" class="bento-two-col">
            ${this.buildLandingTileCards()}
          </div>
        </section>
      </div>
    `;
  }

  renderProjectDetail(project) {
    if (!this.dom.mainCanvas) return;
    const liveHref = sanitizeUrl(project.liveUrl);
    const githubHref = sanitizeUrl(project.githubUrl);

    this.dom.mainCanvas.innerHTML = `
      <div class="canvas-container">
        <div class="top-nav-crumb">
          <button type="button" class="back-btn" data-view="overview">&#8592; Back to Profile</button>
          <span class="timeline-badge live">${escapeHtml(project.status)}</span>
        </div>

        <section class="hero-card">
          <div class="hero-top-split">
            <div class="hero-copy">
              <div class="eyebrow">Project Overview</div>
              <h2 class="hero-title">${escapeHtml(project.title)}</h2>
              <p class="hero-subtitle">${escapeHtml(project.summary)}</p>
            </div>
            <div class="hero-actions">
              ${
                liveHref
                  ? `<a href="${escapeHtml(liveHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open Live App &#8599;</a>`
                  : ""
              }
              ${
                githubHref
                  ? `<a href="${escapeHtml(githubHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass">GitHub Source &#8599;</a>`
                  : ""
              }
            </div>
          </div>
        </section>

        <div class="bento-two-col">
          <section class="detail-card">
            <div class="card-header-row">
              <h3 class="section-heading">Architecture &amp; Highlights</h3>
              <span class="section-count">${project.highlights.length} points</span>
            </div>
            <ul class="bullet-list">
              ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </section>

          <section class="detail-card">
            <div class="card-header-row">
              <h3 class="section-heading">Technologies Used</h3>
              <span class="section-count">Click skill to open</span>
            </div>
            <div class="chip-wrap">
              ${project.skills
                .map((skillName) => {
                  const matchedSkill = this.findSkillByName(skillName);
                  if (matchedSkill) {
                    return `<button type="button" class="inline-skill-chip" data-view="skill" data-id="${escapeHtml(matchedSkill.id)}">${escapeHtml(skillName)}</button>`;
                  }
                  return `<span class="inline-skill-chip">${escapeHtml(skillName)}</span>`;
                })
                .join("")}
            </div>
          </section>
        </div>
      </div>
    `;
  }

  renderSkillDetail(skill) {
    if (!this.dom.mainCanvas) return;
    const relatedProjects = this.data.projects.filter((proj) =>
      proj.skills.some((s) => s.toLowerCase() === skill.name.toLowerCase())
    );

    this.dom.mainCanvas.innerHTML = `
      <div class="canvas-container">
        <div class="top-nav-crumb">
          <button type="button" class="back-btn" data-view="overview">&#8592; Back to Profile</button>
          <span class="timeline-badge">${escapeHtml(skill.category)}</span>
        </div>

        <section class="hero-card">
          <div class="eyebrow">Technical Skill</div>
          <h2 class="hero-title">${escapeHtml(skill.name)}</h2>
          <p class="hero-subtitle">${escapeHtml(skill.summary)}</p>
        </section>

        <div class="bento-two-col">
          <section class="detail-card">
            <div class="card-header-row">
              <h3 class="section-heading">Applied Capabilities</h3>
              <span class="section-count">${skill.capabilities.length} items</span>
            </div>
            <ul class="bullet-list">
              ${skill.capabilities.map((cap) => `<li>${escapeHtml(cap)}</li>`).join("")}
            </ul>
          </section>

          ${
            relatedProjects.length > 0
              ? `
            <section class="detail-card">
              <div class="card-header-row">
                <h3 class="section-heading">Projects Built With ${escapeHtml(skill.name)}</h3>
                <span class="section-count">${relatedProjects.length} app${relatedProjects.length === 1 ? "" : "s"}</span>
              </div>
              <div class="related-grid">
                ${relatedProjects
                  .map(
                    (proj) => `
                    <button type="button" class="related-card" data-view="project" data-id="${escapeHtml(proj.id)}">
                      <div>
                        <div class="related-card-title">${escapeHtml(proj.title)}</div>
                        <p class="related-card-desc">${escapeHtml(proj.subtitle)}</p>
                      </div>
                      <span class="related-card-cta">Open &#8594;</span>
                    </button>
                  `
                  )
                  .join("")}
              </div>
            </section>`
              : ""
          }
        </div>
      </div>
    `;
  }

  bindEvents() {
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-toggle-theme]")) {
        const next = this.state.theme === "dark" ? "light" : "dark";
        this.applyTheme(next);
        this.showToast(`Switched to ${next} glass theme`);
        return;
      }

      const tileDirBtn = e.target.closest("[data-tile-dir]");
      if (tileDirBtn && !tileDirBtn.disabled) {
        const dir = tileDirBtn.dataset.tileDir;
        this.setTilePage(dir === "next" ? this.state.tilePage + 1 : this.state.tilePage - 1);
        return;
      }

      const tileDotBtn = e.target.closest("[data-tile-dot]");
      if (tileDotBtn) {
        this.setTilePage(Number(tileDotBtn.dataset.tileDot));
        return;
      }

      const navTrigger = e.target.closest("[data-view]");
      if (navTrigger) {
        const view = navTrigger.dataset.view;
        const id = navTrigger.dataset.id || null;
        this.navigate(view, id);
        return;
      }

      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        this.copyText(copyBtn.dataset.copy, copyBtn.dataset.label || "text");
      }
    });

    // Hover-to-advance Back & Next buttons with brief debounce to prevent accidental sweeps
    document.addEventListener("mouseover", (e) => {
      const tileDirBtn = e.target.closest("[data-tile-dir]");
      if (!tileDirBtn || tileDirBtn.disabled) return;
      if (tileDirBtn.contains(e.relatedTarget)) return;

      window.clearTimeout(this.hoverTimer);
      this.hoverTimer = window.setTimeout(() => {
        const dir = tileDirBtn.dataset.tileDir;
        this.setTilePage(dir === "next" ? this.state.tilePage + 1 : this.state.tilePage - 1);
      }, 180);
    });

    document.addEventListener("mouseout", (e) => {
      const tileDirBtn = e.target.closest("[data-tile-dir]");
      if (!tileDirBtn) return;
      if (tileDirBtn.contains(e.relatedTarget)) return;
      window.clearTimeout(this.hoverTimer);
    });

    window.addEventListener("hashchange", () => {
      this.applyHashState();
      this.render();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.state.viewType !== "overview") {
        this.navigate("overview", null, false);
        return;
      }

      if (this.state.viewType === "overview") {
        if (e.key === "ArrowRight") {
          this.setTilePage(this.state.tilePage + 1);
        } else if (e.key === "ArrowLeft") {
          this.setTilePage(this.state.tilePage - 1);
        }
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const app = new ProgressivePortfolioApp(PORTFOLIO_DATA);
  app.init();
});
