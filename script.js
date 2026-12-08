const FILE_SYSTEM = {
  root: {
    name: "Home Directory",
    parent: null,
    items: [
      {
        id: "projects",
        type: "folder",
        icon: "📁",
        title: "Projects",
        subtitle: "3 Live Full-Stack & AI Apps",
        badge: "3 items",
        targetPath: "root/projects",
        description:
          "Production-deployed full-stack web apps and modular AI systems built with FastAPI, React, Next.js, Supabase, and Groq LLM pipelines."
      },
      {
        id: "skills",
        type: "folder",
        icon: "🛠️",
        title: "Technical Skills",
        subtitle: "Languages, AI/LLM, Backend & Cloud",
        badge: "6 modules",
        targetPath: "root/skills",
        description:
          "Core engineering stack covering Python, JavaScript, FastAPI, React, PostgreSQL with Row-Level Security, and Groq LLM integrations."
      },
      {
        id: "education",
        type: "folder",
        icon: "🎓",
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
        icon: "🏆",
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
        icon: "📄",
        title: "Resume_GangiReddy.pdf",
        subtitle: "Software & AI Developer CV",
        badge: "PDF",
        description:
          "Computer Science and Engineering graduate (2022–2026) experienced in Python, FastAPI, React, REST APIs, PostgreSQL, Supabase, and Groq LLM services with structured JSON outputs.",
        highlights: [
          "Location: Tadipatri, Andhra Pradesh, India",
          "Email: gmkrs2003@gmail.com | Phone: +91 9392476668",
          "GitHub: github.com/Gmkr542",
          "Focus: Maintainable, well-tested full-stack & AI engineering"
        ],
        tags: ["Python", "FastAPI", "React", "Supabase", "Groq API", "Docker"],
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
        icon: "🔍",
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
        icon: "💬",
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
        icon: "🐞",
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
        icon: "📘",
        title: "README.md",
        subtitle: "Evidence Over Assumption Architecture",
        badge: "DOC",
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
        icon: "⚙️",
        title: "backend/app/services/",
        subtitle: "Modular Investigation Engine",
        badge: "PY",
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
        icon: "📘",
        title: "README.md",
        subtitle: "Social Feed & Realtime Messaging",
        badge: "DOC",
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
        icon: "🗄️",
        title: "supabase/migrations/",
        subtitle: "PostgreSQL Schema & RLS Policies",
        badge: "SQL",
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
        icon: "📘",
        title: "README.md",
        subtitle: "ErrorHunter AI Debugging Workflow",
        badge: "DOC",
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
        icon: "💻",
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
icon: "🤖",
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
icon: "🔌",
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
icon: "🎨",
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
icon: "🗃️",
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
icon: "🚀",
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
icon: "🎓",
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
icon: "🏫",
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
icon: "📘",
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
icon: "☁️",
title: "NPTEL_Cloud_Computing.cert",
subtitle: "Cloud Architecture & Virtualization",
badge: "CERT",
description:
"Completed NPTEL certification covering cloud architecture, virtualization, and distributed systems."
},
{
id: "ach-hackathon",
type: "file",
icon: "⚡",
title: "InterCollege_Hackathon.log",
subtitle: "Collaboration Web Portal Prototype",
badge: "EVENT",
description:
"Built an interactive web portal prototype for inter-college student collaboration and project sharing."
},
{
id: "ach-dsa",
type: "file",
icon: "🧩",
title: "DSA_Problem_Solving.stats",
subtitle: "50+ Problems on LeetCode & HackerRank",
badge: "50+",
description:
"Solved 50+ data structures and algorithm challenges across LeetCode and HackerRank."
},
{
id: "ach-oss",
type: "file",
icon: "🌐",
title: "Open_Source_Workflows.git",
subtitle: "GitHub Deployments & CI/CD",
badge: "GIT",
description:
"Building and deploying full-stack web and AI projects on GitHub using branching, PRs, and GitHub Actions."
}
]
}
};
let currentPath = "root";
let historyStack = ["root"];
let selectedItem = null;
const tileGrid = document.getElementById("tileGrid");
const breadcrumbs = document.getElementById("breadcrumbs");
const folderTitle = document.getElementById("folderTitle");
const itemCount = document.getElementById("itemCount");
const statusPath = document.getElementById("statusPath");
const inspectorPanel = document.getElementById("inspectorPanel");
const searchInput = document.getElementById("searchInput");
const backBtn = document.getElementById("backBtn");
const upBtn = document.getElementById("upBtn");
function navigateTo(path, pushHistory = true) {
if (!FILE_SYSTEM[path]) return;
currentPath = path;
selectedItem = null;
if (searchInput) searchInput.value = "";
if (pushHistory && historyStack[historyStack.length - 1] !== path) {
historyStack.push(path);
}
updateNavButtons();
updateSidebarActive();
renderBreadcrumbs();
renderTiles();
renderEmptyInspector();
}
function updateNavButtons() {
if (backBtn) backBtn.disabled = historyStack.length <= 1;
if (upBtn) upBtn.disabled = !FILE_SYSTEM[currentPath].parent;
}
function updateSidebarActive() {
document.querySelectorAll(".nav-item").forEach((btn) => {
const target = btn.dataset.path;
btn.classList.toggle(
"active",
currentPath === target || currentPath.startsWith(target + "/")
);
});
}
function renderBreadcrumbs() {
if (!breadcrumbs) return;
const parts = currentPath.split("/");
let acc = "";
breadcrumbs.innerHTML = parts
.map((part, idx) => {
acc = idx === 0 ? part : ${acc}/${part};
const label = FILE_SYSTEM[acc]?.name || part;
const isLast = idx === parts.length - 1;
return <span class="crumb ${isLast ? "current" : ""}" data-path="${acc}">${label}</span> ${!isLast ? "<span>/</span>" : ""};
})
.join("");
breadcrumbs.querySelectorAll(".crumb").forEach((el) => {
el.addEventListener("click", () => navigateTo(el.dataset.path));
});
if (statusPath) {
statusPath.textContent = ~/${currentPath.replace("root", "Gmkr542")};
}
}
function renderTiles(filterQuery = "") {
if (!tileGrid) return;
const folder = FILE_SYSTEM[currentPath];
if (folderTitle) folderTitle.textContent = folder.name;
const q = filterQuery.trim().toLowerCase();
const filtered = folder.items.filter((item) => {
if (!q) return true;
const tagText = (item.tags || []).join(" ").toLowerCase();
return (
item.title.toLowerCase().includes(q) ||
item.subtitle.toLowerCase().includes(q) ||
tagText.includes(q)
);
});
if (itemCount) {
itemCount.textContent = ${filtered.length} item${filtered.length === 1 ? "" : "s"};
}
tileGrid.innerHTML = filtered
.map(
(item) => <div class="tile ${selectedItem?.id === item.id ? "selected" : ""}" data-id="${item.id}"> <div> <div class="tile-top"> <span class="tile-icon">${item.icon}</span> <span class="tile-badge ${item.live ? "live" : ""}">${item.badge}</span> </div> <div class="tile-title">${item.title}</div> <div class="tile-subtitle">${item.subtitle}</div> </div> ${ item.tags ?${item.tags
.slice(0, 3)
.map((t) => <span class="mini-tag">${t}</span>)
.join("")}: "" } </div>
)
.join("");
tileGrid.querySelectorAll(".tile").forEach((tileEl) => {
const item = filtered.find((i) => i.id === tileEl.dataset.id);
tileEl.addEventListener("click", () => {
selectedItem = item;
renderTiles(searchInput ? searchInput.value : "");
renderInspector(item);
});
tileEl.addEventListener("dblclick", () => {
if (item.type === "folder" && item.targetPath) {
navigateTo(item.targetPath);
}
});
});
}
function renderEmptyInspector() {
if (!inspectorPanel) return;
inspectorPanel.innerHTML = `

🗂️
Select a File or Folder
Click any tile to inspect details, or double-click folders to explore inside.
`;
}
function renderInspector(item) {
if (!inspectorPanel) return;
inspectorPanel.innerHTML = `

${item.icon}

${item.title}
${item.type.toUpperCase()} • ${item.badge}

${item.description || item.subtitle}
${
item.highlights
? `

Key Highlights
{item.highlights.map((h) => `<li>{h}`).join("")}
`
: ""
}
${
item.tags
? <div class="inspector-section"> <h4>Tech Stack</h4> <div class="chip-wrap"> ${item.tags.map((t) =>${t}).join("")} </div> </div>
: ""
}
${
item.type === "folder" && item.targetPath
? <button class="btn btn-primary" id="openFolderAction">Open Folder →</button>
: ""
}
${
item.liveUrl
? <a href="${item.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Launch Live App ↗</a>
: ""
}
${
item.githubUrl
? <a href="${item.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">View GitHub Source ↗</a>
: ""
}

`;
const openBtn = document.getElementById("openFolderAction");
if (openBtn) {
openBtn.addEventListener("click", () => navigateTo(item.targetPath));
}
}
if (backBtn) {
backBtn.addEventListener("click", () => {
if (historyStack.length > 1) {
historyStack.pop();
navigateTo(historyStack[historyStack.length - 1], false);
}
});
}
if (upBtn) {
upBtn.addEventListener("click", () => {
const parent = FILE_SYSTEM[currentPath].parent;
if (parent) navigateTo(parent);
});
}
if (searchInput) {
searchInput.addEventListener("input", (e) => {
renderTiles(e.target.value);
});
}
document.querySelectorAll(".nav-item").forEach((btn) => {
btn.addEventListener("click", () => navigateTo(btn.dataset.path));
});
const openResumeBtn = document.getElementById("openResumeBtn");
if (openResumeBtn) {
openResumeBtn.addEventListener("click", () => {
navigateTo("root");
const resume = FILE_SYSTEM.root.items.find((i) => i.id === "resume-file");
selectedItem = resume;
renderTiles();
renderInspector(resume);
});
}
navigateTo("root", false);


<div class="app-shell">
  <aside class="profile-sidebar">
    <div class="profile-card">
      <div class="status-badge"><span class="status-dot"></span> Open to Software & AI Roles</div>
      <div class="avatar-ring"><div class="avatar">GR</div></div>
      <h1 class="dev-name">Gangi Reddy Malli Karjuna Reddy</h1>
      <p class="dev-handle">@Gmkr542 • B.Tech CSE (2022–2026)</p>
      <p class="dev-bio">Computer Science graduate building full-stack web apps, modular FastAPI backends, and hallucination-resistant AI workflows.</p>
      <div class="meta-list">
        <div class="meta-item"><span>📍</span><span>Tadipatri, Andhra Pradesh, India</span></div>
        <div class="meta-item"><span>🎓</span><span>Tadipatri Engineering College (JNTUA)</span></div>
        <div class="meta-item"><span>✉️</span><a href="mailto:gmkrs2003@gmail.com">gmkrs2003@gmail.com</a></div>
        <div class="meta-item"><span>📞</span><a href="tel:+919392476668">+91 9392476668</a></div>
      </div>
      <div class="quick-links">
        <a href="https://github.com/Gmkr542" target="_blank" rel="noopener noreferrer" class="btn btn-primary">GitHub ↗</a>
        <button id="openResumeBtn" class="btn btn-secondary">Quick Resume</button>
      </div>
    </div>
    <div class="quick-nav">
      <div class="nav-title">QUICK ACCESS</div>
      <button class="nav-item active" data-path="root">🏠 Home Directory</button>
      <button class="nav-item" data-path="root/projects">📁 Projects (3)</button>
      <button class="nav-item" data-path="root/skills">📁 Technical Skills</button>
      <button class="nav-item" data-path="root/education">📁 Education</button>
      <button class="nav-item" data-path="root/achievements">📁 Certifications & Awards</button>
    </div>
  </aside>

  <main class="explorer-window">
    <header class="explorer-toolbar">
      <div class="nav-controls">
        <button id="backBtn" class="icon-btn" title="Back" disabled>←</button>
        <button id="upBtn" class="icon-btn" title="Up" disabled>↑</button>
      </div>
      <div id="breadcrumbs" class="breadcrumbs"></div>
      <div class="search-box">
        <span>🔍</span>
        <input type="text" id="searchInput" placeholder="Filter tiles, stacks, files..." />
      </div>
    </header>
    <div class="explorer-body">
      <section class="tile-viewport">
        <div class="section-header">
          <h2 id="folderTitle">Home Directory</h2>
          <span id="itemCount" class="item-count">5 items</span>
        </div>
        <div id="tileGrid" class="tile-grid"></div>
      </section>
      <aside id="inspectorPanel" class="inspector-panel"></aside>
    </div>
    <footer class="status-bar">
      <span id="statusPath">~/Gmkr542</span>
      <span>Double-click folders to open • Click files to inspect</span>
    </footer>
  </main>
</div>
