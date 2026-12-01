# scalestreet.com

Plain static site on Netlify. There is no build step: Netlify publishes `public/` as is (see `netlify.toml`).

- `public/`: the website. Pages are flat HTML files (`about.html` serves at `/about`).
- `netlify.toml`: publish settings, redirects from old URLs, security and cache headers.

**Where edits happen:** since 2026-11-30 the site is the "All the Things" home page, an RHTP page (`/rhtp`), an About page (`/about`), an apprenticeship page (`/apprenticeship`), a placeholder client login page (`/login`, which signs nobody in and takes no email or password), a privacy policy (`/privacy`), and a contact page. The inner pages are written in `build/rhtp.src.txt`, `build/about.src.txt`, `build/apprenticeship.src.txt` and `build/login.src.txt` there; the RHTP page has a script of its own (`build/rhtp.js.txt`, served as `/js/rhtp.js`); the build also writes `sitemap.xml` and `llms.txt`. Their source of truth is on Tyler's Mac, in `Rural Health Advisory/site-mockups/scalestreet-home-all-the-things/`: edit `build/index.src.txt` there, run `python3 build/build.py`, and copy `netlify-site/public/` over `public/` here on a branch. The pages are whole files with their styles inside; the one script is `public/js/site.js`, linked with `?v=<hash>`. **Do not stage the older "Rebrand Initiative" site over this one** (`tools/stage_repos.sh` there would put the previous seven-page site back); that site is this repository's history up to pull request #14.

**Deploys:** open a pull request to get a Netlify deploy preview. Merging to `main` publishes to production.
