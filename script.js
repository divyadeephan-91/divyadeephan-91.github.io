/* =========================================================
   EDIT YOUR CONTENT HERE — everything on the page comes from
   this PROFILE object. No HTML changes needed.
   ========================================================= */
const PROFILE = {
  name: "Your Name",
  initials: "YN",
  roles: ["LLM applications", "RAG pipelines", "AI agents", "ML systems"],
  tagline:
    "AI engineer turning large language models and machine learning into reliable, production-grade products — from prototype to scale.",
  resume: "assets/resume.pdf",
  email: "you@example.com",

  stats: [
    { value: "4+", label: "Years in AI / ML" },
    { value: "15+", label: "Models shipped" },
    { value: "1M+", label: "Requests served / month" },
  ],

  about: [
    "I'm an <strong>AI engineer</strong> who loves the space where research meets real users. I design and ship systems built on <strong>LLMs, retrieval, and classical ML</strong> — with the evaluation, monitoring, and guardrails that make them trustworthy.",
    "Recently I've focused on <strong>agentic workflows</strong>, <strong>retrieval-augmented generation</strong>, and <strong>fine-tuning</strong> smaller models to cut cost and latency without losing quality.",
    "Outside of work you'll find me reading papers, contributing to open source, and experimenting with whatever model dropped this week.",
  ],

  // category must match one of the filters below
  projects: [
    {
      title: "Enterprise RAG Assistant",
      icon: "🔎",
      category: "LLM",
      description:
        "Retrieval-augmented chat assistant over 50k internal documents with hybrid search, re-ranking, citations and an automated evaluation suite.",
      impact: "↓ 60% support ticket volume",
      tags: ["Python", "LangGraph", "pgvector", "FastAPI"],
      github: "https://github.com/",
      demo: "",
    },
    {
      title: "Multi-Agent Research Copilot",
      icon: "🤖",
      category: "Agents",
      description:
        "Tool-using agents that plan, browse, and synthesize market research reports, with human-in-the-loop review and trace-level observability.",
      impact: "Reports in 10 min vs. 2 days",
      tags: ["Claude API", "MCP", "TypeScript", "Langfuse"],
      github: "https://github.com/",
      demo: "https://example.com",
    },
    {
      title: "Domain LLM Fine-Tuning",
      icon: "🧠",
      category: "LLM",
      description:
        "LoRA fine-tuned an open 8B model on domain data for structured extraction, matching a frontier model on accuracy at a fraction of the cost.",
      impact: "↓ 85% inference cost",
      tags: ["PyTorch", "PEFT", "vLLM", "W&B"],
      github: "https://github.com/",
      demo: "",
    },
    {
      title: "Document Intelligence Pipeline",
      icon: "📄",
      category: "Vision",
      description:
        "OCR + layout-aware model pipeline that extracts fields from invoices and IDs, with confidence scoring and human review routing.",
      impact: "98.2% field accuracy",
      tags: ["Vision LLMs", "OpenCV", "Celery", "AWS"],
      github: "https://github.com/",
      demo: "",
    },
    {
      title: "Churn Prediction Platform",
      icon: "📈",
      category: "ML",
      description:
        "End-to-end ML platform with feature store, gradient-boosted models, SHAP explanations and automated retraining on drift.",
      impact: "+12% customer retention",
      tags: ["XGBoost", "MLflow", "Airflow", "SQL"],
      github: "https://github.com/",
      demo: "",
    },
    {
      title: "LLM Eval Harness",
      icon: "🧪",
      category: "MLOps",
      description:
        "Open-source toolkit for regression-testing prompts and models with LLM-as-judge, golden datasets and CI integration.",
      impact: "⭐ 400+ GitHub stars",
      tags: ["Python", "pytest", "GitHub Actions", "Docker"],
      github: "https://github.com/",
      demo: "",
    },
  ],

  experience: [
    {
      date: "2024 — Present",
      role: "AI Engineer",
      company: "Company Name",
      points: [
        "Lead development of LLM-powered features used by thousands of customers daily.",
        "Built the RAG and agent platform, including evaluation, guardrails and cost monitoring.",
        "Mentor engineers on prompt engineering, evals and production ML best practices.",
      ],
    },
    {
      date: "2022 — 2024",
      role: "Machine Learning Engineer",
      company: "Previous Company",
      points: [
        "Designed and deployed NLP and forecasting models serving real-time predictions.",
        "Set up MLOps pipelines (training, registry, CI/CD, monitoring) cutting release time by 70%.",
      ],
    },
    {
      date: "2021 — 2022",
      role: "Data Scientist",
      company: "First Company",
      points: [
        "Built analytics and classification models that informed product and pricing decisions.",
      ],
    },
  ],

  skills: [
    { group: "LLMs & GenAI", icon: "✨", items: ["Claude / GPT APIs", "RAG", "Agents & tool use", "MCP", "Prompt engineering", "Fine-tuning (LoRA)", "Evals"] },
    { group: "Machine Learning", icon: "🧠", items: ["PyTorch", "Hugging Face", "scikit-learn", "XGBoost", "NLP", "Computer vision"] },
    { group: "Data & Retrieval", icon: "🗄️", items: ["PostgreSQL", "pgvector", "Pinecone", "Elasticsearch", "Pandas", "Spark"] },
    { group: "Engineering & MLOps", icon: "⚙️", items: ["Python", "TypeScript", "FastAPI", "Docker", "Kubernetes", "AWS / GCP", "MLflow"] },
  ],

  contactText:
    "I'm open to new opportunities, collaborations and interesting AI problems. Whether you have a question or just want to say hi, my inbox is always open.",

  socials: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/in/",
    x: "",
    huggingface: "",
  },
};

/* =========================================================
   Rendering — no need to edit below unless changing behaviour
   ========================================================= */
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const ICONS = {
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9zm-1.3 19.4h2L6.5 3.2H4.3l13.3 17.4z"/></svg>',
  huggingface: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/><path d="M8 14.5c1 1.5 2.4 2.2 4 2.2s3-.7 4-2.2"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>',
};

function render() {
  const p = PROFILE;
  document.title = `${p.name} — AI Engineer`;
  $("#hero-name").textContent = p.name;
  $("#footer-name").textContent = p.name;
  $("#logo-initials").textContent = p.initials;
  $("#photo-fallback").textContent = p.initials;
  $("#hero-tagline").textContent = p.tagline;
  $("#resume-link").href = p.resume;
  $("#year").textContent = new Date().getFullYear();

  $("#hero-stats").innerHTML = p.stats
    .map((s) => `<li><strong class="gradient-text">${esc(s.value)}</strong><span>${esc(s.label)}</span></li>`)
    .join("");

  // About paragraphs intentionally allow <strong> markup
  $("#about-text").innerHTML = p.about.map((t) => `<p class="reveal">${t}</p>`).join("");

  // Projects + filters
  const cats = ["All", ...new Set(p.projects.map((x) => x.category))];
  $("#project-filters").innerHTML = cats
    .map((c, i) => `<button class="filter${i === 0 ? " active" : ""}" data-filter="${esc(c)}" role="tab">${esc(c)}</button>`)
    .join("");
  $("#projects-grid").innerHTML = p.projects
    .map(
      (x) => `
      <article class="project reveal" data-category="${esc(x.category)}">
        <div class="project__top">
          <div class="project__icon">${x.icon}</div>
          <div class="project__links">
            ${x.github ? `<a href="${esc(x.github)}" target="_blank" rel="noopener" aria-label="${esc(x.title)} source code">${ICONS.github}</a>` : ""}
            ${x.demo ? `<a href="${esc(x.demo)}" target="_blank" rel="noopener" aria-label="${esc(x.title)} live demo">${ICONS.external}</a>` : ""}
          </div>
        </div>
        <h3>${esc(x.title)}</h3>
        <p>${esc(x.description)}</p>
        ${x.impact ? `<div class="project__impact">${esc(x.impact)}</div>` : ""}
        <ul class="tags">${x.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </article>`
    )
    .join("");

  $("#project-filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
    const f = btn.dataset.filter;
    document.querySelectorAll(".project").forEach((card) => {
      card.classList.toggle("hidden", f !== "All" && card.dataset.category !== f);
    });
  });

  // Experience
  $("#timeline").innerHTML = p.experience
    .map(
      (e) => `
      <li class="timeline__item reveal">
        <span class="timeline__date">${esc(e.date)}</span>
        <h3 class="timeline__role">${esc(e.role)} <span class="timeline__company">@ ${esc(e.company)}</span></h3>
        <ul class="timeline__points">${e.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
      </li>`
    )
    .join("");

  // Skills
  $("#skills-grid").innerHTML = p.skills
    .map(
      (g) => `
      <div class="skill-group reveal">
        <h3><span>${g.icon}</span>${esc(g.group)}</h3>
        <div class="chips">${g.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div>
      </div>`
    )
    .join("");

  // Contact
  $("#contact-text").textContent = p.contactText;
  $("#contact-email").href = `mailto:${p.email}`;
  const socials = { ...p.socials, email: `mailto:${p.email}` };
  $("#socials").innerHTML = Object.entries(socials)
    .filter(([k, v]) => v && ICONS[k])
    .map(([k, v]) => `<li><a href="${esc(v)}" target="_blank" rel="noopener" aria-label="${k}">${ICONS[k]}</a></li>`)
    .join("");
}

/* Typing effect for the hero role */
function typeRoles() {
  const el = $("#typed-role");
  const roles = PROFILE.roles;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || roles.length < 2) return;
  let r = 0, i = roles[0].length, deleting = true;
  const tick = () => {
    const word = roles[r];
    i += deleting ? -1 : 1;
    el.textContent = word.slice(0, i);
    let delay = deleting ? 45 : 85;
    if (!deleting && i === word.length) { deleting = true; delay = 1800; }
    else if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2000);
}

/* Animated neural-network background */
function neuralBackground() {
  const canvas = $("#neural-bg");
  const ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, nodes, raf;
  const mouse = { x: -9999, y: -9999 };

  function init() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(90, Math.floor((w * h) / 14000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.8,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const maxD = 140;
    for (let a = 0; a < nodes.length; a++) {
      const n = nodes[a];
      if (!reduced) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      for (let b = a + 1; b < nodes.length; b++) {
        const m = nodes[b];
        const d = Math.hypot(n.x - m.x, n.y - m.y);
        if (d < maxD) {
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.18 * (1 - d / maxD)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
        }
      }
      const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
      if (md < 180) {
        ctx.strokeStyle = `rgba(167, 139, 250, ${0.4 * (1 - md / 180)})`;
        ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.fillStyle = md < 180 ? "#a78bfa" : "#22d3ee";
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduced) raf = requestAnimationFrame(draw);
  }

  init(); draw();
  window.addEventListener("resize", () => { cancelAnimationFrame(raf); init(); draw(); });
  canvas.parentElement.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top;
  });
  canvas.parentElement.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
}

/* Nav: scrolled state, mobile menu, active link */
function navBehaviour() {
  const nav = $("#nav"), toggle = $("#nav-toggle");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll("#nav-links a").forEach((a) =>
    a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); })
  );

  const links = [...document.querySelectorAll("#nav-links a:not(.btn)")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${en.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));
}

/* Fade-in on scroll */
function reveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

render();
typeRoles();
neuralBackground();
navBehaviour();
reveal();
