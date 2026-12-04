import { content } from "./content.js";

const STORAGE = { theme: "mc_theme", lang: "mc_lang" };
const $ = (id) => document.getElementById(id);

let lang = getInitialLang();
let toastTimer = null;

function storeGet(key) {
  try { return localStorage.getItem(key); } catch (_) { return null; }
}
function storeSet(key, val) {
  try { localStorage.setItem(key, val); } catch (_) {}
}

function getInitialLang() {
  const saved = storeGet(STORAGE.lang);
  return saved === "es" || saved === "en" ? saved : "en";
}

function getTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function t(val) {
  return Array.isArray(val) ? val[lang === "es" ? 1 : 0] : val;
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? "" : String(v));
  }
  for (const child of Array.isArray(children) ? children : [children]) {
    if (child == null || child === false) continue;
    node.append(typeof child === "string" ? document.createTextNode(child) : child);
  }
  return node;
}

function svgEl(tag, attrs = {}, children = []) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") node.textContent = v;
    else node.setAttribute(k, String(v));
  }
  for (const child of children) if (child) node.append(child);
  return node;
}

function applyTheme(next, persist = true) {
  if (next === "dark") document.documentElement.setAttribute("data-theme", "dark");
  else document.documentElement.removeAttribute("data-theme");
  if (persist) storeSet(STORAGE.theme, next);
  updateHeaderAria();
}

function toggleTheme() {
  applyTheme(getTheme() === "dark" ? "light" : "dark");
}

function toggleLang() {
  lang = lang === "en" ? "es" : "en";
  document.documentElement.lang = lang;
  storeSet(STORAGE.lang, lang);
  renderAll();
}

function showToast(msg) {
  const box = $("toast");
  if (!box) return;
  box.textContent = msg;
  box.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("is-shown"), 2200);
}

async function copyEmail() {
  const email = content.meta.email;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
    } else {
      const ta = el("textarea", { "aria-hidden": "true" });
      ta.value = email; // textarea has no value attribute; set the property
      ta.style.cssText = "position:fixed;opacity:0;pointer-events:none;";
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(t(content.ui.copied));
  } catch (_) {
    showToast(email);
  }
}

function updateHeaderAria() {
  const ui = content.ui;
  const themeBtn = $("theme-toggle");
  const langBtn = $("lang-toggle");
  const menuBtn = $("menu-toggle");
  const isDark = getTheme() === "dark";
  if (themeBtn) themeBtn.setAttribute("aria-label", t(isDark ? ui.nav.light : ui.nav.dark));
  if (langBtn) {
    langBtn.textContent = lang === "en" ? "EN / es" : "en / ES";
    langBtn.setAttribute("aria-label", t(ui.nav.switchLang));
  }
  if (menuBtn) {
    const open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.textContent = t(open ? ui.nav.close : ui.nav.menu);
  }
}

function renderChrome() {
  const ui = content.ui;
  const m = content.meta;
  document.documentElement.lang = lang;
  document.title = t(ui.docTitle);
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", t(ui.docDesc));

  const skip = $("skip-link");
  if (skip) skip.textContent = t(ui.skip);

  const hv = $("header-version");
  if (hv) {
    hv.replaceChildren(
      document.createTextNode(m.version + " "),
      el("span", { class: "version-date", text: "· " + t(ui.updated) })
    );
  }
  const mv = $("mobile-version");
  if (mv) mv.textContent = `${m.version} · ${t(ui.updated)}`;

  document.querySelectorAll("[data-nav]").forEach((a) => {
    const key = a.getAttribute("data-nav");
    if (ui.nav[key]) a.textContent = t(ui.nav[key]);
  });

  updateHeaderAria();
}

function renderPrintHeader() {
  const m = content.meta;
  const p = content.ui.print;
  $("print-header").replaceChildren(
    el("h1", { class: "print-name", text: m.legalName }),
    el("p", { class: "print-sub", text: t(p.subtitle) }),
    el("div", {
      class: "print-contact-row",
      text: `${m.email} · github.com/${m.githubHandle} · x.com/${m.xHandle.slice(1)} · ${t(content.ui.location)}`
    }),
    el("div", { class: "print-meta-block" }, [el("strong", { text: t(p.eduHead) + ": " }), t(p.edu)]),
    el("div", { class: "print-meta-block" }, [el("strong", { text: t(p.availHead) + ": " }), t(p.avail)])
  );

  $("print-languages").replaceChildren(
    el("h2", { class: "section-heading", text: t(p.langHead) }),
    el("p", { text: t(p.lang) })
  );
}

function renderHero() {
  const h = content.hero;
  const [before, emph, after] = t(h.heading);

  const title = el("h1", { class: "hero-title", id: "hero-title" }, [
    before,
    el("em", { text: emph }),
    after
  ]);

  const facts = el("ul", { class: "fact-row" }, t(h.facts).map(([num, label]) =>
    el("li", {}, [el("b", { class: "fact-num", text: num }), el("span", { class: "fact-label", text: label })])
  ));

  const ctas = el("div", { class: "cta-row" }, [
    el("a", { class: "btn btn-primary", href: "#work", text: t(h.ctaWork) }),
    el("button", { class: "btn btn-secondary", type: "button", text: t(h.ctaResume), onclick: () => window.print() }),
    el("a", { class: "btn btn-secondary", href: content.meta.githubUrl, target: "_blank", rel: "noopener noreferrer", text: h.ctaGithub })
  ]);

  const metaStrip = el(
    "div",
    { class: "hero-meta-strip" },
    h.metaStrip.map(([label, value]) =>
      el("div", { class: "meta-item" }, [
        el("span", { class: "meta-item-label mono", text: t(label) }),
        el("span", { class: "meta-item-value", text: t(value) })
      ])
    )
  );

  $("hero").replaceChildren(
    el("div", { class: "margin-col", text: t(content.ui.sections.hero) }),
    el("div", { class: "content-col" }, [
      el("div", { class: "status-pill mono" }, [
        el("span", { class: "status-dot", "aria-hidden": "true" }),
        t(h.status)
      ]),
      title,
      el("p", { class: "hero-sub", text: t(h.subheading) }),
      facts,
      ctas,
      metaStrip
    ])
  );
}

function makeMediaImage(src, alt, container) {
  const img = el("img", { src, alt, loading: "lazy", decoding: "async" });
  img.addEventListener("error", () => {
    container.classList.add("is-empty");
  });
  return img;
}

function renderWork() {
  const w = content.work;
  const f = w.featured;
  const [mLabel, secTitle] = content.ui.sections.work;

  const blocks = el(
    "div",
    { class: "case-blocks" },
    f.blocks.map((b) => {
      const nodes = [
        el("div", { class: "case-block-label mono", text: t(b.label) }),
        el("p", { text: t(b.text) })
      ];
      if (b.pipeline) {
        nodes.push(
          el("div", { class: "pipeline mono" }, [
            el("div", { class: "pipeline-step" }, [
              el("span", { text: t(b.pipeline.source) }),
              el("span", { class: "pipeline-arrow", text: "→" }),
              el("span", { text: t(b.pipeline.builder) }),
              el("span", { class: "pipeline-arrow", text: "→" })
            ]),
            el("div", { class: "pipeline-targets" }, t(b.pipeline.targets).map((tgt) => el("span", { class: "pipeline-target", text: tgt })))
          ])
        );
      }
      return el("div", {}, nodes);
    })
  );

  const devices = el(
    "div",
    { class: "device-row" },
    f.media.map((m) => {
      const screen = el("div", { class: "device-screen" });
      screen.append(
        makeMediaImage(m.src, t(m.alt), screen),
        el("span", { class: "frame-caption mono", text: t(content.ui.screensSoon) })
      );
      return el("div", { class: `device-frame device-${m.kind}` }, screen);
    })
  );

  const featuredEl = el("article", { class: "project project-featured reveal", "data-rarity": "legendary" }, [
    el("div", { class: "project-meta mono" }, [
      el("span", { text: `${t(f.type)} · ${f.year}` }),
      el("span", { class: "chip chip-beta", text: f.status }),
      el("span", { text: t(f.statusNote) })
    ]),
    el("div", { class: "project-head" }, [
      el("h3", { class: "project-title", text: f.title }),
      el("div", { class: "project-links mono" }, [
        el("a", { href: f.url, target: "_blank", rel: "noopener noreferrer", text: f.urlLabel + " ↗" })
      ])
    ]),
    el("p", { class: "project-oneliner", text: t(f.oneLiner) }),
    blocks,
    el("ul", { class: "detail-list print-only" }, t(f.printBullets).map((b) => el("li", { text: b }))),
    devices
  ]);

  const projectEls = w.projects.map((p) => {
    const metaNodes = [
      el("span", { text: `${t(p.type)} · ${t(p.year)}` }),
      el("span", { class: "chip chip-live", text: p.status })
    ];
    if (p.statusNote) metaNodes.push(el("span", { text: t(p.statusNote) }));

    const linksNode = p.links.length
      ? el("div", { class: "project-links mono" }, p.links.map((lk) => el("a", { href: lk.url, target: "_blank", rel: "noopener noreferrer", text: t(lk.label) + " ↗" })))
      : null;

    const statNode = p.stat
      ? el("div", { class: "stat-callout mono" }, [
          el("span", { class: "stat-num", text: p.stat.value }),
          el("span", { class: "stat-label", text: t(p.stat.label) })
        ])
      : null;

    const bullets = el("ul", { class: "detail-list" }, t(p.bullets).map((b) => el("li", { text: b })));

    let mediaNode = null;
    if (p.media) {
      const screen = el("div", { class: "browser-screen" });
      screen.append(
        makeMediaImage(p.media.src, t(p.media.alt), screen),
        el("span", { class: "frame-caption mono", text: t(content.ui.screensSoon) })
      );
      mediaNode = el("div", { class: "browser-frame" }, [
        el("div", { class: "browser-chrome mono" }, [
          el("span", { class: "browser-dot", "aria-hidden": "true" }),
          el("span", { class: "browser-dot", "aria-hidden": "true" }),
          el("span", { class: "browser-dot", "aria-hidden": "true" }),
          el("span", { class: "browser-url", text: p.media.urlDisplay })
        ]),
        screen
      ]);
    }

    return el("article", { class: "project reveal", "data-rarity": p.rarity || "rare" }, [
      el("div", { class: "project-meta mono" }, metaNodes),
      el("div", { class: "project-head" }, [el("h3", { class: "project-title", text: t(p.title) }), linksNode]),
      el("p", { class: "project-oneliner", text: t(p.oneLiner) }),
      statNode,
      bullets,
      p.stack ? el("div", { class: "stack-line mono", text: t(p.stack) }) : null,
      p.honestNote ? el("p", { class: "honest-note" }, [el("strong", { text: t(p.honestNoteLabel) }), t(p.honestNote)]) : null,
      mediaNode
    ]);
  });

  const lab = w.lab;
  const labEl = el("article", { class: "project reveal", "data-rarity": "uncommon" }, [
    el("div", { class: "project-meta mono" }, [
      el("span", { text: `${t(lab.type)} · ${lab.year}` }),
      el("span", { class: "chip chip-wip", text: lab.status })
    ]),
    el("div", { class: "project-head" }, [el("h3", { class: "project-title", text: t(lab.title) })]),
    el("p", { class: "project-oneliner", text: t(lab.intro) }),
    el(
      "ul",
      { class: "lab-list" },
      lab.items.map(([name, desc]) =>
        el("li", { class: "lab-item" }, [
          el("span", {}, [el("strong", { text: t(name) + ": " }), t(desc)]),
          el("span", { class: "chip chip-wip", text: "WIP" })
        ])
      )
    ),
    el("div", { class: "side-quests" }, [
      el("span", { class: "side-quests-label mono", text: t(w.sideQuests.label) }),
      ...w.sideQuests.items.map((item) => document.createTextNode(t(item)))
    ])
  ]);

  $("work").replaceChildren(
    el("div", { class: "margin-col", text: t(mLabel) }),
    el("div", { class: "content-col" }, [
      el("h2", { class: "section-heading", id: "work-title", text: t(secTitle) }),
      featuredEl,
      ...projectEls,
      labEl
    ])
  );
}

function renderProcess() {
  const pr = content.process;
  const [mLabel, secTitle] = content.ui.sections.process;
  const boxW = 460, boxH = 58, gap = 36, startX = 12, startY = 12;
  const totalH = startY * 2 + pr.nodes.length * boxH + (pr.nodes.length - 1) * gap;

  const svgChildren = [];
  pr.nodes.forEach(([title, sub], i) => {
    const y = startY + i * (boxH + gap);
    const isLast = i === pr.nodes.length - 1;
    const subText = t(sub);
    svgChildren.push(
      svgEl("rect", { x: startX, y, width: boxW, height: boxH, rx: 3, class: isLast ? "wf-box wf-box-accent" : "wf-box" }),
      svgEl("text", { x: startX + 18, y: subText ? y + 25 : y + 34, class: "wf-title", text: t(title) })
    );
    if (subText) svgChildren.push(svgEl("text", { x: startX + 18, y: y + 44, class: "wf-sub", text: subText }));
    if (!isLast) {
      const cx = startX + 42, y1 = y + boxH, y2 = y1 + gap - 4;
      svgChildren.push(svgEl("path", { d: `M ${cx} ${y1} L ${cx} ${y2} M ${cx - 5} ${y2 - 6} L ${cx} ${y2} L ${cx + 5} ${y2 - 6}`, class: "wf-line" }));
    }
  });

  const diagram = svgEl("svg", { class: "workflow-diagram", viewBox: `0 0 ${boxW + startX * 2} ${totalH}`, role: "img", "aria-label": t(pr.diagramAria) }, svgChildren);

  const principles = el(
    "ol",
    { class: "principles" },
    pr.principles.map(([num, text]) =>
      el("li", { class: "principle-item reveal" }, [
        el("span", { class: "principle-num mono", text: num }),
        el("span", { class: "principle-text", text: t(text) })
      ])
    )
  );

  $("process").replaceChildren(
    el("div", { class: "margin-col", text: t(mLabel) }),
    el("div", { class: "content-col" }, [
      el("h2", { class: "section-heading", id: "process-title", text: t(secTitle) }),
      diagram,
      principles
    ])
  );
}

function makeChangelogBullet([tag, text]) {
  return el("li", { class: "cl-bullet" }, [
    el("span", { class: `cl-tag mono cl-tag-${tag}`, text: t(content.ui.tags[tag]) }),
    el("span", { text: t(text) })
  ]);
}

function renderChangelog() {
  const cl = content.changelog;
  const [mLabel, secTitle] = content.ui.sections.changelog;
  const sec = $("changelog");
  sec.classList.add("changelog-section");

  const entries = cl.entries.map((entry, idx) => {
    const startOpen = idx < cl.defaultOpenCount || entry.items.length <= 1;
    const first = entry.items[0];
    const rest = entry.items.slice(1);
    const row = el("article", { class: `cl-entry reveal${startOpen ? " is-open" : ""}` });

    const bodyNodes = [
      el("div", { class: "cl-head" }, [
        el("span", { class: "cl-ver mono", text: entry.version }),
        el("h3", { class: "cl-title", text: t(entry.title) })
      ]),
      el("ul", { class: "cl-bullets" }, [makeChangelogBullet(first)])
    ];

    if (rest.length) {
      const extraId = `cl-extra-${idx}`;
      bodyNodes.push(
        el("div", { class: "cl-extra-wrap", id: extraId }, [
          el("div", { class: "cl-extra-inner" }, [el("ul", { class: "cl-bullets" }, rest.map(makeChangelogBullet))])
        ])
      );
      if (idx >= cl.defaultOpenCount) {
        const btn = el("button", {
          type: "button",
          class: "cl-toggle",
          "aria-expanded": "false",
          "aria-controls": extraId,
          text: t(content.ui.showMore),
          onclick: () => {
            const isOpen = row.classList.toggle("is-open");
            btn.setAttribute("aria-expanded", String(isOpen));
            btn.textContent = t(isOpen ? content.ui.showLess : content.ui.showMore);
          }
        });
        bodyNodes.push(btn);
      }
    }

    row.append(el("div", { class: "cl-date mono", text: t(entry.date) }), el("div", { class: "content-col" }, bodyNodes));
    return row;
  });

  sec.replaceChildren(
    el("div", { class: "changelog-section-head" }, [
      el("div", { class: "margin-col", text: t(mLabel) }),
      el("h2", { class: "section-heading", id: "changelog-title", text: t(secTitle) })
    ]),
    el("div", { class: "changelog-list" }, entries)
  );
}

function renderKnownIssues() {
  const ki = content.knownIssues;
  const [mLabel, secTitle] = content.ui.sections.issues;

  const rows = ki.items.map((item) => {
    const pct = Math.max(0, Math.min(100, Number(item.progress) || 0));
    const hasProgress = item.status !== "WONTFIX";
    const statusChipClass = { IN_PROGRESS: "chip chip-live", WONTFIX: "chip chip-epic" }[item.status] || "chip chip-wip";
    return el("li", { class: "issue-row reveal" }, [
      el("span", { class: "issue-id mono", text: item.id }),
      el("div", {}, [
        el("div", { class: "issue-title", text: t(item.title) }),
        el("div", { class: "issue-fix", text: t(item.fix) })
      ]),
      el("div", { class: "issue-status-col" }, [
        el("span", { class: statusChipClass, text: t(content.ui.issueStatus[item.status]) }),
        hasProgress ? el("div", { class: "issue-progress-wrap mono", "aria-label": `${pct}%` }, [
          el("div", { class: "issue-track", "aria-hidden": "true" }, [el("div", { class: "issue-fill", style: `width:${pct}%` })]),
          el("span", { class: "issue-pct", text: `${pct}%` })
        ]) : null
      ])
    ]);
  });

  $("known-issues").replaceChildren(
    el("div", { class: "margin-col", text: t(mLabel) }),
    el("div", { class: "content-col" }, [
      el("h2", { class: "section-heading", id: "issues-title", text: t(secTitle) }),
      el("p", { class: "issues-intro", text: t(ki.intro) }),
      el("ul", { class: "issue-list" }, rows),
      el("p", { class: "triage-note mono", text: t(ki.triageNote) })
    ])
  );
}

function renderSkills() {
  const [mLabel, secTitle] = content.ui.sections.skills;
  const grid = el(
    "div",
    { class: "skills-grid reveal" },
    content.skills.map((group) =>
      el("div", {}, [
        el("h3", { class: "skill-col-title", text: t(group.heading) }),
        el("ul", { class: "skill-list" }, t(group.items).map((s) => el("li", { text: s })))
      ])
    )
  );

  $("skills").replaceChildren(
    el("div", { class: "margin-col", text: t(mLabel) }),
    el("div", { class: "content-col" }, [
      el("h2", { class: "section-heading", id: "skills-title", text: t(secTitle) }),
      grid,
      el("p", { class: "skills-map-link no-print" }, [
        el("a", { href: "/skills/", text: t(content.ui.skillsMap) + " →" })
      ])
    ])
  );
}

function renderBeyond() {
  const [mLabel, secTitle] = content.ui.sections.beyond;
  const list = el(
    "ul",
    { class: "beyond-list reveal" },
    content.beyond.map(([label, text]) => el("li", {}, [el("strong", { text: t(label) }), " ", t(text)]))
  );

  $("beyond").replaceChildren(
    el("div", { class: "margin-col", text: t(mLabel) }),
    el("div", { class: "content-col" }, [
      el("h2", { class: "section-heading", id: "beyond-title", text: t(secTitle) }),
      list
    ])
  );
}

function renderContactAndFooter() {
  const m = content.meta;
  const c = content.contact;
  const ui = content.ui;
  const [mLabel] = ui.sections.contact;

  $("contact").replaceChildren(
    el("div", { class: "margin-col", text: t(mLabel) }),
    el("div", { class: "content-col reveal" }, [
      el("h2", { class: "contact-heading", id: "contact-title", text: t(c.heading) }),
      el("p", { class: "contact-note", text: t(c.note) }),
      el("div", { class: "contact-actions" }, [
        el("button", { type: "button", class: "btn btn-primary mono", text: m.email, title: t(ui.copyHint), onclick: copyEmail }),
        el("a", { class: "btn btn-secondary", href: `mailto:${m.email}`, text: t(ui.mailApp) + " ↗" })
      ]),
      el("div", { class: "contact-secondary mono" }, [
        el("a", { href: m.githubUrl, target: "_blank", rel: "noopener noreferrer", text: `GitHub (${m.githubHandle})` }),
        el("span", { text: "·", "aria-hidden": "true" }),
        el("a", { href: m.xUrl, target: "_blank", rel: "noopener noreferrer", text: `X (${m.xHandle})` })
      ])
    ])
  );

  const footer = $("site-footer");
  const sep = () => el("span", { text: "·", "aria-hidden": "true" });
  const shortcutNodes = ui.shortcuts.flatMap(([key, label], i) => [
    i > 0 ? sep() : null,
    el("span", {}, [el("kbd", { class: "kbd", text: key }), t(label)])
  ]);

  footer.replaceChildren(
    el("span", { class: "mono", text: m.version }),
    sep(),
    el("span", { class: "mono", text: t(ui.location) }),
    sep(),
    el("span", { class: "mono", text: `© ${m.year} ${m.legalName}` }),
    sep(),
    el("span", { class: "mono", text: t(ui.builtNote) }),
    sep(),
    el("span", { class: "mono" }, shortcutNodes)
  );
}

let observer = null;

function setupObservers() {
  if (observer) observer.disconnect();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");
  const diagram = document.querySelector(".workflow-diagram");

  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach((n) => n.classList.add("is-in"));
    if (diagram) diagram.classList.add("is-drawn");
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (entry.target.classList.contains("workflow-diagram")) entry.target.classList.add("is-drawn");
        else entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  reveals.forEach((n) => observer.observe(n));
  if (diagram) observer.observe(diagram);
}

function updateXpBar() {
  const fill = $("xp-fill");
  const tag = $("xp-tag");
  if (!fill || !tag) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
  const pct = Math.round(ratio * 100);
  fill.style.width = `${pct}%`;
  tag.textContent = `${t(content.ui.xp)} ${pct}%`;
  tag.classList.toggle("is-visible", window.scrollY > 12);

  const vw = window.innerWidth;
  const tagW = tag.offsetWidth || 56;
  const x = Math.max(8, Math.min(vw - tagW - 8, ratio * vw - tagW / 2));
  tag.style.transform = `translateX(${Math.round(x)}px)`;
}

function renderAll() {
  renderChrome();
  renderPrintHeader();
  renderHero();
  renderWork(); hideEmptyMedia();
  renderProcess();
  renderChangelog();
  renderKnownIssues();
  renderSkills();
  renderBeyond();
  renderContactAndFooter();
  setupObservers();
  updateXpBar();
}

function wireEvents() {
  $("theme-toggle")?.addEventListener("click", toggleTheme);
  $("lang-toggle")?.addEventListener("click", toggleLang);

  const menuBtn = $("menu-toggle");
  const mobileMenu = $("mobile-menu");
  if (menuBtn && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      updateHeaderAria();
    };
    menuBtn.addEventListener("click", () => {
      const open = mobileMenu.hidden;
      mobileMenu.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      updateHeaderAria();
    });
    mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  }

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateXpBar();
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable)) return;

    const k = (e.key || "").toLowerCase();
    if (k === "t") { e.preventDefault(); toggleTheme(); }
    else if (k === "e") { e.preventDefault(); copyEmail(); }
    else if (k === "l") { e.preventDefault(); toggleLang(); }
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!storeGet(STORAGE.theme)) applyTheme(e.matches ? "dark" : "light", false);
  });
}

renderAll();
wireEvents();

// Show a screenshot frame only once at least one of its images exists (no empty frames).
function hideEmptyMedia() {
  document.querySelectorAll(".device-row, .browser-frame").forEach((group) => {
    group.hidden = true;
    group.querySelectorAll("img").forEach((img) => {
      const probe = new Image();
      probe.onload = () => { group.hidden = false; };
      probe.src = img.getAttribute("src");
    });
  });
}
