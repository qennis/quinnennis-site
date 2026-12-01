#!/usr/bin/env python3
"""Build quinnennis.com as plain static HTML.

    python3 build.py            # fetch Substack, write ./dist
    python3 build.py --offline  # reuse data/substack/ from the last fetch

Standard library only, so it runs anywhere (locally, GitHub Actions, Cloudflare Pages).

Posts come from the Bouncing Board Substack. Its archive API lists both native posts
and crossposts ("restacks") of posts first published elsewhere (ChinaTalk, The Monitor);
crossposts usually don't appear in the RSS feed. For each crosspost, the original
publication's API gives the canonical URL, subtitle, bylines, cover and (when free) text.

Projects come from projects.json; each project's `source` folder is copied to /<slug>/.
"""
import argparse
import datetime as dt
import html
import json
import re
import shutil
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CONFIG = json.loads((ROOT / "config.json").read_text())
SUBSTACK = CONFIG["substack_url"].rstrip("/")
DIST = ROOT / "dist"
# Every Substack response is saved here and committed: Substack refuses requests from
# GitHub's servers (403), so CI builds from this snapshot, which the daily job on the
# Mac (refresh.sh) keeps current.
CACHE = ROOT / "data" / "substack"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
OFFLINE = False
BUILD_ID = dt.datetime.now().strftime("%Y%m%d%H%M%S")  # cache-busts style.css


# ---------------------------------------------------------------- fetching

def fetch_json(url, cache_name):
    """GET JSON with retries; caches every response so --offline rebuilds work."""
    CACHE.mkdir(exist_ok=True)
    path = CACHE / (re.sub(r"[^A-Za-z0-9_.-]+", "_", cache_name) + ".json")
    if OFFLINE:
        return json.loads(path.read_text()) if path.exists() else None
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=30) as r:
                data = json.load(r)
            path.write_text(json.dumps(data))
            return data
        except urllib.error.HTTPError as e:
            if e.code in (404, 400):
                print(f"  ! {e.code} {url}", file=sys.stderr)
                return None
            if e.code in (403, 429):  # blocked (e.g. from CI): use the committed snapshot
                print(f"  ! {e.code} {url}" + (" (using snapshot)" if path.exists() else ""), file=sys.stderr)
                return json.loads(path.read_text()) if path.exists() else None
            time.sleep(2 * (attempt + 1))
        except Exception as e:  # network blips, 429s, 5xx
            print(f"  ! retry {url}: {e}", file=sys.stderr)
            time.sleep(2 * (attempt + 1))
    if path.exists():  # fall back to the last good copy rather than dropping a post
        print(f"  ! using cached copy of {url}", file=sys.stderr)
        return json.loads(path.read_text())
    return None


def list_archive():
    """Every post on the publication, merged by id from three sources: the archive API
    and the posts API (both cursor-paginated, max 12 per page) and the homepage's
    newPosts. Restacks (crossposts) show up in the archive and on the homepage."""
    seen = {}

    def paginate(endpoint, extra):
        cursor, page = None, 0
        while page < 200:
            q = {"limit": "12", **extra}
            if cursor:
                q["cursor"] = cursor
            d = fetch_json(f"{SUBSTACK}/api/v1/{endpoint}?{urllib.parse.urlencode(q)}", f"{endpoint}_{page}")
            if not d:
                return
            posts = d.get("posts", []) if isinstance(d, dict) else d
            for p in posts:
                seen.setdefault(p["id"], p)
            cursor = d.get("nextCursor") if isinstance(d, dict) else None
            page += 1
            if not cursor or not posts:
                return

    paginate("archive", {"sort": "new"})
    paginate("posts", {})
    home = fetch_json(f"{SUBSTACK}/api/v1/homepage_data", "homepage_data") or {}
    for p in home.get("newPosts", []) + home.get("pinnedPosts", []):
        if isinstance(p, dict) and "id" in p and "post_date" in p:
            seen.setdefault(p["id"], p)
    return list(seen.values())


def original_base(p):
    """Base URL of the publication a restack came from, e.g. https://www.chinatalk.media."""
    u = urllib.parse.urlparse(p.get("canonical_url") or "")
    return f"{u.scheme}://{u.netloc}" if u.netloc else None


# ---------------------------------------------------------------- HTML cleanup

DROP_TAGS = {"script", "style", "form", "button", "svg", "input", "noscript", "iframe"}
DROP_CLASSES = {"image-link-expand", "subscription-widget-wrap", "subscription-widget-wrap-editor",
                "button-wrapper", "subscribe-widget", "share-dialog", "post-ufi", "paywall",
                "paywall-jump", "install-substack-app-embed"}
KEEP_ATTRS = {"href", "src", "srcset", "sizes", "alt", "title", "width", "height", "id",
              "colspan", "rowspan", "type", "class", "start", "loading"}
VOID = {"img", "br", "hr", "source", "wbr", "col", "area", "meta", "link", "input"}


class Cleaner(HTMLParser):
    """Drops Substack chrome (subscribe widgets, image-expand buttons, scripts) and
    unneeded attributes, keeping the article's own markup."""

    def __init__(self, original_url="", publication=""):
        super().__init__(convert_charrefs=False)
        self.out, self.skip = [], 0
        self.original_url, self.publication = original_url, publication

    def _embed(self, tag, attrs):
        """Rewrite Substack embeds that only work on Substack into plain HTML.
        Returns replacement HTML, or None to leave the element to the normal rules."""
        a = dict(attrs)
        cls = set((a.get("class") or "").split())
        if "twitter-embed" in cls:
            try:
                t = json.loads(html.unescape(a.get("data-attrs") or "{}"))
            except ValueError:
                t = {}
            url = t.get("url") or ""
            photo = (t.get("photos") or [{}])[0].get("img_url")
            text = html.escape(t.get("full_text") or "").replace("\n", "<br>")
            who = html.escape(f"{t.get('name', '')} (@{t.get('username', '')})")
            when = (t.get("date") or "")[:10]
            pic = f'<a href="{html.escape(url)}" rel="noopener"><img src="{html.escape(photo)}" alt="" loading="lazy"></a>' if photo else ""
            return (f'<blockquote class="tweet"><p>{text}</p>{pic}<p class="tweet-by">— {who}, '
                    f'<a href="{html.escape(url)}" rel="noopener">{when}</a></p></blockquote>')
        if "native-video-embed" in cls:
            return (f'<p class="embed-note"><a href="{html.escape(self.original_url)}" rel="noopener">'
                    f'▶ This post includes a video. Watch it on {html.escape(self.publication)}.</a></p>')
        if tag == "iframe":
            src = a.get("src") or ""
            if re.match(r"https://www\.(youtube-nocookie|youtube)\.com/embed/", src):
                return (f'<div class="video"><iframe src="{html.escape(src)}" loading="lazy" '
                        f'allow="fullscreen; picture-in-picture" allowfullscreen title="YouTube video"></iframe></div>')
        return None

    def _drop(self, tag, attrs):
        cls = set((dict(attrs).get("class") or "").split())
        return tag in DROP_TAGS or bool(cls & DROP_CLASSES)

    def handle_starttag(self, tag, attrs):
        if self.skip:
            if tag not in VOID:
                self.skip += 1
            return
        embed = self._embed(tag, attrs)
        if embed is not None:
            self.out.append(embed)
            if tag not in VOID:
                self.skip = 1
            return
        if self._drop(tag, attrs):
            if tag not in VOID:
                self.skip = 1
            return
        keep = []
        for k, v in attrs:
            if k not in KEEP_ATTRS or v is None:
                continue
            if k == "class":  # keep only classes our CSS styles
                v = " ".join(c for c in v.split() if c in {"captioned-image-container", "image-caption",
                             "footnote", "footnote-anchor", "footnote-content", "footnote-number",
                             "pullquote", "callout-block", "image-gallery-embed", "tweet", "embedded-post"})
                if not v:
                    continue
            keep.append(f' {k}="{html.escape(v, quote=True)}"')
        if tag == "img":
            keep.append(' loading="lazy" decoding="async"')
        if tag == "a" and any(k == "href" and v and v.startswith("http") for k, v in attrs):
            keep.append(' rel="noopener"')
        self.out.append(f"<{tag}{''.join(keep)}>")

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)

    def handle_endtag(self, tag):
        if self.skip:
            if tag not in VOID:
                self.skip -= 1
            return
        if tag not in VOID:
            self.out.append(f"</{tag}>")

    def handle_data(self, d):
        if not self.skip:
            self.out.append(d)

    def handle_entityref(self, n):
        if not self.skip:
            self.out.append(f"&{n};")

    def handle_charref(self, n):
        if not self.skip:
            self.out.append(f"&#{n};")


def clean_html(s, original_url="", publication=""):
    c = Cleaner(original_url, publication)
    c.feed(s or "")
    c.close()
    out = "".join(c.out)
    out = re.sub(r"<a[^>]*>\s*</a>", "", out)  # anchors left empty after dropping their buttons
    return out


# ---------------------------------------------------------------- model

def featured_ids(archive):
    """Ids of posts carrying the publication's "Featured" tag (config: featured_tag).
    Restacks carry their original's tags in the API, so the tag's own archive is queried."""
    name = CONFIG.get("featured_tag", "Featured").lower()
    tag_ids = {t["id"] for p in archive for t in (p.get("postTags") or [])
               if p.get("type") != "restack" and (t.get("name") or "").lower() == name}
    home = fetch_json(f"{SUBSTACK}/api/v1/homepage_data", "homepage_data") or {}
    blocks = (home.get("contentBlockData") or {})
    for tid, posts in (blocks.get("postsByTagId") or {}).items():
        if any(t["id"] == tid and (t.get("name") or "").lower() == name
               for p in archive for t in (p.get("postTags") or [])):
            tag_ids.add(tid)
    ids = set()
    for tid in tag_ids:
        cursor, page = None, 0
        while page < 50:
            q = {"sort": "new", "limit": "12", "post_tag_id": tid}
            if cursor:
                q["cursor"] = cursor
            d = fetch_json(f"{SUBSTACK}/api/v1/archive?{urllib.parse.urlencode(q)}", f"featured_{tid}_{page}")
            if not d:
                break
            ids |= {p["id"] for p in d.get("posts", [])}
            cursor, page = d.get("nextCursor"), page + 1
            if not cursor:
                break
        for p in (blocks.get("postsByTagId") or {}).get(tid, []):
            ids.add(p["id"])
    return ids


def build_posts():
    posts = []
    archive = list_archive()
    featured = featured_ids(archive)
    for p in archive:
        is_restack = p.get("type") == "restack" or (p.get("restacked_post_id") is not None)
        if is_restack:
            base = original_base(p)
            slug = p.get("restacked_post_slug") or p["slug"]
            orig = fetch_json(f"{base}/api/v1/posts/{slug}", f"orig_{urllib.parse.urlparse(base).netloc}_{slug}") if base else None
            src = orig or p
            original_url = (orig or {}).get("canonical_url") or f"{base}/p/{slug}"
            pub_name = p.get("restacked_pub_name") or urllib.parse.urlparse(base or "").netloc
            body = src.get("body_html") if src.get("audience") == "everyone" else None
            post = dict(kind="crosspost", publication=pub_name, original_url=original_url,
                        bb_url=f"{SUBSTACK}/p/{p['slug']}", src=src, body=body, slug=slug)
        else:
            full = fetch_json(f"{SUBSTACK}/api/v1/posts/{p['slug']}", f"post_{p['slug']}") or p
            src = full
            body = full.get("body_html")
            post = dict(kind="native", publication=CONFIG["substack_name"],
                        original_url=full.get("canonical_url") or f"{SUBSTACK}/p/{p['slug']}",
                        bb_url=full.get("canonical_url") or f"{SUBSTACK}/p/{p['slug']}",
                        src=src, body=body, slug=p["slug"])
        s = post.pop("src")
        post["featured"] = p["id"] in featured
        post.update(
            title=s.get("title") or p.get("title"),
            subtitle=s.get("subtitle") or p.get("subtitle") or "",
            date=(s.get("post_date") or p["post_date"])[:10],
            cover=s.get("cover_image") or p.get("cover_image"),
            excerpt=(s.get("description") or s.get("truncated_body_text") or p.get("truncated_body_text") or "").strip(),
            bylines=[b["name"] for b in (s.get("publishedBylines") or p.get("publishedBylines") or [])],
            wordcount=s.get("wordcount") or p.get("wordcount"),
            audience=s.get("audience") or p.get("audience"),
            paywalled=bool(s.get("audience") and s.get("audience") != "everyone"),
        )
        if post["body"]:
            post["body"] = clean_html(post["body"], post["original_url"], post["publication"])
        posts.append(post)
    # unique slugs (a crosspost and a native post could share one)
    used = set()
    for post in posts:
        base, n = post["slug"], 2
        while post["slug"] in used:
            post["slug"] = f"{base}-{n}"; n += 1
        used.add(post["slug"])
    # newest first, by the date each piece was first published
    return sorted(posts, key=lambda p: p["date"], reverse=True)


# ---------------------------------------------------------------- rendering

E = html.escape


def fmt_date(d):
    return dt.date.fromisoformat(d).strftime("%-d %B %Y") if sys.platform != "win32" else d


def img(url, w):
    """Substack CDN resize for cover images."""
    if not url:
        return ""
    if "substackcdn.com/image/fetch/" in url:
        return url
    return f"https://substackcdn.com/image/fetch/w_{w},c_limit,f_auto,q_auto:good,fl_progressive:steep/{urllib.parse.quote(url, safe='')}"


def page(title, body, *, desc=None, canonical=None, active=None, og_image=None):
    name = CONFIG["name"]
    full_title = f"{title} · {name}" if title != name else name
    desc = desc or CONFIG["tagline"]
    nav = "".join(
        f'<a href="{href}"{" aria-current=page" if key == active else ""}>{label}</a>'
        for key, href, label in [("writing", "/", "Writing"), ("projects", "/projects/", "Projects"), ("about", "/about/", "About")]
    )
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(full_title)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:title" content="{E(title)}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:type" content="website">
{f'<meta property="og:image" content="{E(og_image)}">' if og_image else ''}
{f'<link rel="canonical" href="{E(canonical)}">' if canonical else ''}
<link rel="alternate" type="application/rss+xml" title="{E(CONFIG['substack_name'])}" href="{SUBSTACK}/feed">
<link rel="icon" href="/logo.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400..700;1,400&family=Spectral:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css?v={BUILD_ID}">
</head>
<body>
<header class="site">
  <a class="brand" href="/"><img src="/logo.png" alt="">{E(name)}</a>
  <nav>{nav}</nav>
</header>
<main>
{body}
</main>
<footer class="site">
  <p>© {dt.date.today().year} {E(name)} · Writing mirrored from <a href="{SUBSTACK}">{E(CONFIG['substack_name'])}</a>; crossposts link to their original publication.</p>
</footer>
</body>
</html>
"""


def byline_html(post):
    names = post["bylines"] or [CONFIG["name"]]
    return ", ".join(E(n) for n in names)


def post_card(post):
    label = "" if post["kind"] == "native" else f'<span class="pub">{E(post["publication"])}</span>'
    cover = f'<img src="{E(img(post["cover"], 480))}" alt="" loading="lazy">' if post["cover"] else ""
    others = [n for n in post["bylines"] if n != CONFIG["name"]]
    withs = f' · with {", ".join(E(n) for n in others)}' if others else ""
    return f"""<article class="card">
  <a class="cover" href="/posts/{post['slug']}/" tabindex="-1" aria-hidden="true">{cover}</a>
  <div>
    <p class="meta"><time datetime="{post['date']}">{fmt_date(post['date'])}</time>{label}{withs}</p>
    <h3>{'<span class="star" title="Featured">★</span> ' if post.get('featured') else ''}<a href="/posts/{post['slug']}/">{E(post['title'])}</a></h3>
    {f'<p class="dek">{E(post["subtitle"])}</p>' if post['subtitle'] else ''}
  </div>
</article>"""


def subscribe_box():
    return f"""<section class="subscribe">
  <div>
    <h2>Subscribe to {E(CONFIG['substack_name'])}</h2>
    <p>New essays by email, free. Hosted on Substack.</p>
  </div>
  <form action="{SUBSTACK}/subscribe" method="get" target="_blank">
    <input type="email" name="email" placeholder="you@example.com" aria-label="Email address" required>
    <button type="submit">Subscribe</button>
  </form>
</section>"""


def project_hero(pr):
    href = pr.get("url") or f"/{pr['slug']}/"
    img_src = pr.get("hero_image") or pr.get("image")
    return f"""<section class="hero-project">
  <a class="shot" href="{E(href)}"><img src="{E(img_src)}" alt="{E(pr['title'])}: preview"></a>
  <div class="cap">
    <p class="kicker">Interactive · {E(pr.get('date', ''))}</p>
    <h2><a href="{E(href)}">{E(pr['title'])}</a></h2>
    <p>{E(pr['description'])}</p>
    <p><a class="btn" href="{E(href)}">Explore {E(pr['title'])} →</a> <a class="more" href="/projects/">All projects</a></p>
  </div>
</section>"""


def latest_hero(post):
    """The newest post, shown large under the name and blurb."""
    href = f"/posts/{post['slug']}/"
    cover = f'<a class="shot" href="{href}"><img src="{E(img(post["cover"], 1456))}" alt=""></a>' if post["cover"] else ""
    pub = "" if post["kind"] == "native" else f'<span class="pub">{E(post["publication"])}</span>'
    star = '<span class="star" title="Featured">★</span> ' if post.get("featured") else ""
    return f"""<section class="latest">
  <h2 class="section">Most recent</h2>
  <div class="latest-grid">
  {cover}
  <div>
  <p class="meta"><time datetime="{post['date']}">{fmt_date(post['date'])}</time>{pub}</p>
  <h3>{star}<a href="{href}">{E(post['title'])}</a></h3>
  {f'<p class="dek">{E(post["subtitle"])}</p>' if post['subtitle'] else ''}
  {f'<p class="excerpt">{E(post["excerpt"][:320])}{"…" if len(post["excerpt"]) > 320 else ""}</p>' if post['excerpt'] and post['excerpt'] != post['subtitle'] else ''}
  <p><a class="btn" href="{href}">Read →</a></p>
  </div>
  </div>
</section>"""


def render_home(posts, projects=()):
    """Name and blurb, then the most recent post, subscribe box, and the rest of the writing.
    A project with "home_hero": true is shown after the latest post (none are, by default)."""
    intro = f"""<section class="intro">
  <h1>{E(CONFIG['name'])}</h1>
  <p class="lede">{CONFIG['intro_html']}</p>
</section>"""
    latest, rest = (posts[0], posts[1:]) if posts else (None, [])
    heroes = "".join(project_hero(pr) for pr in projects if pr.get("home_hero"))
    body = intro + (latest_hero(latest) if latest else "") + heroes + subscribe_box() + f"""
<section class="posts">
  <h2 class="section">More writing <span class="count">{len(rest)}</span></h2>
  {''.join(post_card(p) for p in rest)}
</section>"""
    return page(CONFIG["name"], body, active="writing", canonical=CONFIG["site_url"] + "/")


def render_post(post):
    native = post["kind"] == "native"
    cover = f'<figure class="hero"><img src="{E(img(post["cover"], 1456))}" alt=""></figure>' if post["cover"] else ""
    if native:
        origin = f"""<aside class="origin">Originally published on <a href="{E(post['bb_url'])}">{E(CONFIG['substack_name'])}</a>.
  <span class="actions"><a class="btn" href="{E(post['bb_url'])}#comments">Comment on Substack</a>
  <a class="btn ghost" href="{SUBSTACK}/subscribe">Subscribe</a></span></aside>"""
    else:
        origin = f"""<aside class="origin">First published on <strong>{E(post['publication'])}</strong> and crossposted to {E(CONFIG['substack_name'])}.
  <span class="actions"><a class="btn" href="{E(post['original_url'])}">Read on {E(post['publication'])}</a>
  <a class="btn ghost" href="{E(post['bb_url'])}">Comment on Substack</a></span></aside>"""
    if post["body"]:
        content = f'<div class="prose">{post["body"]}</div>'
    else:
        why = "This post is for paid subscribers." if post["paywalled"] else "Full text isn't available here."
        content = f"""<div class="prose"><p>{E(post['excerpt'])}</p></div>
<p class="readon"><em>{why}</em> <a href="{E(post['original_url'])}">Read the full post on {E(post['publication'])} →</a></p>"""
    mins = f" · {max(1, round((post['wordcount'] or 0) / 230))} min read" if post["wordcount"] else ""
    body = f"""<article class="post">
<header>
  <p class="meta"><time datetime="{post['date']}">{fmt_date(post['date'])}</time>{'' if native else f' · <span class="pub">{E(post["publication"])}</span>'}{mins}{' · Featured' if post.get('featured') else ''}</p>
  <h1>{'<span class="star" title="Featured">★</span> ' if post.get('featured') else ''}{E(post['title'])}</h1>
  {f'<p class="dek">{E(post["subtitle"])}</p>' if post['subtitle'] else ''}
  <p class="byline">By {byline_html(post)}</p>
</header>
{cover}
{origin}
{content}
<footer class="post-foot">
  {origin.replace('class="origin"', 'class="origin end"')}
  <p><a href="/">← All writing</a></p>
</footer>
</article>"""
    # Crossposts point search engines at the original publication.
    return page(post["title"], body, desc=post["subtitle"] or post["excerpt"][:200],
                canonical=post["original_url"], active="writing", og_image=post["cover"])


def render_projects(projects):
    cards = []
    for pr in projects:
        thumb = f'<img src="{E(pr["image"])}" alt="" loading="lazy">' if pr.get("image") else ""
        tags = "".join(f"<li>{E(t)}</li>" for t in pr.get("tags", []))
        href = pr.get("url") or f"/{pr['slug']}/"
        cards.append(f"""<article class="project">
  <a class="thumb" href="{E(href)}">{thumb}</a>
  <div>
    <p class="meta">{E(pr.get('date', ''))}</p>
    <h3><a href="{E(href)}">{E(pr['title'])}</a></h3>
    <p>{E(pr['description'])}</p>
    {f'<ul class="tags">{tags}</ul>' if tags else ''}
    <p><a class="btn" href="{E(href)}">Open →</a></p>
  </div>
</article>""")
    body = f"""<section class="intro small">
  <h1>Projects</h1>
  <p class="lede">Interactive microsites and data projects.</p>
</section>
<section class="projects">{''.join(cards)}</section>"""
    return page("Projects", body, active="projects", canonical=CONFIG["site_url"] + "/projects/")


def render_about():
    body = f"""<section class="intro small">
  <h1>About</h1>
</section>
<div class="prose about">{CONFIG['about_html']}</div>"""
    return page("About", body, active="about", canonical=CONFIG["site_url"] + "/about/")


def write(rel, text):
    path = DIST / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)


def main():
    global OFFLINE
    ap = argparse.ArgumentParser()
    ap.add_argument("--offline", action="store_true", help="use data/substack/ instead of fetching")
    OFFLINE = ap.parse_args().offline

    print("fetching posts…")
    posts = build_posts()
    if not posts:  # never publish an empty site
        sys.exit("no posts found (Substack unreachable and no snapshot); not building")
    projects = json.loads((ROOT / "projects.json").read_text())

    if DIST.exists():
        shutil.rmtree(DIST)
    shutil.copytree(ROOT / "static", DIST)

    write("index.html", render_home(posts, projects))
    for post in posts:
        write(f"posts/{post['slug']}/index.html", render_post(post))
    write("projects/index.html", render_projects(projects))
    write("about/index.html", render_about())
    write("404.html", page("Not found", '<section class="intro small"><h1>Not found</h1><p class="lede"><a href="/">Back to the home page</a></p></section>'))
    if CONFIG.get("cname"):
        write("CNAME", CONFIG["cname"] + "\n")

    for pr in projects:
        if pr.get("source"):
            src = (ROOT / pr["source"]).resolve()
            if not src.is_dir():
                sys.exit(f"project {pr['slug']}: source folder {src} missing")
            shutil.copytree(src, DIST / pr["slug"])

    urls = ["/", "/projects/", "/about/"] + [f"/posts/{p['slug']}/" for p in posts] + [f"/{p['slug']}/" for p in projects if p.get("source")]
    write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
          + "".join(f"  <url><loc>{CONFIG['site_url']}{u}</loc></url>\n" for u in urls) + "</urlset>\n")
    (DIST / "posts.json").write_text(json.dumps(
        [{k: p[k] for k in ("slug", "kind", "publication", "title", "date", "original_url", "bb_url", "featured")} | {"full_text": bool(p["body"])}
         for p in posts], indent=1))

    n = sum(p["kind"] == "native" for p in posts)
    print(f"built {len(posts)} posts ({n} native, {len(posts) - n} crossposts), {len(projects)} projects → {DIST}")
    print(f"  featured: {sum(p['featured'] for p in posts)}")
    for p in posts:
        flag = "full text" if p["body"] else ("PAYWALLED: excerpt only" if p["paywalled"] else "excerpt only")
        print(f"  {p['date']}  {p['kind']:9}  {p['publication'][:14]:14}  {flag:24} {p['title']}")


if __name__ == "__main__":
    main()
