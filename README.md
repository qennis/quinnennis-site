# quinnennis.com

Static personal site for Quinn Ennis: writing mirrored from the
[Bouncing Board](https://bouncingboard.substack.com) Substack (including ChinaTalk and other
crossposts), plus a Projects page of interactive microsites.

## Build and preview

    python3 build.py              # fetch Substack, write dist/
    python3 build.py --offline    # rebuild from data/substack/ without fetching
    python3 serve.py              # preview at http://127.0.0.1:8765/

Standard-library Python 3.9+ only; nothing to install.

## How posts are found

Substack's RSS feed leaves out crossposts, so `build.py` merges three APIs by post id:
`/api/v1/archive` and `/api/v1/posts` (both cursor-paginated) and `/api/v1/homepage_data`.
Posts whose `type` is `restack` are crossposts: their original publication's
`/api/v1/posts/<slug>` gives the canonical URL, bylines, subtitle, cover and, when free,
the full text. Crosspost pages set `rel=canonical` to the original and link to it at the
top and bottom. Paywalled posts get their excerpt plus a link (none are paywalled today).

Substack chrome (subscribe widgets, image-expand buttons) is stripped; tweets become
quote cards, YouTube embeds are kept, and Substack-hosted videos become a link to the original.

## Adding a project

Add an entry to `projects.json`:

    {
      "slug": "my-project",               // served at /my-project/
      "title": "…", "description": "…", "date": "2027", "tags": ["…"],
      "image": "/my-project-thumb.jpg",   // put the file in static/
      "source": "microsites/my-project"   // a folder with an index.html, copied as-is
    }

Use `"url"` instead of `"source"` to link to a project hosted elsewhere.

`microsites/sand-to-server/` is the static export of the Sand to Server artifact
(claude.ai → artifact menu → Export → ZIP). Re-export and replace the folder to update it.

## Deploying

Live at https://quinnennis.com via GitHub Pages (repo qennis/quinnennis-site, DNS at Name.com:
four A records to 185.199.108–111.153 and `www` CNAME to qennis.github.io).

Substack returns 403 to GitHub's servers, so the Substack responses are committed in
`data/substack/`. `refresh.sh` runs daily on the Mac (launchd job
`com.quinnennis.site-refresh`, 7:05 am): it fetches Substack, commits the snapshot if
anything changed, and pushes. Each push triggers `.github/workflows/build.yml`, which builds
from the snapshot and publishes `dist/`; it also runs daily on its own. The build refuses
to publish if it finds no posts. For Cloudflare Pages instead: build command `python3 build.py`,
output directory `dist`, plus a daily deploy hook. Design: colours and fonts follow the
Bouncing Board theme (background #e3d8d1, accent #316281, Lora + Spectral); edit
`static/style.css`. Text for the intro and About page is in `config.json`.

## Featured posts and the home page

Posts tagged **Featured** on Bouncing Board (tag name set by `featured_tag` in `config.json`)
get a ★ on the home page and their own page. The home page opens with the name and blurb,
then the most recent post shown large, then the rest. A project with `"home_hero": true`
in `projects.json` also gets a large preview there (`hero_image`); none do by default.
