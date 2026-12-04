# Marc Carrillos (`markyy`) — Personal Website & Living Resume

Static personal website and printable A4 resume built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step.

## 1. Run locally

Because `main.js` uses native ES modules (`import { content } from "./content.js"`), serve the folder over HTTP rather than opening `index.html` via `file://`:

```bash
# Using Python
cd public && python3 -m http.server 8000

# Or using Node
npx serve .
```

Then open `http://localhost:8000` (or the printed port).

## 2. Edit `content.js`

All copy (English and Spanish), projects, changelog entries, skills, and known-issues data live in `content.js`. Bilingual fields use a `[English, Spanish]` array tuple so shared values (versions, progress percentages, URLs) only need editing once.

### Example A: Add a new changelog entry

Prepend an object to `content.changelog.entries` and bump `content.meta.version` + `content.ui.updated`:

```js
// In content.js -> meta
version: "v2.4",

// In content.js -> ui
updated: ["updated Jan 2027", "actualizado ene 2027"],

// At the top of content.js -> changelog.entries
{
  version: "v2.4",
  date: ["Jan 2027", "ene 2027"],
  title: ["Estudiapp public launch", "Lanzamiento público de Estudiapp"],
  items: [
    ["NEW", ["Opened Estudiapp to the public.", "Abrí Estudiapp al público."]],
    ["LEARNED", ["Onboarding and real-user bug triage.", "Onboarding y triaje de bugs con usuarios reales."]]
  ]
},
```

Valid item tags are `"NEW"`, `"IMPROVED"`, `"FIXED"`, and `"LEARNED"`. The newest 3 entries stay expanded by default; older entries collapse to their first bullet automatically.

### Example B: Update a Known Issue progress value

Find the item inside `content.knownIssues.items` and update `progress` (0–100) and `status` (`"IN_PROGRESS"` or `"PLANNED"`):

```js
{
  id: "#001",
  status: "IN_PROGRESS",
  progress: 35, // was 15
  title: ["Writes most code with AI", "Escribo la mayor parte del código con IA"],
  fix: ["Writing Python by hand every day: data structures and algorithms.", "Escribiendo Python a mano cada día: estructuras de datos y algoritmos."]
}
```

Update `content.knownIssues.triageNote` when you re-triage.

## 3. Add screenshots to `/assets`

Favicons (`favicon.svg`, `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`) and Open Graph images (`og-image.svg`, `og-image.png`) are already included in `assets/`.

Drop WebP project screenshots into `assets/` using these exact filenames:

- `assets/estudiapp-phone.webp` (recommended 9:19 portrait, e.g., `540×1140`)
- `assets/estudiapp-tablet.webp` (recommended 4:3, e.g., `1200×900`)
- `assets/estudiapp-desktop.webp` (recommended 16:10, e.g., `1600×1000`)
- `assets/politruths.webp` (recommended 16:9, e.g., `1600×900`)

If any file is missing, the site reserves the exact frame aspect ratio (zero layout shift) and displays an empty thin-ink frame with `"screens soon"` / `"capturas pronto"`.

If you later edit `assets/favicon.svg` or `assets/og-image.svg` and want to re-export the PNGs:

```bash
rsvg-convert -w 32 -h 32 assets/favicon.svg -o assets/favicon-32.png
rsvg-convert -w 192 -h 192 assets/favicon.svg -o assets/favicon-192.png
rsvg-convert -w 180 -h 180 assets/favicon.svg -o assets/apple-touch-icon.png
rsvg-convert -w 1200 -h 630 assets/og-image.svg -o assets/og-image.png
```

## 4. Deploy to Cloudflare (Workers static assets)

The site lives in `public/`. `wrangler.jsonc` in the repo root tells Cloudflare to serve that folder.

1. Push this repository to GitHub (markyy8/markyy.dev).
2. Cloudflare dashboard → **Workers & Pages → Create → Import a repository** → pick the repo.
3. Settings: build command **empty**, deploy command `npx wrangler deploy`, Cloudflare Access **off**.
4. After the first deploy: project **Settings → Domains & Routes → Add → Custom domain** → `markyy.dev`, then `www.markyy.dev`.
5. Every push to `main` redeploys automatically.

Run locally: `cd public && python3 -m http.server 8000`.
