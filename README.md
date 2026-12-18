# Yaseen Barlas portfolio

The personal portfolio of Yaseen Barlas, built as a small technical journal: warm paper, ink type, one vermilion accent, no cards, no build step.

- **Live site:** https://yb278.github.io/
- **Repository:** `yb278/yb278.github.io` (published to the domain root)
- **Stack:** plain HTML, one CSS file and one tiny progressive-enhancement JS file. No frameworks, no build tooling, no analytics, no third-party requests.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The whole home page: hero, contents, four project rows, about, contact, footer. |
| `styles.css` | Every style, including the self-hosted `@font-face` rules and motion rules. |
| `script.js` | Current year and one IntersectionObserver scroll-reveal pass. |
| `404.html` | Matching not-found shell. Uses root-absolute asset links so it works at any missing URL. |
| `assets/` | `hero-motif.svg`, `favicon.svg`, `og-image.png` (1200×630), `fonts/` and `projects/` (four project previews). |
| `Yaseen_Barlas_CV.pdf` | Downloadable CV, linked from the header and footer. |
| `robots.txt` | Allows all crawlers and points at the sitemap. |
| `sitemap.xml` | Lists the root URL only. |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is. |
| `.gitignore` | Keeps research, QA tooling and local helper folders out of the site. |

## Local preview

From the project root:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/>. There is no install or build step. To check the 404 shell locally, open <http://localhost:8000/404.html>. A plain static server will not automatically serve `404.html` for missing paths; GitHub Pages will.

## Customising

Everything is plain text. No content lives in JavaScript.

### Name, role and page title

- In `index.html`, edit the `<title>`, meta description, Open Graph/Twitter text and the hero `<h1>`.
- The name also appears in the header wordmark, the footer wordmark, the footer copyright, the `aria-label` on the header link and the meta tags. Search for `Yaseen Barlas` in `index.html` and `404.html`.
- The kicker, lede, section headings and About paragraphs are directly in `index.html`.
- `404.html` repeats the shell; update its title and copy too if the name or role changes.

### Email and contact links

Search for `yaseenbarlas@gmail.com` in `index.html` and `404.html`. It appears in the contact button, the contact list, the footer and the `mailto:` links.

The contact list is a `<ul class="contact-list">` in `index.html`: one `<li>` per contact method. The GitHub and LinkedIn links open in a new tab and include a visually hidden “(opens in a new tab)” note. Keep that note on any new external link.

### Projects

The four projects live in the `<ol class="work-list">` in `index.html`. Each row is an `<li class="project">` with:

- an `id` used by the hero contents link (`work-strategy`, `work-ytdlp`, `work-fractal`, `work-ipos`);
- a number (`01`–`04`), an `<h3>` title linking to the repository, a tag line, a description, a 4:3 preview image, and a list of live/GitHub links.

If you change a project title, change the matching entry in the hero `<nav class="contents">` list too. To keep anchors working, update the matching `id` on the row and the `href="#…"` on the contents link together. If you add or remove rows, update the contents list, the numbering and the meta description so they still agree.

Project links open in a new tab via `target="_blank" rel="noopener noreferrer"`; keep the hidden new-tab announcement on each one.

### Project images

Each project row includes a 4:3 preview image in `assets/projects/`, stored at 720×540 with `width`/`height` attributes and descriptive alt text. They are lazy-loaded.

- `strategy-dashboard.webp`: captured from a local demo run of `mosque-manager` with synthetic data.
- `ytdlp-front-end.webp`: captured from a local run of `ytdlp-front-end` with a sample download (the screenshot shows the public Big Buck Bunny short film).
- `fractal-plotting.webp`: cropped from `Images/Screenshot 2024-11-28 214146.png` in the `FractalPlotting` repository.
- `ipos-ca.webp`: captured from the IPOS-CA Point of Sale tab running locally with sample stock data.

To swap a preview, replace the file with another 720×540 (4:3) image and update the matching `alt` text in `index.html`. Keep the filename, or update the image `src` too.

### CV

The header and footer **CV** links open `Yaseen_Barlas_CV.pdf` in a new tab. The current PDF is an export of the supplied `Yaseen Barlas_CV_master.docx`; the source `.docx` is not committed.

To update it, export the latest CV as a PDF, replace `Yaseen_Barlas_CV.pdf` at the repository root, and keep the filename. If you rename it, update the CV links in `index.html` and `404.html` (the links use a relative path on the home page and root-absolute paths on `404.html`).

### Colours, type and motion

- Colour tokens, the container width, gutters, section spacing and type stacks are all in the `:root` block at the top of `styles.css`.
- The palette is intentionally light-only: `#F4EFE5` paper, `#17130F` ink, `#B63918` accent and `#D5CCBD` hairlines. Do not add extra colours.
- Fonts are loaded in `@font-face` at the top of `styles.css`. The current files are `assets/fonts/fraunces-600.woff2`, `instrument-sans-var.woff2` and `ibm-plex-mono-400.woff2`. If you replace them, keep the same filenames and update the preloads in `index.html` / `404.html` if the names change.
- Motion is limited to the hero load, one reveal pass and hover underline/arrow changes. `.js` is only added when JavaScript and `IntersectionObserver` are available and reduced motion is not requested; with JS off or `prefers-reduced-motion: reduce`, everything is visible in its final state.

### Fonts and licensing

The three font files are the original Latin-subset WOFF2 files, self-hosted so the site makes no requests to Google Fonts or any other origin. Their licences are alongside them:

- `assets/fonts/OFL-fraunces.txt`
- `assets/fonts/OFL-instrument-sans.txt`
- `assets/fonts/OFL-ibm-plex-mono.txt`

They are licensed under the SIL Open Font License 1.1. Keep those licence files with the fonts when republishing. The site itself has no bundler, no package manifest and no runtime dependencies.

## Publishing to GitHub Pages

The repository is expected to be `yb278/yb278.github.io`, which GitHub Pages serves at the domain root `https://yb278.github.io/`. The old `CNAME` file for `ybarlas.xyz` is deliberately not included.

1. Make sure the public repository `yb278/yb278.github.io` exists.
2. From this folder, publish the site content on the `main` branch (adjust if you already have a repository):

   ```sh
   git init
   git branch -M main
   git add .
   git commit -m "Build portfolio site"
   git remote add origin https://github.com/yb278/yb278.github.io.git
   git push -u origin main
   ```

   `.gitignore` keeps `research/`, `.qa/`, `.tools/` and `usage-monitor/` out of the commit. `.nojekyll` is included so GitHub serves the files as-is.
3. In the repository: **Settings → Pages → Build and deployment**. Choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. Wait for the Pages build to finish, then open <https://yb278.github.io/>. The canonical URL and all meta tags in this repository use the root.

No build step is needed. Edits go live after the next push to `main`.

### Custom domain

If the site moves to a custom domain:

1. In **Settings → Pages → Custom domain**, enter the domain and save. GitHub Pages will create (or expect) a `CNAME` file at the repository root; commit that file. Set up the DNS records GitHub shows for the domain (an apex `A`/`ALIAS` set or a `www` `CNAME`, plus the `www` variant as needed).
2. Wait for the DNS check, then enable **Enforce HTTPS**.
3. Update every absolute URL that names the old host:
   - `index.html`: `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`;
   - `robots.txt`: the `Sitemap:` line;
   - `sitemap.xml`: the `<loc>`;
   - this README.
4. `404.html` uses root-absolute (`/assets/…`, `/styles.css`) paths; those work on a custom domain served from the root. The header/footer links there point back to `/#work`, `/#about`, `/#contact` and `/`.

### Before the first publish

- [ ] `assets/og-image.png` is present at 1200×630 and the four `https://yb278.github.io/…` URLs in the head match the intended domain.
- [ ] `Yaseen_Barlas_CV.pdf` is the latest export and the header/footer CV links resolve.
- [ ] The four `assets/projects/` preview images are current and their alt text still describes them.
- [ ] All four project links and the live demo load.
- [ ] `yaseenbarlas@gmail.com` and the LinkedIn URL are current.
- [ ] Tab through the page, then test at 320, 375, 768, 1024 and 1440px, at 200% zoom, with JS disabled and with reduced motion enabled.
- [ ] Validate `index.html`, `404.html` and the XML files; confirm no horizontal scrolling and that the h1 never collides with the seal.
