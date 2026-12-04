// Single source of truth for all site text (EN + ES), projects, changelog, and known issues.
// Bilingual strings use [English, Spanish] tuples so shared numbers/URLs are edited in one place.

export const content = {
  meta: {
    version: "v2.3",
    displayName: "Marc Carrillos",
    legalName: "Marc Carrillos Estévez",
    handle: "markyy",
    email: "devmarkyy@gmail.com",
    githubUrl: "https://github.com/markyy8",
    githubHandle: "markyy8",
    xUrl: "https://x.com/markyyfn",
    xHandle: "@markyyfn",
    year: "2026"
  },

  ui: {
    docTitle: [
      "Marc Carrillos (markyy): builder & Computer Engineering student",
      "Marc Carrillos (markyy): builder y estudiante de Ingeniería Informática"
    ],
    docDesc: [
      "Personal website and living resume of Marc Carrillos (markyy), Computer Engineering student at Universidad de Salamanca shipping products with AI agents.",
      "Web personal y currículum vivo de Marc Carrillos (markyy), estudiante de Ingeniería Informática en la Universidad de Salamanca sacando productos con agentes de IA."
    ],
    skip: ["Skip to content", "Ir al contenido"],
    updated: ["updated Dec 2026", "actualizado dic 2026"],
    location: ["Salamanca, Spain", "Salamanca, España"],
    nav: {
      work: ["Work", "Proyectos"],
      changelog: ["Changelog", "Changelog"],
      knownIssues: ["Known issues", "Fallos conocidos"],
      contact: ["Contact", "Contacto"],
      skills: ["Skill tree", "Habilidades"],
      menu: ["Menu", "Menú"],
      close: ["Close", "Cerrar"],
      switchLang: ["Switch language to Spanish", "Cambiar idioma a inglés"],
      dark: ["Switch to dark mode", "Cambiar a modo oscuro"],
      light: ["Switch to light mode", "Cambiar a modo claro"]
    },
    copied: ["email copied", "correo copiado"],
    skillsMap: ["Map your own skills on the skill tree", "Dibuja tus propias habilidades en el árbol"],
    xp: ["XP", "XP"],
    screensSoon: ["screens soon", "capturas pronto"],
    showMore: ["Show more", "Ver más"],
    showLess: ["Show less", "Ver menos"],
    copyHint: ["Copy", "Copiar"],
    mailApp: ["Open email app", "Abrir correo"],
    builtNote: ["Built with AI agents, reviewed by a human", "Hecho con agentes de IA, revisado por un humano"],
    shortcuts: [
      ["T", ["theme", "tema"]],
      ["E", ["email", "correo"]],
      ["L", ["language", "idioma"]]
    ],
    tags: {
      NEW: ["NEW", "NUEVO"],
      IMPROVED: ["IMPROVED", "MEJORADO"],
      FIXED: ["FIXED", "CORREGIDO"],
      LEARNED: ["LEARNED", "APRENDIDO"]
    },
    issueStatus: {
      IN_PROGRESS: ["IN PROGRESS", "EN CURSO"],
      PLANNED: ["PLANNED", "PLANEADO"]
    },
    sections: {
      hero: ["PATCH NOTES", "NOTAS DE VERSIÓN"],
      work: [["01 / WORK", "01 / PROYECTOS"], ["Selected work", "Proyectos"]],
      process: [["02 / PROCESS", "02 / PROCESO"], ["How I build", "Cómo construyo"]],
      changelog: [["03 / CHANGELOG", "03 / CHANGELOG"], ["Changelog", "Changelog"]],
      issues: [["04 / KNOWN ISSUES", "04 / FALLOS CONOCIDOS"], ["Known issues", "Fallos conocidos"]],
      skills: [["05 / SKILLS", "05 / HABILIDADES"], ["Skills", "Habilidades"]],
      beyond: [["06 / BEYOND", "06 / FUERA DE PANTALLA"], ["Beyond the screen", "Más allá de la pantalla"]],
      contact: [["07 / CONTACT", "07 / CONTACTO"], ["Contact", "Contacto"]]
    },
    print: {
      subtitle: ["Computer Engineering Student · Builder", "Estudiante de Ingeniería Informática · Builder"],
      eduHead: ["Education", "Formación"],
      edu: [
        "Ingeniería Informática (Computer Engineering, 4-year B.Sc.) — Universidad de Salamanca (USAL), 2nd year, graduating 2029",
        "Ingeniería Informática (Grado de 4 años) — Universidad de Salamanca (USAL), 2.º curso, graduación 2029"
      ],
      availHead: ["Availability", "Disponibilidad"],
      avail: [
        "Summer 2027 internships (open to relocating across Europe or beyond) & remote part-time. Full-stack, AI/agent, product & customer-facing technical roles.",
        "Prácticas verano 2027 (dispuesto a moverme por Europa o fuera) y media jornada en remoto. Full-stack, ingeniería de IA/agentes, producto y roles técnicos con cliente."
      ],
      langHead: ["Languages", "Idiomas"],
      lang: [
        "Spanish (native) · English (B2 certified with top marks, sitting C1; default working language)",
        "Español (nativo) · Inglés (B2 certificado con la máxima nota, preparando C1; idioma habitual de trabajo)"
      ]
    }
  },

  hero: {
    status: [
      "Open to summer 2027 internships · remote part-time",
      "Abierto a prácticas verano 2027 · media jornada en remoto"
    ],
    heading: [
      ["I build with AI. I'm learning to build ", "without", " it too."],
      ["Construyo con IA. También estoy aprendiendo a construir ", "sin", " ella."]
    ],
    subheading: [
      "Computer Engineering student at Universidad de Salamanca. I ship real products by directing AI agents from Anthropic, OpenAI and Google, and I'm learning the engineering underneath every one of them.",
      "Estudiante de Ingeniería Informática en la Universidad de Salamanca. Saco productos reales dirigiendo agentes de IA de Anthropic, OpenAI y Google, y estoy aprendiendo la ingeniería que hay debajo de cada uno."
    ],
    facts: [
      ["3 projects shipped or in beta", "280 peak concurrent players on my Fortnite maps", "1 codebase → 5 platforms"],
      ["3 proyectos publicados o en beta", "280 jugadores simultáneos de pico en mis mapas de Fortnite", "1 base de código → 5 plataformas"]
    ],
    ctaWork: ["See my work", "Ver proyectos"],
    ctaResume: ["Resume (PDF)", "Currículum (PDF)"],
    ctaGithub: "GitHub",
    metaStrip: [
      [
        ["Education", "Formación"],
        [
          "2nd year, Ingeniería Informática · Universidad de Salamanca (USAL) · Graduating 2029",
          "2.º curso, Ingeniería Informática · Universidad de Salamanca (USAL) · Graduación 2029"
        ]
      ],
      [
        ["Looking for", "Qué busco"],
        [
          "Summer 2027 internships (happy to relocate across Europe or beyond) & remote part-time — full-stack, AI/agent, product & customer-facing technical roles",
          "Prácticas verano 2027 (dispuesto a moverme por Europa o fuera) y media jornada en remoto — full-stack, IA/agentes, producto y roles técnicos con cliente"
        ]
      ]
    ]
  },

  work: {
    featured: {
      title: "Estudiapp",
      url: "https://estudiapp.dev",
      urlLabel: "estudiapp.dev",
      type: ["Study app", "App de estudio"],
      year: "2026",
      status: "BETA",
      statusNote: ["public launch end of December 2026", "lanzamiento público a finales de diciembre de 2026"],
      oneLiner: [
        "A study app built around your exam. Your notes go in; practice, a plan and a bit of friendly competition come out.",
        "Una app de estudio pensada alrededor de tu examen. Metes tus apuntes; salen práctica, un plan y un punto de pique sano."
      ],
      blocks: [
        {
          label: ["The problem", "El problema"],
          text: [
            "Most study tools either store your notes or quiz you. Few do both, almost none know when your exam is, and none make studying with friends fun.",
            "La mayoría de herramientas de estudio o guardan tus apuntes o te hacen tests. Pocas hacen las dos cosas, casi ninguna sabe cuándo tienes el examen y ninguna hace divertido estudiar con amigos."
          ]
        },
        {
          label: ["What it does", "Qué hace"],
          text: [
            "Upload your course notes (PDF, slides or Word) and it turns them into topics, tests, flashcards, written questions and coding or maths exercises with AI grading. Spaced review, mock exams in your real exam format, and a daily study plan that counts down to the exam date. Write by hand on notebooks and PDFs (pen, highlighter, text boxes). Pomodoro focus mode with an ambient sound mixer. XP, streaks, achievements, and study groups with chat and a shared leaderboard. Works offline.",
            "Subes tus apuntes (PDF, diapositivas o Word) y los convierte en temas, tests, tarjetas de memoria, preguntas de desarrollo y ejercicios de código o mates corregidos por IA. Repaso espaciado, simulacros con el formato real de tu examen y un plan diario con cuenta atrás. Puedes escribir a mano sobre cuadernos y PDFs (lápiz, subrayador, cuadros de texto). Modo Pomodoro con mezclador de sonido ambiente. XP, rachas, logros y grupos de estudio con chat y ranking compartido. Funciona sin conexión."
          ]
        },
        {
          label: ["How it's built", "Cómo está hecha"],
          text: [
            "No framework, on purpose: plain HTML, CSS and JavaScript. One Python build script turns the same codebase into five targets: a website, an installable app (PWA), an Android app, a Windows app, and a single HTML file that runs from disk. GitHub Actions builds and publishes every release. Supabase handles accounts, sync and leaderboards; Cloudflare Pages hosts it; Firebase sends notifications. AI runs on a Gemini-backed server with a free daily allowance, or users bring their own key (OpenRouter, Gemini or Anthropic).",
            "Sin frameworks, a propósito: HTML, CSS y JavaScript puros. Un único script de Python transforma la misma base de código en cinco destinos: web, app instalable (PWA), app de Android, app de Windows y un solo archivo HTML que corre desde disco. GitHub Actions compila y publica cada versión. Supabase lleva cuentas, sincronización y rankings; Cloudflare Pages la aloja; Firebase envía notificaciones. La IA corre en un servidor con Gemini con cuota diaria gratis, o cada persona trae su clave (OpenRouter, Gemini o Anthropic)."
          ],
          pipeline: {
            source: ["1 codebase (HTML · CSS · JS)", "1 base de código (HTML · CSS · JS)"],
            builder: ["Python build script + GitHub Actions", "Script Python + GitHub Actions"],
            targets: [
              ["Web", "PWA", "Android", "Windows", "Single HTML"],
              ["Web", "PWA", "Android", "Windows", "HTML único"]
            ]
          }
        },
        {
          label: ["How I made it", "Cómo la hice"],
          text: [
            "Started as a Claude artifact, grew into a full product by coordinating Claude, OpenAI and Gemini agents through their CLIs. I own the product: features, UX, every animation, the quality bar.",
            "Empezó como un artefacto de Claude y creció hasta ser un producto completo coordinando agentes de Claude, OpenAI y Gemini desde sus CLI. El producto es mío: funciones, UX, cada animación y el listón de calidad."
          ]
        }
      ],
      printBullets: [
        [
          "Turns PDF, slides, and Word notes into topics, tests, flashcards, written questions, and AI-graded coding/maths exercises with spaced review, mock exams, handwritten annotation, Pomodoro focus mode, and offline support.",
          "Plain HTML, CSS, and JS on purpose; one Python build script + GitHub Actions builds 5 targets (Web, PWA, Android, Windows, single local HTML).",
          "Supabase (auth, sync, leaderboards), Cloudflare Pages, Firebase notifications, Gemini-backed AI server with BYOK (OpenRouter, Gemini, Anthropic)."
        ],
        [
          "Convierte apuntes (PDF, diapositivas, Word) en temas, tests, tarjetas, preguntas abiertas y ejercicios con corrección IA, repaso espaciado, simulacros, anotación a mano, Pomodoro y soporte offline.",
          "HTML, CSS y JS puros a propósito; un script Python + GitHub Actions publica 5 destinos (Web, PWA, Android, Windows, HTML único local).",
          "Supabase (cuentas, sync, rankings), Cloudflare Pages, Firebase y backend IA con Gemini más BYOK (OpenRouter, Gemini, Anthropic)."
        ]
      ],
      media: [
        { kind: "phone", src: "./assets/estudiapp-phone.webp", alt: ["Estudiapp mobile interface", "Interfaz móvil de Estudiapp"] },
        { kind: "tablet", src: "./assets/estudiapp-tablet.webp", alt: ["Estudiapp tablet interface", "Interfaz tablet de Estudiapp"] },
        { kind: "laptop", src: "./assets/estudiapp-desktop.webp", alt: ["Estudiapp desktop interface", "Interfaz escritorio de Estudiapp"] }
      ]
    },

    projects: [
      {
        title: ["Dicho vs. Hecho (PoliTruths)", "Dicho vs. Hecho (PoliTruths)"],
        type: ["Civic data", "Datos cívicos"],
        year: ["2026", "2026"],
        status: "LIVE",
        statusNote: ["v1", "v1"],
        links: [
          { label: ["Live site", "Ver web"], url: "https://markyy8.github.io/PoliTruths/" },
          { label: ["GitHub", "Código"], url: "https://github.com/markyy8/PoliTruths" }
        ],
        oneLiner: [
          "Is the Spanish Government keeping its promises? Evidence, not opinion.",
          "¿Está cumpliendo el Gobierno de España sus promesas? Pruebas, no opiniones."
        ],
        bullets: [
          [
            "Collects the Government's public promises automatically from official sources every 3 hours, and checks them against laws published in Spain's Official Gazette (BOE).",
            "Each promise gets a status (achieved, partial, in progress, not achieved) linked to its proof. Every automatic status is labelled as automatic. No status without a source.",
            "Shows the economy on arrival vs. now (GDP, unemployment, inflation, house prices, debt) from INE, Eurostat and the BOE."
          ],
          [
            "Recoge automáticamente las promesas públicas del Gobierno desde fuentes oficiales cada 3 horas y las contrasta con las leyes publicadas en el BOE.",
            "Cada promesa recibe un estado (cumplida, parcial, en curso, no cumplida) enlazado a su prueba. Todo estado automático se etiqueta como tal. Ningún estado sin fuente.",
            "Muestra la economía al llegar frente a hoy (PIB, paro, inflación, vivienda, deuda) con datos del INE, Eurostat y el BOE."
          ]
        ],
        stack: [
          "Python (standard library only) · BOE, INE & Eurostat APIs · GitHub Actions · static site, hand-made SVG charts · running cost: 0 €",
          "Python (solo librería estándar) · APIs de BOE, INE y Eurostat · GitHub Actions · web estática, gráficos SVG propios · coste: 0 €"
        ],
        honestNoteLabel: ["Honest note", "Nota honesta"],
        honestNote: [
          "A first version I built fast. Still improving how it detects promises and matches laws.",
          "Una primera versión que saqué rápido. Sigo mejorando cómo detecta promesas y las cruza con leyes."
        ],
        media: {
          src: "./assets/politruths.webp",
          alt: ["Dicho vs. Hecho civic data interface", "Interfaz de datos cívicos Dicho vs. Hecho"],
          urlDisplay: "markyy8.github.io/PoliTruths"
        }
      },
      {
        title: ["Fortnite Maps (UEFN)", "Mapas de Fortnite (UEFN)"],
        type: ["Games", "Juegos"],
        year: ["2023–now", "2023–hoy"],
        status: "LIVE",
        statusNote: null,
        links: [],
        oneLiner: [
          "Games inside Fortnite, built with an AI team I direct.",
          "Juegos dentro de Fortnite, hechos con un equipo de IA que dirijo yo."
        ],
        stat: { value: "280", label: ["peak concurrent players", "jugadores simultáneos de pico"] },
        bullets: [
          [
            "Several published maps in Fortnite's creator platform (UEFN), each built from reading what works in the market.",
            "AI agents handle Verse code, UI/UX, and marketing assets like thumbnails and promo art. I handle the ideas, direction and quality.",
            "Earned real (small) creator revenue."
          ],
          [
            "Varios mapas publicados en la plataforma de creadores de Fortnite (UEFN), cada uno planteado leyendo qué funciona en el mercado.",
            "Los agentes de IA llevan el código en Verse, la UI/UX y los materiales de marketing como miniaturas y arte promocional. Yo llevo las ideas, la dirección y la calidad.",
            "Generaron ingresos reales (pequeños) de creador."
          ]
        ]
      }
    ],

    lab: {
      title: ["The Lab", "El laboratorio"],
      type: ["Experiments", "Experimentos"],
      year: "2026",
      status: "WIP",
      intro: ["Experiments I'm still building. Demos coming.", "Experimentos que sigo construyendo. Demos próximamente."],
      items: [
        [["3D cubing studio", "Estudio de cubing 3D"], ["a 3D speedcubing workspace in the browser. React, TypeScript, Vite and Three.js.", "un espacio de speedcubing 3D en el navegador. React, TypeScript, Vite y Three.js."]],
        [["Eye-tracking mouse", "Ratón con seguimiento ocular"], ["move the cursor with your eyes.", "mover el cursor con los ojos."]],
        [["Point to click", "Apuntar para hacer clic"], ["click on screen by pointing at it.", "hacer clic en pantalla señalándola."]],
        [["No-keyboard typing", "Escribir sin teclado"], ["type on a bare table.", "escribir directamente sobre una mesa vacía."]]
      ]
    },

    sideQuests: {
      label: ["Side quests", "Misiones secundarias"],
      items: [
        [
          "Built AI-made websites with two friends and pitched them door-to-door to local businesses. Zero sales. Lesson: building is the easy part; selling is a skill.",
          "Monté webs hechas con IA con dos amigos y fuimos puerta por puerta a ofrecerlas a negocios locales. Cero ventas. Lección: construir es la parte fácil; vender es una habilidad."
        ]
      ]
    }
  },

  process: {
    diagramAria: [
      "Workflow diagram: Me as product lead to CLI harness, then Claude, OpenAI and Gemini agents, to shipped product.",
      "Diagrama de flujo: Yo como responsable de producto hacia el entorno CLI, luego agentes Claude, OpenAI y Gemini, hasta el producto publicado."
    ],
    nodes: [
      [["Me", "Yo"], ["product lead: ideas, UX, quality bar", "producto: ideas, UX, listón de calidad"]],
      [["CLI harness", "Entorno CLI"], ["agents talk to each other", "los agentes se comunican entre sí"]],
      [["Claude · OpenAI · Gemini", "Claude · OpenAI · Gemini"], ["plan · build · review", "planificar · construir · revisar"]],
      [["Shipped product", "Producto publicado"], ["", ""]]
    ],
    principles: [
      ["01", ["Agents write the code. I own the product, and every detail gets reviewed.", "Los agentes escriben el código. El producto es mío y cada detalle pasa por revisión."]],
      ["02", ["Token budgets are real budgets. I design workflows to be efficient.", "El presupuesto de tokens es un presupuesto real. Diseño flujos para ser eficiente."]],
      ["03", ["If I can't explain it, it isn't done. I'm closing that gap now.", "Si no sé explicarlo, no está terminado. Estoy cerrando esa brecha ahora."]]
    ]
  },

  changelog: {
    defaultOpenCount: 3,
    entries: [
      {
        version: "v2.3",
        date: ["Dec 2026", "dic 2026"],
        title: ["Lab season", "Temporada de laboratorio"],
        items: [
          ["NEW", ["Started a 3D speedcubing studio with React, TypeScript and Three.js.", "Empecé un estudio de speedcubing en 3D con React, TypeScript y Three.js."]],
          ["LEARNED", ["First steps in TypeScript and 3D in the browser.", "Primeros pasos con TypeScript y 3D en el navegador."]]
        ]
      },
      {
        version: "v2.2",
        date: ["Nov–Dec 2026", "nov–dic 2026"],
        title: ["Estudiapp", "Estudiapp"],
        items: [
          ["NEW", ["Built Estudiapp and shipped it to private beta on five platforms from one codebase.", "Construí Estudiapp y la saqué en beta privada para cinco plataformas desde una sola base de código."]],
          ["LEARNED", ["Supabase, PWAs, Cloudflare Pages, CI releases with GitHub Actions.", "Supabase, PWAs, Cloudflare Pages y publicaciones CI con GitHub Actions."]]
        ]
      },
      {
        version: "v2.1",
        date: ["Nov 2026", "nov 2026"],
        title: ["Dicho vs. Hecho", "Dicho vs. Hecho"],
        items: [
          ["NEW", ["Launched a live civic data site that checks government promises against the BOE.", "Lancé una web de datos cívicos en vivo que contrasta promesas del Gobierno con el BOE."]],
          ["LEARNED", ["Data pipelines, public APIs, scheduled jobs.", "Pipelines de datos, APIs públicas y tareas programadas."]]
        ]
      },
      {
        version: "v2.0",
        date: ["2026", "2026"],
        title: ["AI-native update", "Actualización nativa en IA"],
        items: [
          ["NEW", ["Back to UEFN, now directing AI agents for code, UI and marketing.", "Vuelta a UEFN, ahora dirigiendo agentes de IA para código, UI y marketing."]],
          ["IMPROVED", ["Best map peaked at 280 concurrent players.", "El mejor mapa alcanzó un pico de 280 jugadores simultáneos."]]
        ]
      },
      {
        version: "v1.2",
        date: ["2025–26", "2025–26"],
        title: ["Experimental: sales", "Experimental: ventas"],
        items: [
          ["NEW", ["Pitched AI-built websites to local businesses in person.", "Salí a ofrecer en persona webs hechas con IA a negocios locales."]],
          ["FIXED", ["The assumption that a good product sells itself.", "La suposición de que un buen producto se vende solo."]]
        ]
      },
      {
        version: "v1.1",
        date: ["Sep 2025", "sep 2025"],
        title: ["University", "Universidad"],
        items: [
          ["NEW", ["Started Computer Engineering at Universidad de Salamanca.", "Empecé Ingeniería Informática en la Universidad de Salamanca."]],
          ["LEARNED", ["C, then Java.", "C y después Java."]]
        ]
      },
      {
        version: "v1.0",
        date: ["2023", "2023"],
        title: ["Creator update", "Actualización de creador"],
        items: [
          ["NEW", ["Started building Fortnite maps in UEFN, self-taught from tutorials.", "Empecé a hacer mapas de Fortnite en UEFN por mi cuenta con tutoriales."]],
          ["NEW", ["First income from something I made.", "Primeros ingresos con algo creado por mí."]]
        ]
      },
      {
        version: "v0.9",
        date: ["2019–2023", "2019–2023"],
        title: ["Competitive era", "Etapa competitiva"],
        items: [
          ["NEW", ["Competitive Fortnite: top 80 in Spain, top 50–100 placements in EU events.", "Fortnite competitivo: top 80 en España y puestos top 50–100 en torneos europeos."]],
          ["LEARNED", ["English, in English-speaking teams under tournament pressure.", "Inglés, jugando en equipos de habla inglesa bajo presión de torneo."]]
        ]
      },
      {
        version: "v0.1",
        date: ["2021", "2021"],
        title: ["First commit", "Primer commit"],
        items: [
          ["NEW", ["Started Harvard's CS50P (Python) on my own.", "Empecé el curso CS50P (Python) de Harvard por mi cuenta."]]
        ]
      }
    ]
  },

  knownIssues: {
    intro: [
      "Every product has them. Here are mine, and what I'm doing about them.",
      "Todo producto los tiene. Estos son los míos y qué estoy haciendo para arreglarlos."
    ],
    triageNote: ["Last triaged Dec 2026.", "Última revisión: dic 2026."],
    items: [
      {
        id: "#001",
        status: "IN_PROGRESS",
        progress: 15,
        title: ["Writes most code with AI", "Escribo la mayor parte del código con IA"],
        fix: ["Writing Python by hand every day: data structures and algorithms.", "Escribiendo Python a mano cada día: estructuras de datos y algoritmos."]
      },
      {
        id: "#002",
        status: "IN_PROGRESS",
        progress: 20,
        title: ["Can't yet explain every line of my own apps", "Todavía no sé explicar cada línea de mis propias apps"],
        fix: ["Reading and rebuilding parts of Estudiapp myself.", "Leyendo y rehaciendo partes de Estudiapp por mi cuenta."]
      },
      {
        id: "#003",
        status: "PLANNED",
        progress: 0,
        title: ["English certified at B2", "Inglés certificado en B2"],
        fix: ["Sitting the C1 exam.", "Preparando el examen de C1."]
      },
      {
        id: "#004",
        status: "IN_PROGRESS",
        progress: 10,
        title: ["Small network", "Red de contactos pequeña"],
        fix: ["Hackathons and building in public on X.", "Hackatones y construyendo en público en X."]
      }
    ]
  },

  skills: [
    {
      heading: ["Comfortable", "Cómodo"],
      items: [
        ["Directing AI agents (Claude, OpenAI, Gemini)", "Prompting", "Product & UX design", "UEFN", "English (professional)"],
        ["Dirigir agentes de IA (Claude, OpenAI, Gemini)", "Prompting", "Diseño de producto y UX", "UEFN", "Inglés (profesional)"]
      ]
    },
    {
      heading: ["Working knowledge", "Manejo práctico"],
      items: [
        ["Python", "HTML / CSS / JavaScript", "Git & GitHub Actions", "Supabase", "Cloudflare Pages", "PWAs", "C"],
        ["Python", "HTML / CSS / JavaScript", "Git y GitHub Actions", "Supabase", "Cloudflare Pages", "PWAs", "C"]
      ]
    },
    {
      heading: ["Learning now", "Aprendiendo ahora"],
      items: [
        ["Java", "Data structures & algorithms", "TypeScript & React", "Three.js", "System design"],
        ["Java", "Estructuras de datos y algoritmos", "TypeScript y React", "Three.js", "Diseño de sistemas"]
      ]
    }
  ],

  beyond: [
    [["Competitive gaming", "Gaming competitivo"], ["where I learned to perform under pressure.", "donde aprendí a rendir bajo presión."]],
    [["Gym", "Gimnasio"], ["the one streak I never break.", "la única racha que no rompo nunca."]],
    [["Markets", "Mercados"], ["I follow tech stocks closely. It's how I keep up with the industry.", "sigo de cerca las acciones tecnológicas. Es mi forma de estar al día en el sector."]],
    [["Languages", "Idiomas"], ["Spanish (native), English (B2, going for C1).", "español (nativo), inglés (B2, yendo a por el C1)."]]
  ],

  contact: {
    heading: [
      "Building something? Hiring interns? Let's talk.",
      "¿Montando algo? ¿Buscas gente en prácticas? Hablemos."
    ],
    note: [
      "Looking for summer 2027 internships (happy to relocate anywhere in Europe or beyond) and remote part-time work during the academic year. Full-stack, AI/agent engineering, product engineering, and customer-facing technical roles.",
      "Busco prácticas para verano de 2027 (dispuesto a moverme a cualquier parte de Europa o fuera) y trabajo remoto a media jornada durante el curso. Full-stack, ingeniería de IA/agentes, producto y roles técnicos con cliente."
    ]
  }
};
