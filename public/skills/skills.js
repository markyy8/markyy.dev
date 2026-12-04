// Radial skill map for markyy.dev/skills.
// Centre node = the visitor; 8 paths radiate around it; each path has 3 tiers × 2 skills, deeper = further out.
// Progress lives in localStorage (mk_skills); language is shared with the main site (mc_lang).

const P=[
 ['eng','Engineering','Ingeniería',[
  [0,'Code by hand','Ten small programs with no AI help.','Programar a mano','Diez programas pequeños sin ayuda de IA.'],
  [0,'Git fluency','Branch, merge, rebase and fix conflicts in the terminal.','Dominar Git','Ramas, merge, rebase y conflictos desde la terminal.'],
  [1,'Know your stack','Explain your own project’s architecture without notes.','Conocer tu stack','Explicar la arquitectura de tu proyecto sin apuntes.'],
  [1,'50 easy problems','Easy algorithm problems, about one a day.','50 problemas fáciles','Problemas de algoritmos fáciles, uno al día.'],
  [2,'System design','Caching, databases, queues: redesign your app for a million users.','Diseño de sistemas','Caché, bases de datos, colas: rediseña tu app para un millón de usuarios.'],
  [2,'Mock interview','A full technical interview, out loud, with a person.','Entrevista simulada','Una entrevista técnica completa, en voz alta, con una persona.']]],
 ['ai','AI & agents','IA y agentes',[
  [0,'Raw API calls','Call an LLM API from your own script and handle the reply.','Llamadas a la API','Llama a una API de LLM desde tu script y gestiona la respuesta.'],
  [0,'Agent workflows','Coordinate coding agents through their CLIs.','Flujos con agentes','Coordina agentes de código desde sus CLI.'],
  [1,'Agent from scratch','A tool-using agent loop with no framework.','Agente desde cero','Un bucle de agente con herramientas, sin framework.'],
  [1,'Evals','Test prompts against fixed cases and measure every change.','Evals','Prueba prompts con casos fijos y mide cada cambio.'],
  [2,'Ship an AI product','Real users relying on a feature an LLM powers.','Lanzar un producto con IA','Usuarios reales que dependen de una función con LLM.'],
  [2,'ML foundations','A structured course: models, training, evaluation.','Fundamentos de ML','Un curso estructurado: modelos, entrenamiento, evaluación.']]],
 ['data','Data','Datos',[
  [0,'Spreadsheets','Pivot tables, lookups and charts.','Hojas de cálculo','Tablas dinámicas, búsquedas y gráficos.'],
  [0,'SQL basics','SELECT, WHERE and ORDER BY on a real database.','SQL básico','SELECT, WHERE y ORDER BY sobre una base de datos real.'],
  [1,'Joins and grouping','JOINs, GROUP BY and window functions.','JOINs y agrupaciones','JOINs, GROUP BY y funciones de ventana.'],
  [1,'Dashboard','A metrics dashboard in Power BI or Looker Studio.','Dashboard','Un panel de métricas en Power BI o Looker Studio.'],
  [2,'Measure retention','Week-1 and week-4 retention for something you run.','Medir retención','Retención a la semana 1 y 4 de algo que gestionas.'],
  [2,'Data story','A finding, a chart and a decision someone acted on.','Historia con datos','Un hallazgo, un gráfico y una decisión que alguien tomó.']]],
 ['ba','Business analysis','Análisis de negocio',[
  [0,'Learn the role','Requirements, processes, stakeholders: skim BABOK.','Conocer el rol','Requisitos, procesos, stakeholders: hojea el BABOK.'],
  [0,'Process mapping','Map a real process in BPMN.','Mapear procesos','Mapea un proceso real en BPMN.'],
  [1,'User interviews','Interview ten users and write up what you learn.','Entrevistas a usuarios','Entrevista a diez usuarios y resume lo aprendido.'],
  [1,'Requirements doc','User stories with acceptance criteria.','Documento de requisitos','Historias de usuario con criterios de aceptación.'],
  [2,'Case study','One page: problem, research, requirements, data, outcome.','Caso práctico','Una página: problema, investigación, requisitos, datos, resultado.'],
  [2,'Certification','An entry-level certificate such as IIBA’s ECBA.','Certificación','Un certificado inicial como el ECBA de IIBA.']]],
 ['prod','Product','Producto',[
  [0,'Ship a v1','Something live that strangers can use.','Lanzar una v1','Algo en producción que pueda usar un desconocido.'],
  [0,'User research','Talk to five potential users before building.','Investigar usuarios','Habla con cinco posibles usuarios antes de construir.'],
  [1,'Public launch','Open it to everyone and tell people.','Lanzamiento público','Ábrelo a todo el mundo y cuéntalo.'],
  [1,'First 100 users','Real people, not friends doing you a favour.','Primeros 100 usuarios','Gente real, no amigos haciéndote un favor.'],
  [2,'First paying user','Someone pays. Any amount counts.','Primer cliente','Alguien paga. Cualquier cantidad cuenta.'],
  [2,'Many platforms','One codebase shipped to several platforms.','Multiplataforma','Un solo código publicado en varias plataformas.']]],
 ['car','Career','Carrera',[
  [0,'Portfolio live','A site that shows what you’ve built.','Portfolio online','Una web que enseñe lo que has construido.'],
  [0,'One-page resume','In English, one page.','CV de una página','En inglés, una página.'],
  [1,'10 applications','Internships or junior roles that fit.','10 candidaturas','Prácticas o puestos junior que encajen.'],
  [1,'Open source','A merged PR or a GSoC-style proposal.','Open source','Un PR aceptado o una propuesta tipo GSoC.'],
  [2,'First interview','A real one, whatever the result.','Primera entrevista','Una de verdad, salga como salga.'],
  [2,'Land a role','An internship, fellowship or paid role.','Conseguir un puesto','Unas prácticas, una beca o un puesto pagado.']]],
 ['net','Community','Comunidad',[
  [0,'Build in public','Post what you’re building, 3× a week for a month.','Construir en público','Publica lo que construyes, 3 veces por semana durante un mes.'],
  [0,'Mentor chats','Calls with people a few years ahead of you.','Charlas con mentores','Llamadas con gente unos años por delante.'],
  [1,'Demo video','30 seconds showing something you made.','Vídeo demo','30 segundos enseñando algo que has hecho.'],
  [1,'Hackathon','Build something with strangers in a weekend.','Hackathon','Construye algo con desconocidos en un fin de semana.'],
  [2,'Give a talk','Present a project at a meetup or online.','Dar una charla','Presenta un proyecto en un meetup u online.'],
  [2,'100 real followers','People in your niche, not bots.','100 seguidores reales','Gente de tu nicho, no bots.']]],
 ['lang','Languages','Idiomas',[
  [0,'English B2','Certified.','Inglés B2','Certificado.'],
  [0,'Interview stories','Six STAR stories, rehearsed out loud.','Historias para entrevistas','Seis historias STAR, ensayadas en voz alta.'],
  [1,'Work in English','Docs, PRs and meetings without switching back.','Trabajar en inglés','Docs, PRs y reuniones sin volver al español.'],
  [1,'Present in English','Demo a project to an audience.','Presentar en inglés','Enseña un proyecto ante público.'],
  [2,'C1 certificate','Cambridge C1 Advanced or equivalent.','Certificado C1','Cambridge C1 Advanced o equivalente.'],
  [2,'Third language','Hold a basic conversation in another language.','Tercer idioma','Mantén una conversación básica en otro idioma.']]]
].map(([id,en,es,sk])=>({id,n:{en,es},sk:sk.map((s,i)=>({id:id+i,tier:s[0],t:{en:s[1],es:s[3]},d:{en:s[2],es:s[4]}}))}));

const T = {
  en: {
    title: "Skill tree", you: "You", lang: "EN / es", langAria: "Switch language to Spanish",
    hint: "drag to move · scroll or pinch to zoom · click any node",
    map: "Skill map", zin: "Zoom in", zout: "Zoom out", zfit: "Fit to screen", close: "Close",
    states: ["Not yet", "Learning", "Done"],
    follow: "Follow this path", following: "Following ✓",
    next: "Next step", allDone: "Every skill here is done.",
    strongest: "strongest", improve: "improve",
    tiers: ["Basics", "Working", "Deep"],
    youTitle: "Your shape", youEmpty: "Click a path's node to follow it, then mark the skills you have. Your strongest and weakest paths show up here.",
    youSummary: (top, low) => `Strongest: ${top}.` + (low ? ` Improve: ${low}.` : ""),
    open: "Open"
  },
  es: {
    title: "Árbol de habilidades", you: "Tú", lang: "en / ES", langAria: "Cambiar idioma a inglés",
    hint: "arrastra para moverte · rueda o pellizca para hacer zoom · pulsa cualquier nodo",
    map: "Mapa de habilidades", zin: "Acercar", zout: "Alejar", zfit: "Ajustar a la pantalla", close: "Cerrar",
    states: ["Todavía no", "Aprendiendo", "Hecho"],
    follow: "Seguir este camino", following: "Siguiendo ✓",
    next: "Siguiente paso", allDone: "Todo lo de este camino está hecho.",
    strongest: "más fuerte", improve: "a mejorar",
    tiers: ["Bases", "Práctica", "A fondo"],
    youTitle: "Tu forma", youEmpty: "Pulsa el nodo de un camino para seguirlo y marca lo que ya sabes. Aquí verás tu camino más fuerte y el más flojo.",
    youSummary: (top, low) => `Más fuerte: ${top}.` + (low ? ` A mejorar: ${low}.` : ""),
    open: "Abrir"
  }
};

const KEY = "mk_skills";
const W = [1, 2, 3];                // deeper skills weigh more
const R_HUB = 135, R_TIER = [290, 410, 530], SPREAD = [11.25, 11.25, 11.25]; // twin gap = gap to next branch = 22.5° // radii (px) and twin spread (deg)
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

let L = "en";
let st = { on: [], s: {} };
try {
  const l = localStorage.getItem("mc_lang");
  if (l === "es" || l === "en") L = l;
  const d = JSON.parse(localStorage.getItem(KEY) || "null");
  if (d) {
    st.on = (Array.isArray(d.on) ? d.on : []).filter((id) => P.some((p) => p.id === id));
    for (const [k, v] of Object.entries(d.s || {})) if ((v === 1 || v === 2) && /^[a-z]{2,4}\d$/.test(k)) st.s[k] = v;
  }
} catch (_) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {} };
const tr = (k) => T[L][k];

const sv = (id) => st.s[id] || 0;
const isOn = (p) => st.on.includes(p.id);
const pct = (p) => { let g = 0, m = 0; for (const s of p.sk) { m += W[s.tier]; g += W[s.tier] * sv(s.id) / 2; } return Math.round(g / m * 100); };
const nextOf = (p) => p.sk.find((s) => sv(s.id) < 2);
function ranks() {
  const on = P.filter(isOn).map((p) => ({ p, v: pct(p) })).sort((a, b) => b.v - a.v);
  return {
    top: on.length && on[0].v > 0 ? on[0].p.id : "",
    low: on.length > 1 && on[0].v > on[on.length - 1].v ? on[on.length - 1].p.id : ""
  };
}

/* ---------- geometry ---------- */
const rad = (deg) => deg * Math.PI / 180;
const polar = (r, deg) => [r * Math.cos(rad(deg)), r * Math.sin(rad(deg))];
const NODES = {}; // id -> {x, y, deg, kind, p, s}
NODES.core = { x: 0, y: 0, deg: 0, kind: "core" };
P.forEach((p, i) => {
  const a = -90 + i * (360 / P.length);
  const [hx, hy] = polar(R_HUB, a);
  NODES[p.id] = { x: hx, y: hy, deg: a, kind: "hub", p };
  p.sk.forEach((s) => {
    const twin = p.sk.filter((o) => o.tier === s.tier).indexOf(s);
    const d = a + (twin ? 1 : -1) * SPREAD[s.tier];
    const [x, y] = polar(R_TIER[s.tier], d);
    NODES[s.id] = { x, y, deg: d, kind: "skill", p, s, twin };
  });
});
const parentOf = (n) => n.kind === "hub" ? "core" : n.s.tier === 0 ? n.p.id : n.p.sk.find((o) => o.tier === n.s.tier - 1 && NODES[o.id].twin === n.twin).id;

function curve(a, b) {
  // bend each edge slightly around the centre so the map reads as organic rather than a starburst
  const mr = (Math.hypot(a.x, a.y) + Math.hypot(b.x, b.y)) / 2, md = a.kind === "core" ? b.deg : (a.deg + b.deg) / 2;
  const [cx, cy] = polar(mr, md);
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}
function wrap(text, max = 14) {
  const out = [];
  for (const w of text.split(" ")) { const l = out[out.length - 1]; if (l && (l + " " + w).length <= max) out[out.length - 1] = l + " " + w; else out.push(w); }
  return out;
}
function label(n, r, lines, cls = "", extra = "", side = 0) {
  // skills: text on the clockwise side of the node (clear of the branch edges); hubs: outside, facing away from the centre.
  const a = rad(n.deg + side), ux = Math.cos(a), uy = Math.sin(a), gap = r + 8, lh = n.kind === "hub" ? 19 : 17;
  const all = lines.length + (extra ? 1 : 0);
  let x, y, anchor, top;
  if (n.kind === "hub") {
    // centred block pushed out far enough that it never sits on the hub, whichever direction the branch points
    const hw = Math.max(...lines.map((l) => l.length), extra.length * 0.8) * 4.7, hh = all * lh / 2;
    const d = gap + Math.abs(ux) * hw + Math.abs(uy) * hh;
    x = n.x + ux * d; y = n.y + uy * d; anchor = "middle"; top = y + 5 - (all - 1) * lh / 2;
  } else {
    x = n.x + ux * gap; y = n.y + uy * gap;
    anchor = ux > 0.35 ? "start" : ux < -0.35 ? "end" : "middle";
    top = uy > 0.35 ? y + 13 : uy < -0.35 ? y - (all - 1) * lh - 4 : y + 5 - (all - 1) * lh / 2;
  }
  return `<text class="${cls}" text-anchor="${anchor}">${lines.map((l, i) => `<tspan x="${x.toFixed(1)}" y="${(top + i * lh).toFixed(1)}">${esc(l)}</tspan>`).join("")}</text>` +
    (extra ? `<text class="p" text-anchor="${anchor}" x="${x.toFixed(1)}" y="${(top + lines.length * lh).toFixed(1)}">${esc(extra)}</text>` : "");
}

/* ---------- render ---------- */
let sel = "";
function render() {
  document.documentElement.lang = L;
  document.title = tr("title") + " · markyy.dev";
  $("title").textContent = tr("title");
  $("lang").textContent = tr("lang");
  $("lang").setAttribute("aria-label", tr("langAria"));
  $("hint").textContent = tr("hint");
  $("map").setAttribute("aria-label", tr("map"));
  $("zin").setAttribute("aria-label", tr("zin"));
  $("zout").setAttribute("aria-label", tr("zout"));
  $("zfit").setAttribute("aria-label", tr("zfit"));

  const { top, low } = ranks();
  let edges = "", nodes = "";
  for (const p of P) {
    const on = isOn(p), v = pct(p), nx = on && nextOf(p), hot = p.id === top;
    const hub = NODES[p.id];
    // centre → hub: thickness grows with progress
    edges += `<path class="e${on ? " on" : ""}${hot ? " hot" : v && on ? " lit" : ""}" d="${curve(NODES.core, hub)}" style="stroke-width:${on ? 1.5 + v / 14 : 1.5}"/>`;
    edges += `<path class="hit" data-id="${p.id}" d="${curve(NODES.core, hub)}"/>`;
    for (const s of p.sk) {
      const n = NODES[s.id], par = NODES[parentOf(n)];
      const lit = on && (par.kind === "hub" ? sv(s.id) > 0 : sv(par.s.id) === 2 && sv(s.id) > 0);
      edges += `<path class="e${on ? " on" : ""}${lit ? (hot ? " lit hot" : " lit") : ""}" d="${curve(par, n)}"/>`;
      edges += `<path class="hit" data-id="${p.id}" d="${curve(par, n)}"/>`;
      const x = sv(s.id);
      nodes += `<g class="nd${on ? " on" : ""}${x === 2 ? " done" : ""}${nx && nx.id === s.id ? " next" : ""}${sel === s.id ? " sel" : ""}" data-id="${s.id}" transform="translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})" tabindex="0" role="button" aria-label="${esc(s.t[L])}: ${esc(tr("states")[x])}">
        <circle class="ring" r="23"/><circle class="c" r="16"/>${x === 1 ? '<path class="half" d="M0 -15A15 15 0 0 0 0 15Z"/>' : ""}
      </g>`;
      nodes += `<g class="nd${on ? " on" : ""}" aria-hidden="true">${label(n, 16, wrap(s.t[L], 11), "", "", 90)}</g>`;
    }
    const tag = p.id === top ? tr("strongest") : p.id === low ? tr("improve") : "";
    nodes += `<g class="nd hub${on ? " on" : ""}${hot ? " top" : ""}${sel === p.id ? " sel" : ""}" data-id="${p.id}" transform="translate(${hub.x.toFixed(1)} ${hub.y.toFixed(1)})" tabindex="0" role="button" aria-label="${esc(p.n[L])}${on ? ` ${v}%` : ""}">
      <circle class="c" r="24"/>${on && v ? `<circle r="${(5 + v / 100 * 15).toFixed(1)}" style="fill:${hot ? "var(--accent)" : "var(--ink)"}"/>` : ""}</g>`;
    nodes += `<g class="nd hub${on ? " on" : ""}${hot ? " top" : ""}" aria-hidden="true">${label(hub, 24, wrap(p.n[L], 12), "n", on ? `${v}%${tag ? " · " + tag : ""}` : "", 0)}</g>`;
  }
  nodes += `<g class="nd core${sel === "core" ? " sel" : ""}" data-id="core" tabindex="0" role="button" aria-label="${esc(tr("youTitle"))}"><circle class="c" r="46"/><text text-anchor="middle" y="9">${esc(tr("you"))}</text></g>`;
  $("world").innerHTML = edges + nodes;
  card();
}

/* ---------- detail card ---------- */
function card() {
  const c = $("card");
  if (!sel) { c.hidden = true; return; }
  const x = `<button type="button" class="x" data-act="close" aria-label="${esc(tr("close"))}">×</button>`;
  const n = NODES[sel];
  const { top, low } = ranks();
  let h = "";
  if (n.kind === "core") {
    const on = P.filter(isOn);
    h = `<div class="k">${esc(tr("you"))}</div><h2>${esc(tr("youTitle"))}</h2>` + (on.length
      ? `<p>${esc(tr("youSummary")(top ? NODES[top].p.n[L] : "—", low ? NODES[low].p.n[L] : ""))}</p><ul>${on.map((p) => ({ p, v: pct(p) })).sort((a, b) => b.v - a.v).map(({ p, v }) =>
          `<li><button type="button" class="link" data-go="${p.id}">${esc(p.n[L])}</button><span><b>${v}%</b>${p.id === top ? `<span class="tag">${esc(tr("strongest"))}</span>` : p.id === low ? `<span class="tag">${esc(tr("improve"))}</span>` : ""}</span></li>`).join("")}</ul>`
      : `<p>${esc(tr("youEmpty"))}</p>`);
  } else if (n.kind === "hub") {
    const p = n.p, on = isOn(p), nx = nextOf(p), v = pct(p);
    h = `<div class="k">${on ? `${v}%` : "&nbsp;"}${p.id === top ? " · " + esc(tr("strongest")) : p.id === low ? " · " + esc(tr("improve")) : ""}</div><h2>${esc(p.n[L])}</h2>
      <ul>${p.sk.map((s) => `<li><button type="button" class="link" data-go="${s.id}">${esc(s.t[L])}</button><b>${esc(tr("states")[sv(s.id)])}</b></li>`).join("")}</ul>
      <div class="row"><button type="button" class="act${on ? " ghost" : ""}" data-act="follow" aria-pressed="${on}">${esc(on ? tr("following") : tr("follow"))}</button>
      ${nx ? `<button type="button" class="act ghost" data-go="${nx.id}">${esc(tr("next"))}: ${esc(nx.t[L])}</button>` : `<p>${esc(tr("allDone"))}</p>`}</div>`;
  } else {
    const s = n.s, v = sv(s.id);
    h = `<div class="k">${esc(n.p.n[L])} · ${esc(tr("tiers")[s.tier])}</div><h2>${esc(s.t[L])}</h2><p>${esc(s.d[L])}</p>
      <div class="seg" role="group">${tr("states").map((lab, i) => `<button type="button" data-set="${i}" aria-pressed="${v === i}">${esc(lab)}</button>`).join("")}</div>`;
  }
  c.innerHTML = x + h;
  c.hidden = false;
}

/* ---------- view: pan & zoom ---------- */
const svg = $("map"), world = $("world");
const view = { x: 0, y: 0, k: 1 };
const K_MIN = 0.25, K_MAX = 3;
const apply = () => world.setAttribute("transform", `translate(${view.x.toFixed(1)} ${view.y.toFixed(1)}) scale(${view.k.toFixed(4)})`);
function fit(animate) {
  const w = svg.clientWidth, h = svg.clientHeight, pad = w < 640 ? 30 : 60;
  const k = Math.min((w - pad * 2) / 1220, (h - 100) / 1160, 1.4);
  to({ x: w / 2, y: h / 2 + 18, k: Math.max(K_MIN, k) }, animate);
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
  if (b.dataset.go) { select(b.dataset.go); return; }
  if (b.dataset.act === "follow") {
    const id = sel; st.on = st.on.includes(id) ? st.on.filter((x) => x !== id) : st.on.concat(id);
  } else if (b.dataset.set != null) {
    const n = NODES[sel], v = +b.dataset.set;
    if (v) st.s[n.s.id] = v; else delete st.s[n.s.id];
    if (v && !st.on.includes(n.p.id)) st.on.push(n.p.id); // marking a skill means you're on that path
  } else return;
  save(); render();
  const again = $("card").querySelector(b.dataset.set != null ? `[data-set="${b.dataset.set}"]` : '[data-act="follow"]');
  again && again.focus();
});
document.addEventListener("keydown", (e) => {
  if (e.target.closest && e.target.closest("input,textarea")) return;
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
