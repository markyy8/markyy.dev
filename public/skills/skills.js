// markyy.dev/skills: Marc's skill tree as a radial map you can pan, zoom and click.
// All content lives in ./tree.js. This file only lays it out and draws it.

import { ME, TREE } from "./tree.js";

const T = {
  en: {
    title: "Skill tree", lang: "EN / es", langAria: "Switch language to Spanish",
    map: "Marc's skill map", zin: "Zoom in", zout: "Zoom out", zfit: "Fit to screen", close: "Close",
    hint: "drag · zoom · click any node",
    status: { done: "Done", learning: "In progress", next: "Next step" }, now: "Now",
    legend: [["done", "Done"], ["learning", "In progress"], ["next", "Next step"], ["now", "Working on now"]],
    buildsOn: "Builds on", leadsTo: "Leads to",
    branchCount: (d, l, n) => `${d} done · ${l} in progress · ${n} next`,
    focus: "Pushing on now", meTitle: "Where I'm at",
    meIntro: "Bigger branches are where I've shipped the most. Orange rings mark what I'm pushing on next in each one."
  },
  es: {
    title: "Árbol de habilidades", lang: "en / ES", langAria: "Cambiar idioma a inglés",
    map: "Mapa de habilidades de Marc", zin: "Acercar", zout: "Alejar", zfit: "Ajustar a la pantalla", close: "Cerrar",
    hint: "arrastra · zoom · pulsa cualquier nodo",
    status: { done: "Hecho", learning: "En curso", next: "Siguiente paso" }, now: "Ahora",
    legend: [["done", "Hecho"], ["learning", "En curso"], ["next", "Siguiente paso"], ["now", "En lo que estoy ahora"]],
    buildsOn: "Parte de", leadsTo: "Lleva a",
    branchCount: (d, l, n) => `${d} hechas · ${l} en curso · ${n} siguientes`,
    focus: "En lo que estoy ahora", meTitle: "Dónde estoy",
    meIntro: "Las ramas más grandes son donde más he publicado. Los anillos naranjas marcan en qué me centro ahora en cada una."
  }
};

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let L = "en";
try { const l = localStorage.getItem("mc_lang"); if (l === "es" || l === "en") L = l; } catch (_) {}
const tr = (k) => T[L][k];
const loc = (pair) => (Array.isArray(pair) ? pair[L === "es" ? 1 : 0] : pair);

/* ---------- layout: radial tidy tree ---------- */
// Each branch gets a slice of the circle proportional to how many end-points (leaves) it has,
// so bigger branches really are bigger. Depth sets the distance from the centre.
const R_HUB = 175, STEP = 135, GAP = 1; // GAP = empty space between branches, in leaves
const NODES = {};
let uid = 0;
function prep(n, parent, branch, depth) {
  n.id = "n" + uid++; n.parent = parent; n.branch = branch || n; n.depth = depth;
  n.c = n.c || [];
  n.c.forEach((ch) => prep(ch, n, branch || n, depth + 1));
  n.leaves = n.c.length ? n.c.reduce((s, ch) => s + ch.leaves, 0) : 1;
  NODES[n.id] = n;
}
TREE.forEach((b) => prep(b, null, null, 1));
const totalLeaves = TREE.reduce((s, b) => s + b.leaves + GAP, 0);
const rad = (d) => d * Math.PI / 180;
function place(n, a0, a1) {
  n.deg = (a0 + a1) / 2;
  n.r = n.depth === 1 ? R_HUB : R_HUB + (n.depth - 1) * STEP;
  n.x = n.r * Math.cos(rad(n.deg)); n.y = n.r * Math.sin(rad(n.deg));
  let cur = a0;
  for (const ch of n.c) { const span = (a1 - a0) * ch.leaves / n.leaves; place(ch, cur, cur + span); cur += span; }
}
{
  let cur = -90 - (TREE[0].leaves + GAP) / totalLeaves * 180; // centre the first branch at the top
  for (const b of TREE) { const span = (b.leaves + GAP) / totalLeaves * 360, pad = GAP / totalLeaves * 180; place(b, cur + pad, cur + span - pad); cur += span; }
}
const CORE = { id: "core", x: 0, y: 0, r: 0, deg: 0, depth: 0 };
NODES.core = CORE;
const all = (b, out = []) => { for (const ch of b.c) { out.push(ch); all(ch, out); } return out; };
const tally = (b) => { const ns = all(b); return { done: ns.filter((n) => n.s === "done").length, learning: ns.filter((n) => n.s === "learning").length, next: ns.filter((n) => n.s === "next").length, now: ns.find((n) => n.now) }; };

/* ---------- drawing helpers ---------- */
function curve(a, b) {
  const mr = (Math.hypot(a.x, a.y) + Math.hypot(b.x, b.y)) / 2, md = a === CORE ? b.deg : (a.deg + b.deg) / 2;
  const cx = mr * Math.cos(rad(md)), cy = mr * Math.sin(rad(md));
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}
function wrap(text, max) {
  const out = [];
  for (const w of text.split(" ")) { const l = out[out.length - 1]; if (l && (l + " " + w).length <= max) out[out.length - 1] = l + " " + w; else out.push(w); }
  return out;
}
const LH = 17;
function label(n, lines, r) {
  // leaves: text continues outward along the branch. Nodes with children: text beside the node, on the side facing
  // away from its siblings, so it never sits on the edges leaving the node.
  let side = 0;
  if (n.c.length) {
    // try both sides and keep the one whose label spot is furthest from every other node
    const room = (s) => {
      const a = rad(n.deg + s), px = n.x + Math.cos(a) * (r + 55), py = n.y + Math.sin(a) * (r + 22);
      return Math.min(...Object.values(NODES).filter((m) => m !== n).map((m) => Math.hypot(m.x - px, m.y - py)));
    };
    side = room(90) >= room(-90) ? 90 : -90;
  }
  const a = rad(n.deg + side), ux = Math.cos(a), uy = Math.sin(a), gap = r + 9;
  const x = n.x + ux * gap, y = n.y + uy * gap;
  const anchor = ux > 0.35 ? "start" : ux < -0.35 ? "end" : "middle";
  const top = uy > 0.35 ? y + 13 : uy < -0.35 ? y - (lines.length - 1) * LH - 4 : y + 5 - (lines.length - 1) * LH / 2;
  return `<text text-anchor="${anchor}">${lines.map((l, i) => `<tspan x="${x.toFixed(1)}" y="${(top + i * LH).toFixed(1)}">${esc(l)}</tspan>`).join("")}</text>`;
}
// extent of the drawing (nodes + a margin for labels), used to fit it on screen
const EXT = (() => {
  const ns = Object.values(NODES);
  const xs = ns.map((n) => n.x), ys = ns.map((n) => n.y), m = 95;
  const x0 = Math.min(...xs) - m, x1 = Math.max(...xs) + m, y0 = Math.min(...ys) - m * 0.6, y1 = Math.max(...ys) + m * 0.6;
  return { w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
})();

/* ---------- render ---------- */
let sel = "";
function render() {
  document.documentElement.lang = L;
  document.title = tr("title") + " · Marc Carrillos";
  $("title").textContent = tr("title");
  $("lang").textContent = tr("lang");
  $("lang").setAttribute("aria-label", tr("langAria"));
  $("map").setAttribute("aria-label", tr("map"));
  for (const [id, k] of [["zin", "zin"], ["zout", "zout"], ["zfit", "zfit"]]) $(id).setAttribute("aria-label", tr(k));
  $("legend").innerHTML = tr("legend").map(([k, lab]) => `<span class="lg lg-${k}"><i></i>${esc(lab)}</span>`).join("") + `<span class="lg-hint">${esc(tr("hint"))}</span>`;

  const top = TREE.map((b) => ({ b, d: tally(b).done })).sort((p, q) => q.d - p.d)[0].b;
  let edges = "", nodes = "", labels = "";
  for (const b of TREE) {
    const t = tally(b);
    edges += `<path class="e lit${b === top ? " hot" : ""}" d="${curve(CORE, b)}" style="stroke-width:${(1.5 + t.done * 0.45).toFixed(2)}"/><path class="hit" data-id="${b.id}" d="${curve(CORE, b)}"/>`;
    for (const n of all(b)) {
      const cls = n.s === "done" ? "lit" : n.s === "learning" ? "half" : "todo";
      edges += `<path class="e ${cls}" d="${curve(n.parent, n)}"/><path class="hit" data-id="${n.id}" d="${curve(n.parent, n)}"/>`;
      const st = loc(tr("status")[n.s]) + (n.now ? " · " + tr("now") : "");
      nodes += `<g class="nd ${n.s}${n.now ? " now" : ""}${sel === n.id ? " sel" : ""}" data-id="${n.id}" transform="translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})" tabindex="0" role="button" aria-label="${esc(loc(n.t))}: ${esc(st)}">
        ${n.now ? '<circle class="ring" r="22"/>' : ""}<circle class="c" r="14"/>${n.s === "learning" ? '<path class="half" d="M0 -13A13 13 0 0 0 0 13Z"/>' : ""}</g>`;
      labels += `<g class="lb ${n.s}${n.now ? " now" : ""}">${label(n, wrap(loc(n.t), 13), n.now ? 22 : 14)}</g>`;
    }
    // branch hub: a pill with the branch name in it
    const lines = wrap(loc(b.t), 13), w = Math.max(...lines.map((l) => l.length)) * 8.6 + 26, h = lines.length * 17 + 14;
    nodes += `<g class="hub${b === top ? " top" : ""}${sel === b.id ? " sel" : ""}" data-id="${b.id}" transform="translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})" tabindex="0" role="button" aria-label="${esc(loc(b.t))}">
      <rect x="${(-w / 2).toFixed(1)}" y="${(-h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="${h / 2 > 18 ? 12 : h / 2}"/>
      <text text-anchor="middle">${lines.map((l, i) => `<tspan x="0" y="${(-(lines.length - 1) * 8.5 + i * 17 + 5).toFixed(1)}">${esc(l)}</tspan>`).join("")}</text></g>`;
  }
  nodes += `<g class="core${sel === "core" ? " sel" : ""}" data-id="core" tabindex="0" role="button" aria-label="${esc(tr("meTitle"))}"><circle r="50"/><text text-anchor="middle" y="9">${esc(loc(ME.name))}</text></g>`;
  $("world").innerHTML = edges + labels + nodes;
  card();
}

/* ---------- detail card ---------- */
const chip = (n) => `<span class="st st-${n.now ? "now" : n.s}">${esc(n.now ? tr("now") : tr("status")[n.s])}</span>`;
const link = (n) => `<button type="button" class="link" data-go="${n.id}">${esc(loc(n.t))}</button>`;
function card() {
  const c = $("card");
  if (!sel) { c.hidden = true; return; }
  const n = NODES[sel];
  let h = `<button type="button" class="x" data-act="close" aria-label="${esc(tr("close"))}">×</button>`;
  if (n === CORE) {
    h += `<div class="k">${esc(loc(ME.name))}</div><h2>${esc(tr("meTitle"))}</h2><p>${esc(tr("meIntro"))}</p><ul>` +
      TREE.map((b) => ({ b, t: tally(b) })).sort((p, q) => q.t.done - p.t.done).map(({ b, t }) =>
        `<li><span>${link(b)}<small>${t.now ? esc(tr("now")) + ": " + esc(loc(t.now.t)) : ""}</small></span><b>${t.done}</b></li>`).join("") + `</ul>`;
  } else if (n.depth === 1) {
    const t = tally(n), ns = all(n);
    h += `<div class="k">${esc(tr("branchCount")(t.done, t.learning, t.next))}</div><h2>${esc(loc(n.t))}</h2>` +
      (t.now ? `<p class="focus">${esc(tr("focus"))}: ${link(t.now)}</p>` : "") +
      `<ul>${ns.map((m) => `<li><span>${link(m)}</span>${chip(m)}</li>`).join("")}</ul>`;
  } else {
    h += `<div class="k">${esc(loc(n.branch.t))}</div><h2>${esc(loc(n.t))}</h2><p>${chip(n)}</p>${n.d ? `<p>${esc(loc(n.d))}</p>` : ""}` +
      (n.parent && n.parent.depth > 1 ? `<p class="rel">${esc(tr("buildsOn"))}: ${link(n.parent)}</p>` : "") +
      (n.c.length ? `<p class="rel">${esc(tr("leadsTo"))}: ${n.c.map(link).join(", ")}</p>` : "");
  }
  c.innerHTML = h;
  c.hidden = false;
}

/* ---------- view: pan & zoom ---------- */
const svg = $("map"), world = $("world");
const view = { x: 0, y: 0, k: 1 };
const K_MIN = 0.25, K_MAX = 3;
const apply = () => world.setAttribute("transform", `translate(${view.x.toFixed(1)} ${view.y.toFixed(1)}) scale(${view.k.toFixed(4)})`);
function fit(animate) {
  const w = svg.clientWidth, h = svg.clientHeight, pad = w < 640 ? 30 : 60;
  const k = Math.min((w - pad * 2) / (EXT.w + 40), (h - 120) / (EXT.h + 40), 1.4);
  // on phones the whole map is too small to read, so start closer in, around the centre
  const kk = w < 640 ? Math.max(0.55, k) : Math.max(K_MIN, k);
  const cx = w < 640 ? 0 : EXT.cx, cy = w < 640 ? 0 : EXT.cy;
  to({ x: w / 2 - cx * kk, y: h / 2 + 10 - cy * kk, k: kk }, animate);
}
let anim = 0;
function to(target, animate) {
  cancelAnimationFrame(anim);
  if (!animate || reduced) { Object.assign(view, target); apply(); return; }
  const from = { ...view }, t0 = performance.now(), dur = 380;
  const step = (now) => {
    const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 3);
    view.x = from.x + (target.x - from.x) * e; view.y = from.y + (target.y - from.y) * e; view.k = from.k + (target.k - from.k) * e;
    apply(); if (t < 1) anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
}
function zoomAt(px, py, factor, animate) {
  const k = Math.max(K_MIN, Math.min(K_MAX, view.k * factor)), f = k / view.k;
  to({ x: px - (px - view.x) * f, y: py - (py - view.y) * f, k }, animate);
}
function focus(id) {
  // bring a node into view (and zoom in a bit when far out), leaving room for the card
  const n = NODES[id], w = svg.clientWidth, h = svg.clientHeight, k = Math.max(view.k, Math.min(1.1, K_MAX));
  const cx = w < 640 ? w / 2 : w / 2 + 120, cy = w < 640 ? h * 0.36 : h / 2;
  to({ x: cx - n.x * k, y: cy - n.y * k, k }, true);
}

svg.addEventListener("wheel", (e) => {
  e.preventDefault();
  const r = svg.getBoundingClientRect();
  zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)));
}, { passive: false });

const ptrs = new Map();
let drag = null, moved = false, pinch = null;
svg.addEventListener("pointerdown", (e) => {
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  cancelAnimationFrame(anim);
  if (ptrs.size === 1) { drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y }; moved = false; }
  if (ptrs.size === 2) {
    const [a, b] = [...ptrs.values()];
    pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), k: view.k, vx: view.x, vy: view.y, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
    moved = true;
  }
});
svg.addEventListener("pointermove", (e) => {
  if (!ptrs.has(e.pointerId)) return;
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && ptrs.size >= 2) {
    const [a, b] = [...ptrs.values()], r = svg.getBoundingClientRect();
    const k = Math.max(K_MIN, Math.min(K_MAX, pinch.k * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d)), f = k / pinch.k;
    const mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top, ox = pinch.mx - r.left, oy = pinch.my - r.top;
    view.k = k; view.x = mx - (ox - pinch.vx) * f; view.y = my - (oy - pinch.vy) * f; apply();
  } else if (drag) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!moved && Math.hypot(dx, dy) > 5) { moved = true; svg.classList.add("dragging"); try { svg.setPointerCapture(e.pointerId); } catch (_) {} }
    if (moved) { view.x = drag.vx + dx; view.y = drag.vy + dy; apply(); }
  }
});
const up = (e) => {
  ptrs.delete(e.pointerId);
  if (ptrs.size < 2) pinch = null;
  if (ptrs.size === 1) { const [p] = [...ptrs.values()]; drag = { x: p.x, y: p.y, vx: view.x, vy: view.y }; }
  if (!ptrs.size) { drag = null; svg.classList.remove("dragging"); }
};
svg.addEventListener("pointerup", up);
svg.addEventListener("pointercancel", up);

/* ---------- interaction ---------- */
function select(id) { sel = id; render(); focus(id); }
svg.addEventListener("click", (e) => {
  if (moved) { moved = false; return; }
  const g = e.target.closest("[data-id]");
  if (!g) { if (sel) { sel = ""; render(); } return; }
  select(g.dataset.id);
});
svg.addEventListener("keydown", (e) => {
  const g = e.target.closest && e.target.closest("[data-id]");
  if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); select(g.dataset.id); }
});
$("card").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.act === "close") { sel = ""; render(); return; }
  if (b.dataset.go) select(b.dataset.go);
});
document.addEventListener("keydown", (e) => {
  const w = svg.clientWidth, h = svg.clientHeight;
  if (e.key === "Escape" && sel) { sel = ""; render(); }
  else if (e.key === "+" || e.key === "=") zoomAt(w / 2, h / 2, 1.25, true);
  else if (e.key === "-" || e.key === "_") zoomAt(w / 2, h / 2, 0.8, true);
  else if (e.key === "0") fit(true);
});
$("zin").addEventListener("click", () => zoomAt(svg.clientWidth / 2, svg.clientHeight / 2, 1.3, true));
$("zout").addEventListener("click", () => zoomAt(svg.clientWidth / 2, svg.clientHeight / 2, 1 / 1.3, true));
$("zfit").addEventListener("click", () => fit(true));
$("lang").addEventListener("click", () => {
  L = L === "en" ? "es" : "en";
  try { localStorage.setItem("mc_lang", L); } catch (_) {}
  render();
});
let lastW = 0;
new ResizeObserver(() => { if (Math.abs(svg.clientWidth - lastW) > 40) { lastW = svg.clientWidth; fit(false); } }).observe(svg);

render();
fit(false);
