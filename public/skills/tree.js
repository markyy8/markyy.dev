// Marc's skill tree: the only file you need to edit.
//
// Each node:
//   t:   [English, Spanish] title (keep it short: 2–4 words)
//   s:   "done" | "learning" | "next"
//          done     = I can do this / I've shipped it          (filled node)
//          learning = working on it right now                   (half-filled)
//          next     = a logical next step I haven't started     (dashed outline)
//   now: true on the ONE thing per branch I'm pushing on next   (orange ring + "NOW" tag)
//   d:   [English, Spanish] one line of proof or plan, shown when someone clicks the node
//   c:   [children], skills that build on this one
//
// Branches are the top-level entries. They don't need to be the same size: a bigger branch
// takes a bigger slice of the circle automatically.

export const ME = { name: ["Marc", "Marc"] };

export const TREE = [
  {
    t: ["AI & agents", "IA y agentes"],
    c: [
      { t: ["Prompting", "Prompting"], s: "done", d: ["Daily driver for everything I build.", "Mi herramienta diaria para todo lo que construyo."] },
      {
        t: ["Multi-agent workflows", "Flujos multiagente"], s: "done",
        d: ["Claude, OpenAI and Gemini agents coordinated through their CLIs.", "Agentes de Claude, OpenAI y Gemini coordinados desde sus CLI."],
        c: [
          { t: ["Token-budget design", "Diseño con presupuesto de tokens"], s: "done", d: ["Workflows built to be cheap as well as good.", "Flujos pensados para ser baratos además de buenos."] },
          {
            t: ["AI in a real product", "IA en un producto real"], s: "done",
            d: ["Estudiapp: AI grading, question generation, Gemini-backed server.", "Estudiapp: corrección con IA, generación de preguntas, servidor con Gemini."],
            c: [
              { t: ["Bring-your-own-key", "Trae tu propia clave"], s: "done", d: ["Users can switch to OpenRouter, Gemini or Anthropic keys.", "Cada persona puede usar su clave de OpenRouter, Gemini o Anthropic."] },
              { t: ["Evals", "Evals"], s: "next", d: ["Test prompts against fixed cases and measure every change.", "Probar prompts con casos fijos y medir cada cambio."] }
            ]
          },
          { t: ["Agent from scratch", "Agente desde cero"], s: "next", now: true, d: ["A tool-using agent loop with no framework.", "Un bucle de agente con herramientas, sin framework."] }
        ]
      },
      { t: ["AI-made marketing assets", "Marketing hecho con IA"], s: "done", d: ["Thumbnails and promo art for my Fortnite maps.", "Miniaturas y arte promocional para mis mapas de Fortnite."] }
    ]
  },

  {
    t: ["Product", "Producto"],
    c: [
      {
        t: ["Product & UX design", "Diseño de producto y UX"], s: "done",
        d: ["I own features, UX, every animation and the quality bar.", "Llevo funciones, UX, cada animación y el listón de calidad."],
        c: [
          { t: ["Gamification", "Gamificación"], s: "done", d: ["XP, streaks, achievements and group leaderboards in Estudiapp.", "XP, rachas, logros y rankings de grupo en Estudiapp."] }
        ]
      },
      {
        t: ["Ship a v1", "Lanzar una v1"], s: "done",
        d: ["Dicho vs. Hecho (PoliTruths) live; Estudiapp in private beta.", "Dicho vs. Hecho (PoliTruths) en vivo; Estudiapp en beta privada."],
        c: [
          {
            t: ["Public launch", "Lanzamiento público"], s: "learning", now: true,
            d: ["Estudiapp opens to everyone at the end of December 2026.", "Estudiapp se abre a todo el mundo a finales de diciembre de 2026."],
            c: [
              { t: ["First 100 users", "Primeros 100 usuarios"], s: "next", d: ["Starting with classmates and study groups.", "Empezando por compañeros y grupos de estudio."] }
            ]
          }
        ]
      }
    ]
  },

  {
    t: ["Web engineering", "Ingeniería web"],
    c: [
      {
        t: ["HTML / CSS / JS", "HTML / CSS / JS"], s: "done",
        d: ["Estudiapp and this site: no framework, on purpose.", "Estudiapp y esta web: sin frameworks, a propósito."],
        c: [
          {
            t: ["One codebase, 5 targets", "Un código, 5 destinos"], s: "done",
            d: ["Web, PWA, Android, Windows and a single HTML file, from one Python build script.", "Web, PWA, Android, Windows y un único HTML desde un script de Python."],
            c: [
              { t: ["Offline-first PWA", "PWA offline"], s: "done", d: ["Estudiapp works with no connection.", "Estudiapp funciona sin conexión."] }
            ]
          },
          {
            t: ["TypeScript & React", "TypeScript y React"], s: "learning",
            d: ["Building the 3D cubing studio with them.", "Construyendo el estudio de cubing 3D con ellos."],
            c: [
              { t: ["Three.js", "Three.js"], s: "learning", d: ["Real-time 3D in the browser.", "3D en tiempo real en el navegador."] }
            ]
          }
        ]
      },
      {
        t: ["Backend services", "Servicios backend"], s: "done",
        d: ["Supabase for accounts, sync and leaderboards; Firebase notifications.", "Supabase para cuentas, sync y rankings; notificaciones con Firebase."],
        c: [
          { t: ["System design", "Diseño de sistemas"], s: "next", now: true, d: ["Caching, queues and scaling, on paper first.", "Caché, colas y escalado, primero en papel."] }
        ]
      },
      {
        t: ["Git & CI", "Git y CI"], s: "done",
        d: ["GitHub Actions builds and publishes every Estudiapp release.", "GitHub Actions compila y publica cada versión de Estudiapp."],
        c: [
          { t: ["Cloudflare hosting", "Hosting en Cloudflare"], s: "done", d: ["Pages for Estudiapp, Workers for this site.", "Pages para Estudiapp, Workers para esta web."] }
        ]
      }
    ]
  },

  {
    t: ["CS foundations", "Bases de informática"],
    c: [
      {
        t: ["Python", "Python"], s: "done",
        d: ["Harvard's CS50P; build scripts and data pipelines.", "CS50P de Harvard; scripts de build y pipelines de datos."],
        c: [
          {
            t: ["Data structures & algorithms", "Estructuras de datos y algoritmos"], s: "learning", now: true,
            d: ["Daily practice in Python.", "Práctica diaria en Python."],
            c: [
              { t: ["Interview problem sets", "Problemas de entrevista"], s: "next", d: ["NeetCode-style sets, mediums included.", "Listas tipo NeetCode, medias incluidas."] }
            ]
          }
        ]
      },
      {
        t: ["C", "C"], s: "done", d: ["First university language at USAL.", "Primer lenguaje en la carrera (USAL)."],
        c: [
          { t: ["Java", "Java"], s: "learning", d: ["Current university course.", "Asignatura actual de la carrera."] }
        ]
      }
    ]
  },

  {
    t: ["Data", "Datos"],
    c: [
      {
        t: ["Public data APIs", "APIs de datos públicos"], s: "done",
        d: ["BOE, INE and Eurostat feeding Dicho vs. Hecho.", "BOE, INE y Eurostat alimentando Dicho vs. Hecho."],
        c: [
          {
            t: ["Scheduled pipelines", "Pipelines programados"], s: "done",
            d: ["Collects promises every 3 hours with GitHub Actions.", "Recoge promesas cada 3 horas con GitHub Actions."],
            c: [
              { t: ["Better promise matching", "Mejor cruce de promesas"], s: "next", now: true, d: ["Dicho vs. Hecho v2.", "Dicho vs. Hecho v2."] }
            ]
          }
        ]
      },
      { t: ["Hand-made SVG charts", "Gráficos SVG propios"], s: "done", d: ["No chart library on Dicho vs. Hecho.", "Sin librería de gráficos en Dicho vs. Hecho."] }
    ]
  },

  {
    t: ["Game dev (UEFN)", "Videojuegos (UEFN)"],
    c: [
      {
        t: ["Published maps", "Mapas publicados"], s: "done",
        d: ["Several maps in Fortnite's creator platform since 2023.", "Varios mapas en la plataforma de creadores de Fortnite desde 2023."],
        c: [
          {
            t: ["280 peak players", "280 jugadores de pico"], s: "done", d: ["Best map's peak concurrent players.", "Pico de jugadores simultáneos de mi mejor mapa."],
            c: [
              { t: ["1,000 concurrent players", "1.000 jugadores simultáneos"], s: "next", now: true, d: ["Next map target.", "Objetivo del próximo mapa."] }
            ]
          },
          { t: ["Creator revenue", "Ingresos de creador"], s: "done", d: ["Earned through Fortnite's creator program.", "A través del programa de creadores de Fortnite."] }
        ]
      },
      { t: ["Reading the market", "Leer el mercado"], s: "done", d: ["Each map planned from what's working on the platform.", "Cada mapa planteado a partir de lo que funciona en la plataforma."] }
    ]
  },

  {
    t: ["Lab", "Laboratorio"],
    c: [
      {
        t: ["Computer vision input", "Visión por ordenador"], s: "learning",
        d: ["Experiments in controlling a computer without mouse or keyboard.", "Experimentos para controlar el ordenador sin ratón ni teclado."],
        c: [
          { t: ["Eye-tracking mouse", "Ratón ocular"], s: "learning", d: ["Move the cursor with your eyes.", "Mover el cursor con los ojos."] },
          { t: ["Point to click", "Apuntar y clic"], s: "learning", d: ["Click on screen by pointing at it.", "Hacer clic señalando la pantalla."] },
          { t: ["No-keyboard typing", "Escribir sin teclado"], s: "learning", d: ["Type on a bare table.", "Escribir sobre una mesa vacía."] }
        ]
      },
      { t: ["Public demos", "Demos públicas"], s: "next", now: true, d: ["Short videos of each experiment.", "Vídeos cortos de cada experimento."] }
    ]
  },

  {
    t: ["Communication", "Comunicación"],
    c: [
      {
        t: ["Fluent English", "Inglés fluido"], s: "done",
        d: ["My default working language.", "Mi idioma habitual de trabajo."],
        c: [
          { t: ["Calls under pressure", "Decidir bajo presión"], s: "done", d: ["Top 80 in Spain in competitive Fortnite, in international teams.", "Top 80 de España en Fortnite competitivo, en equipos internacionales."] },
          { t: ["Talk at a meetup", "Charla en un meetup"], s: "next", d: ["Present a project to a live audience.", "Presentar un proyecto ante público."] }
        ]
      },
      { t: ["Door-to-door sales", "Venta puerta a puerta"], s: "done", d: ["Pitched AI-made websites to local businesses.", "Ofrecí webs hechas con IA a negocios locales."] },
      { t: ["Build in public", "Construir en público"], s: "next", now: true, d: ["Sharing what I build on X.", "Compartiendo lo que construyo en X."] }
    ]
  }
];
