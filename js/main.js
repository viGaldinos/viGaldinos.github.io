(() => {
  "use strict";
  const root = document.documentElement;
  root.classList.add("js");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ======================================================================
     Traduções (o português está no próprio HTML)
     ====================================================================== */
  const EN = {
    skip: "Skip to content",
    navLabel: "Main",
    navResults: "Results",
    navHow: "How I work",
    navCases: "Case studies",
    langAria: "Mudar para português",
    ctaTalk: "Get in touch",
    heroStatus: "status: all pipelines healthy",
    heroTitle: 'Data that arrives right.<br><span class="hl">AI that actually ships.</span>',
    heroLead: "I'm Vinicius Galdino, a Senior Data Engineer. I build reliable data pipelines and generative AI automation for financial services, where mistakes are expensive and late data is useless.",
    ctaWork: "See results",
    stSrc: "Sources",
    stSrcItems: "Documents · APIs · Legacy systems · Events",
    stIng: "Ingestion",
    stAi: "AI & modeling",
    stOut: "Delivery",
    stOutItems: "Decisions · Automation · Regulatory reports",
    pipeCaption: "// how my work flows: from messy sources to decisions and automation",
    resTitle: "Results, not promises.",
    photoAlt: "Photo of Vinicius Galdino",
    meTitle: "Hi, I'm Vinicius.",
    meBody: "4+ years of data engineering in financial services. Postgraduate degree in Machine Learning Engineering (FIAP). Based in São Paulo, Brazil.",
    b1: "documents a day read by generative AI during account opening. Extraction is 100% automated.",
    b2: "analysts needed for complaint triage, using generative AI and RAG.",
    b5: "cost reduction on an optimized data lake.",
    b3: "pipelines I own, 100% with monitoring and alerting.",
    b4From: "days",
    b4To: "hours",
    b4: "to stand up a complete data lake, with automated ingestion and cataloging.",
    howTitle: "How I work",
    h1t: "Understand the problem",
    h1b: "Before any code, I learn who uses the data, what breaks today and what that costs the business.",
    h2t: "Build simple and standardized",
    h2b: "Orchestrated pipelines, infrastructure as code and standards the whole team can maintain.",
    h3t: "Deliver where it creates value",
    h3b: "Data ready for decisions, regulatory reports, or AI that takes manual work off the queue.",
    h4t: "Make everything observable",
    h4b: "Monitoring, alerting and access control from day one. No pipeline gets to fail silently.",
    casesTitle: "From problem to result",
    lblIn: "input · problem",
    lblT: "transform · what I did",
    lblOut: "output · result",
    c1Title: "Account opening with AI",
    c1In: "Data from account-opening documents was partly extracted by hand.",
    c1T: "A generative AI pipeline on AWS Bedrock that reads, extracts and structures the data, integrated with the ETL flows.",
    c1Out: "<strong>100% automated</strong>, 2,000+ documents a day. Analysts only do the final review.",
    c2Title: "Complaint triage with RAG",
    c2In: "10 analysts classifying complaints by hand.",
    c2T: "A classification platform built on generative AI, RAG and a vector database.",
    c2Out: "<strong>2 analysts</strong> now handle the same triage.",
    c3Title: "From unstable to reliable",
    c3In: "Pipelines failing several times a day, with no monitoring and no access control.",
    c3T: "Standardized 42+ pipelines, added alerting to all of them and built the Redshift access layer from scratch.",
    c3Out: "<strong>A predictable environment</strong>, monitored and secure for the whole company.",
    stackTitle: "Everyday tools",
    stackLead: "I pick tools for the problem, not the hype. These are the ones I run in production the most.",
    eduLbl: "education",
    eduVal: "Postgrad in Machine Learning Engineering (FIAP) · Systems Analysis and Development (SPTech)",
    langLbl: "languages",
    langVal: "Portuguese · English",
    whereTitle: "// I've shipped data to production at",
    cvFull: "Full résumé (PDF, in Portuguese) ↓",
    contactTitle: "Let's put your data to work.",
    contactLead: "Looking for someone to make your data platform reliable and take AI to production? Reach out.",
    ctaLinkedinMsg: "Message me on LinkedIn",
    ctaEmail: "Send an email",
    backTop: "back to top ↑",
    motionLbl: "pause animations",
  };
  const MOTION_LBL = {
    pt: ["pausar animações", "retomar animações"],
    en: ["pause animations", "resume animations"],
  };

  const META = {
    pt: { title: document.title, description: document.querySelector('meta[name="description"]').content, htmlLang: "pt-BR", locale: "pt-BR" },
    en: {
      title: "Vinicius Galdino · Senior Data Engineer",
      description: "Vinicius Galdino, Senior Data Engineer. Reliable data pipelines and generative AI in production for financial services: BTG Pactual, Itaú, GCB Investimentos.",
      htmlLang: "en",
      locale: "en-US",
    },
  };

  // Rótulos dos nós do pipeline (SVG)
  const PIPE = {
    pt: {
      stages: ["Fontes", "Ingestão", "IA & modelagem", "Entrega"],
      nodes: [
        ["Documentos", "APIs & SaaS", "Sistemas legados", "Eventos"],
        ["Glue · Spark", "Kafka · DMS"],
        ["Bedrock · RAG", "Redshift · SQL"],
        ["Decisões", "Automação", "Relatórios ao regulador"],
      ],
    },
    en: {
      stages: ["Sources", "Ingestion", "AI & modeling", "Delivery"],
      nodes: [
        ["Documents", "APIs & SaaS", "Legacy systems", "Events"],
        ["Glue · Spark", "Kafka · DMS"],
        ["Bedrock · RAG", "Redshift · SQL"],
        ["Decisions", "Automation", "Regulatory reports"],
      ],
    },
  };

  // Guarda o português original a partir do HTML
  const PT = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => { PT[el.dataset.i18n] ??= el.innerHTML; });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { PT[el.dataset.i18nAria] ??= el.getAttribute("aria-label"); });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { PT[el.dataset.i18nAlt] ??= el.getAttribute("alt"); });

  const toggle = document.getElementById("lang-toggle");
  let lang = "pt";

  function setLang(next) {
    lang = next;
    const dict = lang === "en" ? EN : PT;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = dict[el.dataset.i18n];
      if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const v = dict[el.dataset.i18nAria];
      if (v !== undefined) el.setAttribute("aria-label", v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const v = dict[el.dataset.i18nAlt];
      if (v !== undefined) el.setAttribute("alt", v);
    });
    const m = META[lang];
    root.lang = m.htmlLang;
    document.title = m.title;
    document.querySelector('meta[name="description"]').content = m.description;
    toggle.querySelectorAll(".lang-opt").forEach((o) => o.setAttribute("aria-current", String(o.dataset.lang === lang)));
    try { localStorage.setItem("lang", lang); } catch (_) { /* modo privado */ }
    renderPipeline(true);
    formatCounts();
    updateMotionLabel();
  }

  /* ======================================================================
     Pipeline animado (SVG gerado a partir dos dados acima)
     ====================================================================== */
  const canvas = document.getElementById("pipeline-canvas");
  const figure = canvas.closest(".pipeline");
  const SVG_NS = "http://www.w3.org/2000/svg";
  const DESKTOP = window.matchMedia("(min-width: 760px)");
  let pipeVisible = true;

  function el(name, attrs, parent) {
    const n = document.createElementNS(SVG_NS, name);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function renderPipeline(force) {
    if (!DESKTOP.matches) {
      canvas.replaceChildren();
      figure.classList.remove("has-svg");
      return;
    }
    if (!force && canvas.firstChild) return;

    const data = PIPE[lang];
    const W = 1180, H = 380, NW = 220, NH = 50, TOP = 54;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "presentation", focusable: "false" });
    const gEdges = el("g", {}, svg);
    const gDots = el("g", {}, svg);
    const gNodes = el("g", {}, svg);

    const cols = data.nodes.map((nodes, s) => {
      const x = ((W - NW) / (data.nodes.length - 1)) * s;
      el("text", { x: x + 2, y: 18, class: "pl-stage" }, svg).textContent = data.stages[s];
      const slot = (H - TOP) / nodes.length;
      return nodes.map((label, i) => ({ x, y: TOP + slot * (i + 0.5), label }));
    });

    let edgeId = 0;
    cols.forEach((col, s) => {
      if (s === cols.length - 1) return;
      col.forEach((a) => {
        cols[s + 1].forEach((b) => {
          const x1 = a.x + NW, x2 = b.x, mx = (x1 + x2) / 2;
          const id = `pl-e${edgeId++}`;
          el("path", { id, class: "pl-edge", d: `M${x1} ${a.y} C${mx} ${a.y}, ${mx} ${b.y}, ${x2} ${b.y}` }, gEdges);
          if (!reduceMotion) {
            const dot = el("circle", { r: 3.5, class: "pl-dot" + (s === 1 ? " is-ai" : "") }, gDots);
            const dur = (2.4 + Math.random() * 1.8).toFixed(2);
            const anim = el("animateMotion", { dur: `${dur}s`, repeatCount: "indefinite", begin: `-${(Math.random() * dur).toFixed(2)}s` }, dot);
            el("mpath", { href: `#${id}` }, anim);
          }
        });
      });
    });

    cols.forEach((col, s) => {
      col.forEach((n) => {
        const g = el("g", { class: "pl-node" + (s === 2 ? " is-ai" : s === 3 ? " is-out" : "") }, gNodes);
        el("rect", { x: n.x, y: n.y - NH / 2, width: NW, height: NH, rx: 12 }, g);
        el("text", { x: n.x + NW / 2, y: n.y + 5, "text-anchor": "middle" }, g).textContent = n.label;
      });
    });

    canvas.replaceChildren(svg);
    figure.classList.add("has-svg");
    syncPipelinePlayback();
  }

  DESKTOP.addEventListener("change", () => renderPipeline(true));

  // Pausa o SVG fora da tela (economiza CPU/bateria) ou quando o usuário pede
  let motionPaused = false;
  function syncPipelinePlayback() {
    const svg = canvas.querySelector("svg");
    if (!svg || !svg.pauseAnimations) return;
    (pipeVisible && !motionPaused) ? svg.unpauseAnimations() : svg.pauseAnimations();
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      pipeVisible = entry.isIntersecting;
      syncPipelinePlayback();
    }).observe(figure);
  }

  // Botão "pausar animações" (WCAG 2.2.2: movimento contínuo precisa de controle)
  const motionBtn = document.getElementById("motion-toggle");
  function updateMotionLabel() {
    motionBtn.querySelector("span").textContent = MOTION_LBL[lang][motionPaused ? 1 : 0];
  }
  if (!reduceMotion) {
    motionBtn.hidden = false;
    motionBtn.addEventListener("click", () => {
      motionPaused = !motionPaused;
      root.classList.toggle("motion-paused", motionPaused);
      motionBtn.setAttribute("aria-pressed", String(motionPaused));
      updateMotionLabel();
      syncPipelinePlayback();
    });
  }

  /* ======================================================================
     Bento: luzes, contadores e animações ao entrar na tela
     ====================================================================== */
  const lights = document.getElementById("lights");
  for (let i = 0; i < 42; i++) {
    const l = document.createElement("i");
    l.style.transitionDelay = `${i * 22}ms`;
    lights.appendChild(l);
  }

  const counts = [...document.querySelectorAll(".count")];
  const fmt = (n) => new Intl.NumberFormat(META[lang].locale).format(n);
  function formatCounts() {
    counts.forEach((c) => { if (c.dataset.done) c.textContent = fmt(+c.dataset.count); });
  }
  function runCount(c) {
    const target = +c.dataset.count;
    if (reduceMotion) { c.dataset.done = "1"; c.textContent = fmt(target); return; }
    const start = performance.now(), dur = 1300;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      c.textContent = fmt(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick); else c.dataset.done = "1";
    };
    requestAnimationFrame(tick);
  }

  const tiles = document.querySelectorAll(".tile");
  const reveals = document.querySelectorAll(".section-head, .tile, .step, .case, .code-card, .logos, .contact-inner");

  if ("IntersectionObserver" in window) {
    const tileIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in-view");
        e.target.querySelectorAll(".count").forEach(runCount);
        tileIO.unobserve(e.target);
      });
    }, { threshold: 0.35 });
    tiles.forEach((t) => tileIO.observe(t));

    if (!reduceMotion) {
      reveals.forEach((r) => r.classList.add("reveal"));
      const revealIO = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-visible");
          revealIO.unobserve(e.target);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
      reveals.forEach((r) => revealIO.observe(r));
    }
  } else {
    tiles.forEach((t) => t.classList.add("in-view"));
    counts.forEach((c) => { c.dataset.done = "1"; });
  }

  /* ======================================================================
     Idioma inicial, e-mail, header
     ====================================================================== */
  const params = new URLSearchParams(location.search);
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (_) { /* ignore */ }
  const browser = ((navigator.languages && navigator.languages[0]) || navigator.language || "pt").toLowerCase();
  const initial = params.get("lang") || saved || (browser.startsWith("pt") ? "pt" : "en");
  setLang(initial === "en" ? "en" : "pt");
  toggle.addEventListener("click", () => setLang(lang === "pt" ? "en" : "pt"));

  // E-mail montado só no clique (evita robôs de spam)
  const addr = ["vinicius.galdinos", "outlook.com"].join("@");
  document.getElementById("email-link").addEventListener("click", (e) => {
    e.preventDefault();
    const subject = lang === "en" ? "Opportunity · via your website" : "Oportunidade · contato pelo site";
    window.location.href = `mailto:${addr}?subject=${encodeURIComponent(subject)}`;
  });

  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  document.getElementById("year").textContent = String(new Date().getFullYear());
})();
