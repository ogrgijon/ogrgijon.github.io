#!/usr/bin/env python3
"""Check that every page with a translation_url points to a real page that links back.

Usage: python scripts/check-translations.py   (exit code 1 if problems are found)
"""
import re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP = {"_site", "production", "vendor", "node_modules", ".git", ".github", ".jekyll-cache", "scripts"}
FM = re.compile(r"\A---\r?\n(.*?)\r?\n---", re.S)

def front_matter(text):
    m = FM.match(text)
    data = {}
    if m:
        for line in m.group(1).splitlines():
            k, sep, v = line.partition(":")
            if sep and not line.startswith((" ", "\t", "-")):
                data[k.strip()] = v.strip().strip("\"'")
    return data

def norm(url):
    url = url.strip()
    if not url.startswith("/"):
        url = "/" + url
    return url if url.endswith(("/", ".html", ".xml")) else url + "/"

def url_of(path, fm):
    if "permalink" in fm:
        return norm(fm["permalink"])
    rel = path.relative_to(ROOT).as_posix()
    if rel.startswith("_posts/"):
        m = re.match(r"_posts/(\d{4})-(\d{2})-(\d{2})-(.+)\.(md|html)$", rel)
        # default pattern from _config.yml: /journal/:year/:month/:day/:title/
        return norm(f"/journal/{m[1]}/{m[2]}/{m[3]}/{m[4]}") if m else None
    rel = re.sub(r"\.(md|html)$", "", rel)
    rel = re.sub(r"(^|/)index$", "", rel)
    return norm(rel)

pages = {}
for p in ROOT.rglob("*"):
    if p.suffix not in (".md", ".html") or p.name == "README.md":
        continue
    if SKIP & set(p.relative_to(ROOT).parts) or p.parts[-2:-1] == ("_includes",):
        continue
    fm = front_matter(p.read_text(encoding="utf-8"))
    if not fm:
        continue
    pages[p] = fm

by_url = {}
for p, fm in pages.items():
    u = url_of(p, fm)
    if u:
        by_url[u] = (p, fm)

errors, warnings = [], []
for p, fm in sorted(pages.items()):
    rel = p.relative_to(ROOT).as_posix()
    if rel.startswith(("_includes", "_layouts")):
        continue
    me = url_of(p, fm)
    t = fm.get("translation_url")
    if fm.get("sitemap") == "false":
        continue  # utility pages such as 404.html are bilingual by design
    is_content = rel.startswith(("_posts/", "projects/", "tools/", "reading/", "tradition/", "pages/")) or "kicker" in fm
    if not t:
        if fm.get("sitemap") == "false":
            continue  # utility pages such as 404.html are bilingual by design
        if is_content and fm.get("layout") in ("page", "article"):
            warnings.append(f"{rel}: no translation_url")
        continue
    target = by_url.get(norm(t))
    if not target:
        errors.append(f"{rel}: translation_url {t} matches no page")
        continue
    tp, tfm = target
    if tfm.get("lang") == fm.get("lang"):
        errors.append(f"{rel}: translation {t} has the same lang ({fm.get('lang')})")
    back = tfm.get("translation_url")
    if me and me != "/" and (not back or norm(back) != me):
        errors.append(f"{rel}: {t} does not link back (its translation_url: {back})")

for w in warnings: print("WARN ", w)
for e in errors: print("ERROR", e)
print(f"\n{len(pages)} pages checked, {len(errors)} errors, {len(warnings)} warnings")
sys.exit(1 if errors else 0)
