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

If none of a project's images exist, its device/browser frame is hidden entirely; it appears as soon as at least one image is there. (Until then, each visit logs a harmless 404 per missing file.)

If you later edit `assets/favicon.svg` or `assets/og-image.svg` and want to re-export the PNGs:

```bash
rsvg-convert -w 32 -h 32 assets/favicon.svg -o assets/favicon-32.png
rsvg-convert -w 192 -h 192 assets/favicon.svg -o assets/favicon-192.png
rsvg-convert -w 180 -h 180 assets/favicon.svg -o assets/apple-touch-icon.png
rsvg-convert -w 1200 -h 630 assets/og-image.svg -o assets/og-image.png
```

## 4. Skill tree (`/skills/`)

`public/skills/` shows **my** skill tree as a radial map: "Marc" in the middle, one branch per area, skills further out the more they build on earlier ones. Visitors can drag, zoom and click any node to see the proof or plan behind it.

Everything is edited in **`public/skills/tree.js`** (EN/ES):

- `s: "done"`: shipped / can do it (filled node)
- `s: "learning"`: in progress (half-filled)
- `s: "next"`: a logical next step (dashed)
- `now: true`: the one thing per branch I'm pushing on next (orange ring)
- `c: [...]`: skills that build on this one

Branches don't need to match: a branch with more end-points automatically gets a bigger slice of the circle. The branch with the most "done" skills is highlighted in orange.

## 5. Fonts

Archivo (variable width + weight) and Martian Mono are self-hosted in `public/fonts/` (SIL Open Font License, see `fonts/LICENSE-OFL.txt`). No Google Fonts requests.

## 6. Catch-all 404 (unknown pages and subdomains)

- `public/404.html` is the "page not found" screen with a button back to https://markyy.dev/.
- Unknown paths on markyy.dev (`/whatever`) get it automatically: `not_found_handling: "404-page"` in `wrangler.jsonc`.
- `src/worker.js` runs in front of the static files and checks the hostname:
  - `www.markyy.dev/*` → 301 redirect to `https://markyy.dev/*`
  - any other subdomain (`blog.markyy.dev`, `test.markyy.dev`, …) → the 404 page with a real 404 status
- `wrangler.jsonc` declares the routes: custom domains `markyy.dev` and `www.markyy.dev`, plus the wildcard route `*.markyy.dev/*`.
- **One-time DNS step for subdomains:** in Cloudflare → markyy.dev → DNS → Records, add `AAAA` · name `*` · IPv6 `100::` · **Proxied** (orange cloud). Without this record, unknown subdomains don't resolve at all, so the Worker never sees them. Cloudflare's free certificate covers one level (`blog.markyy.dev`), not two (`a.b.markyy.dev`).

## 7. Deploy to Cloudflare (Workers static assets)

The site lives in `public/`. `wrangler.jsonc` in the repo root tells Cloudflare to serve that folder.

1. Push this repository to GitHub (markyy8/markyy.dev).
2. Cloudflare dashboard → **Workers & Pages → Create → Import a repository** → pick the repo.
3. Settings: build command **empty**, deploy command `npx wrangler deploy`, Cloudflare Access **off**.
4. After the first deploy: project **Settings → Domains & Routes → Add → Custom domain** → `markyy.dev`, then `www.markyy.dev`.
5. Every push to `main` redeploys automatically.

Run locally: `cd public && python3 -m http.server 8000`.
