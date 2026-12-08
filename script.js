"use strict";

const PORTFOLIO_DATA = {
  personal: {
    monogram: "GR",
    name: "Gangi Reddy Malli Karjuna Reddy",
    role: "Software & AI Developer • @Gmkr542",
    availability: "Open to Software & AI Roles",
    sidebarTagline:
      "B.Tech CSE • Building deterministic AI workflows, modular FastAPI backends & React apps.",
    heroHeadline: "Full-Stack & AI Engineer Building Deterministic LLM Systems",
    bio:
      "Computer Science and Engineering developer experienced in Python, FastAPI, React, REST APIs, PostgreSQL, Supabase, and Groq LLM services with validated structured JSON outputs and deterministic fallback scoring.",
    location: "Tadipatri, Andhra Pradesh",
    email: "gmkrs2003@gmail.com",
    phone: "+91 9392476668",
    githubHandle: "github.com/Gmkr542",
    githubUrl: "https://github.com/Gmkr542",
    linkedinLabel: "mallikarjunareddy-g",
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
      subtitle: "AI-Powered Developer Debugging Workspace",
      status: "LIVE",
      summary:
        "Developer debugging workspace that analyzes Python code, explains runtime failures, generates corrected code, and surfaces practical code improvements.",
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

class ProfileExplorerApp {
  constructor(data) {
    this.data = data;
    this.state = {
      viewType: "overview",
      activeId: null,
      theme: this.resolveInitialTheme()
    };

    this.dom = {
      sidebarTagline: document.getElementById("sidebarTagline"),
      sidebarProjectsList: document.getElementById("sidebarProjectsList"),
      sidebarSkillsList: document.getElementById("sidebarSkillsList"),
      mainCanvas: document.getElementById("mainCanvas"),
      overviewBtn: document.getElementById("overviewBtn"),
      backToOverviewFooterBtn: document.getElementById("backToOverviewFooterBtn"),
      themeToggleBtn: document.getElementById("themeToggleBtn"),
      themeIcon: document.getElementById("themeIcon"),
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
    if (this.dom.themeIcon) {
      this.dom.themeIcon.innerHTML = theme === "dark" ? "&#9788;" : "&#9790;";
    }
    try {
      localStorage.setItem("gmkr_portfolio_theme", theme);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  init() {
    this.applyTheme(this.state.theme);
    this.renderSidebar();
    this.applyHashState();
    this.bindEvents();
    this.render();
  }

  renderSidebar() {
    if (this.dom.sidebarTagline) {
      this.dom.sidebarTagline.textContent = this.data.personal.sidebarTagline;
    }

    if (this.dom.sidebarProjectsList) {
      this.dom.sidebarProjectsList.innerHTML = this.data.projects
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
                      title="Launch ${escapeHtml(proj.title)} live"
                      aria-label="Launch ${escapeHtml(proj.title)} in new tab"
                    >&#8599;</a>`
                  : ""
              }
            </li>
          `;
        })
        .join("");
    }

    if (this.dom.sidebarSkillsList) {
      this.dom.sidebarSkillsList.innerHTML = this.data.skills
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
        .join("");
    }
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

  updateSidebarActiveStates() {
    const isOverview = this.state.viewType === "overview";
    if (this.dom.overviewBtn) {
      this.dom.overviewBtn.setAttribute("aria-current", isOverview ? "page" : "false");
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
    this.updateSidebarActiveStates();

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

    this.renderPersonalOverview();
  }

  renderPersonalOverview() {
    if (!this.dom.mainCanvas) return;
    const p = this.data.personal;
    const githubHref = sanitizeUrl(p.githubUrl);
    const linkedinHref = sanitizeUrl(p.linkedinUrl);

    this.dom.mainCanvas.innerHTML = `
      <div class="canvas-container">
        <section class="hero-card">
          <div class="hero-top-split">
            <div class="hero-copy">
              <div class="eyebrow">Personal Overview</div>
              <h2 class="hero-title">${escapeHtml(p.heroHeadline)}</h2>
              <p class="hero-subtitle">${escapeHtml(p.bio)}</p>
            </div>
            <div class="hero-actions">
              ${
                linkedinHref
                  ? `<a href="${escapeHtml(linkedinHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">LinkedIn &#8599;</a>`
                  : ""
              }
              ${
                githubHref
                  ? `<a href="${escapeHtml(githubHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass">GitHub &#8599;</a>`
                  : ""
              }
              <button type="button" class="btn btn-glass" data-view="project" data-id="factygo">Projects &#8594;</button>
            </div>
          </div>

          <div class="hero-meta-strip" aria-label="Contact and Social Details">
            <div class="meta-cell">
              <span class="meta-label">Location</span>
              <div class="meta-value-row">
                <span class="meta-value-text" title="${escapeHtml(p.location)}">${escapeHtml(p.location)}</span>
              </div>
            </div>

            <div class="meta-cell">
              <span class="meta-label">Email</span>
              <div class="meta-value-row">
                <a href="mailto:${escapeHtml(p.email)}" title="${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>
                <button type="button" class="copy-chip" data-copy="${escapeHtml(p.email)}" data-label="email">Copy</button>
              </div>
            </div>

            <div class="meta-cell">
              <span class="meta-label">Phone</span>
              <div class="meta-value-row">
                <a href="tel:${escapeHtml(p.phone.replace(/\s+/g, ""))}">${escapeHtml(p.phone)}</a>
                <button type="button" class="copy-chip" data-copy="${escapeHtml(p.phone)}" data-label="phone">Copy</button>
              </div>
            </div>

            <div class="meta-cell">
              <span class="meta-label">LinkedIn</span>
              <div class="meta-value-row">
                <a href="${escapeHtml(linkedinHref || "#")}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(p.linkedinUrl)}">${escapeHtml(p.linkedinLabel)} &#8599;</a>
                <button type="button" class="copy-chip" data-copy="${escapeHtml(p.linkedinUrl)}" data-label="LinkedIn URL">Copy</button>
              </div>
            </div>
          </div>
        </section>

        <div class="bento-two-col">
          <section class="detail-card">
            <div class="card-header-row">
              <h3 class="section-heading">Education</h3>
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

          <section class="detail-card">
            <div class="card-header-row">
              <h3 class="section-heading">Certifications &amp; Milestones</h3>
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
        </div>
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
          <button type="button" class="back-btn" data-view="overview">&#8592; Back to Personal Overview</button>
          <span class="timeline-badge live">${escapeHtml(project.status)}</span>
        </div>

        <section class="hero-card">
          <div class="hero-top-split">
            <div class="hero-copy">
              <div class="eyebrow">Project Case Study</div>
              <h2 class="hero-title">${escapeHtml(project.title)}</h2>
              <p class="hero-subtitle">${escapeHtml(project.summary)}</p>
            </div>
            <div class="hero-actions">
              ${
                liveHref
                  ? `<a href="${escapeHtml(liveHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Launch Live App &#8599;</a>`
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
              <span class="section-count">Click skill to inspect</span>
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
          <button type="button" class="back-btn" data-view="overview">&#8592; Back to Personal Overview</button>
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
                      <span class="related-card-cta">Open Case Study &#8594;</span>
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
    this.dom.themeToggleBtn?.addEventListener("click", () => {
      const next = this.state.theme === "dark" ? "light" : "dark";
      this.applyTheme(next);
      this.showToast(`Switched to ${next} glass theme`);
    });

    this.dom.overviewBtn?.addEventListener("click", () => {
      this.navigate("overview", null);
    });

    this.dom.backToOverviewFooterBtn?.addEventListener("click", () => {
      this.navigate("overview", null);
    });

    document.addEventListener("click", (e) => {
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

    window.addEventListener("hashchange", () => {
      this.applyHashState();
      this.render();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.state.viewType !== "overview") {
        this.navigate("overview", null, false);
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const app = new ProfileExplorerApp(PORTFOLIO_DATA);
  app.init();
});
