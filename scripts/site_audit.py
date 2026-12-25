#!/usr/bin/env python3
"""Dependency-free checks for this static GitHub Pages site."""

from __future__ import annotations

from collections import Counter
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlparse
from xml.etree import ElementTree

# Pass a directory to audit an assembled copy (for example _site) instead of the repository.
ROOT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
ORIGIN = "https://koshijpn.github.io"
IGNORED_DIRS = {".git", "node_modules", "vendor", "_site", "skills", "review"}
REQUIRED_SOCIAL = {"og:title", "og:description", "og:url", "og:image", "twitter:card"}
ADSENSE_SELLER_ID = "f08c47fec0942fa0"
PUBLIC_TEXT_SUFFIXES = {".html", ".js", ".json", ".xml", ".txt", ".css", ".webmanifest", ".svg"}
# Generic patterns only: naming a confidential item here would itself disclose it.
PRIVATE_PATTERNS = {
    "local file path": re.compile(r"file://|/Users/[A-Za-z0-9._-]+/|/home/[a-z][a-z0-9_-]*/"),
    "GitHub token": re.compile(r"\bgh[pousr]_[A-Za-z0-9]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}"),
    "API key": re.compile(r"\bAIza[0-9A-Za-z_-]{30,}|\bsk-[A-Za-z0-9_-]{20,}|\bntn_[A-Za-z0-9]{20,}|\bAKIA[0-9A-Z]{16}\b"),
    "private key": re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
    "email address": re.compile(r"\b[A-Za-z0-9._%+-]+@(?:gmail|yahoo|icloud|outlook|hotmail)\.[a-z.]{2,}"),
    "commit hash shown as evidence": re.compile(r"<(?:code|span)>[0-9a-f]{7,40}</(?:code|span)>"),
    "fee amount": re.compile(r"[¥￥]\s?\d"),
    "Notion page link": re.compile(r"notion\.(?:so|com)/(?:p/)?[^\s\"']*[0-9a-f]{32}"),
}


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.title_count = 0
        self.h1_count = 0
        self.html_lang = ""
        self.metas: list[dict[str, str]] = []
        self.links: list[dict[str, str]] = []
        self.anchors: list[dict[str, str]] = []
        self.anchor_refs: list[str] = []
        self.refs: list[str] = []
        self.ids: list[str] = []
        self.images: list[dict[str, str]] = []
        self.iframes: list[dict[str, str]] = []
        self.scripts: list[dict[str, str]] = []
        self.headings: list[int] = []
        self.json_ld: list[str] = []
        self._in_json_ld = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        data = {key: value or "" for key, value in attrs}
        if data.get("id"):
            self.ids.append(data["id"])
        if re.fullmatch(r"h[1-6]", tag):
            self.headings.append(int(tag[1]))
        if tag == "html":
            self.html_lang = data.get("lang", "")
        elif tag == "title":
            self.title_count += 1
        elif tag == "h1":
            self.h1_count += 1
        elif tag == "meta":
            self.metas.append(data)
        elif tag == "link":
            self.links.append(data)
            if data.get("href"):
                self.refs.append(data["href"])
        elif tag == "script":
            self.scripts.append(data)
            if data.get("type") == "application/ld+json":
                self._in_json_ld = True
                self.json_ld.append("")
            if data.get("src"):
                self.refs.append(data["src"])
        elif tag == "img":
            self.images.append(data)
            if data.get("src"):
                self.refs.append(data["src"])
        elif tag == "iframe":
            self.iframes.append(data)
            if data.get("src"):
                self.refs.append(data["src"])
        elif tag in {"a", "source", "video"}:
            if tag == "a":
                self.anchors.append(data)
            for attribute in ("href", "src", "poster"):
                if data.get(attribute):
                    self.refs.append(data[attribute])
                    if tag == "a" and attribute == "href":
                        self.anchor_refs.append(data[attribute])

    def handle_data(self, data: str) -> None:
        if self._in_json_ld:
            self.json_ld[-1] += data

    def handle_endtag(self, tag: str) -> None:
        if tag == "script":
            self._in_json_ld = False


def public_url(path: Path) -> str:
    relative = path.relative_to(ROOT).as_posix()
    if relative == "index.html":
        return f"{ORIGIN}/"
    if relative.endswith("/index.html"):
        return f"{ORIGIN}/{relative[:-10]}"
    return f"{ORIGIN}/{relative}"


def resolve_local(page: Path, reference: str) -> Path | None:
    parsed = urlparse(reference)
    if parsed.scheme in {"mailto", "tel", "data", "javascript"} or reference.startswith("#"):
        return None
    if parsed.netloc and parsed.netloc != urlparse(ORIGIN).netloc:
        return None
    raw_path = unquote(parsed.path)
    if parsed.netloc or raw_path.startswith("/"):
        candidate = ROOT / raw_path.lstrip("/")
    else:
        candidate = page.parent / raw_path
    candidate = candidate.resolve()
    if candidate.is_dir():
        candidate /= "index.html"
    elif not candidate.suffix and not candidate.exists():
        candidate /= "index.html"
    return candidate


def main() -> int:
    errors: list[str] = []
    indexable: set[str] = set()
    parsed_pages: dict[Path, PageParser] = {}
    indexable_paths: set[Path] = set()
    descriptions: dict[str, str] = {}
    pages = sorted(
        path for path in ROOT.rglob("*.html")
        if not any(part in IGNORED_DIRS for part in path.relative_to(ROOT).parts)
    )

    for page in pages:
        parser = PageParser()
        parser.feed(page.read_text(encoding="utf-8"))
        parsed_pages[page.resolve()] = parser
        label = page.relative_to(ROOT).as_posix()
        meta = {(item.get("name") or item.get("property", "")).lower(): item.get("content", "") for item in parser.metas}
        canonical = next((item.get("href", "") for item in parser.links if "canonical" in item.get("rel", "").split()), "")
        robots = meta.get("robots", "index,follow").lower()
        noindex = "noindex" in robots

        if parser.title_count != 1:
            errors.append(f"{label}: expected one title, found {parser.title_count}")
        if parser.h1_count != 1:
            errors.append(f"{label}: expected one H1, found {parser.h1_count}")
        if not parser.html_lang:
            errors.append(f"{label}: missing html lang")
        for image in parser.images:
            if "alt" not in image:
                errors.append(f"{label}: image missing alt: {image.get('src', '')}")
        for iframe in parser.iframes:
            if not iframe.get("title"):
                errors.append(f"{label}: iframe missing title: {iframe.get('src', '')}")

        duplicate_ids = sorted(item for item, count in Counter(parser.ids).items() if count > 1)
        for duplicate_id in duplicate_ids:
            errors.append(f"{label}: duplicate id: {duplicate_id}")

        for anchor in parser.anchors:
            if anchor.get("target", "").lower() != "_blank":
                continue
            rel = {item.lower() for item in anchor.get("rel", "").split()}
            if not {"noopener", "noreferrer"}.issubset(rel):
                errors.append(f"{label}: target=_blank link missing noopener noreferrer: {anchor.get('href', '')}")

        if "main-content" not in parser.ids:
            errors.append(f"{label}: missing id=main-content")
        if "#main-content" not in parser.anchor_refs:
            errors.append(f"{label}: missing skip link")
        for previous, current in zip(parser.headings, parser.headings[1:]):
            if current > previous + 1:
                errors.append(f"{label}: heading level jumps from h{previous} to h{current}")
        for block in parser.json_ld:
            try:
                json.loads(block)
            except json.JSONDecodeError as error:
                errors.append(f"{label}: invalid JSON-LD: {error}")

        if not noindex:
            title_key = meta.get("description", "")
            if title_key and title_key in descriptions:
                errors.append(f"{label}: description duplicates {descriptions[title_key]}")
            descriptions[title_key] = label
            indexable.add(public_url(page))
            indexable_paths.add(page.resolve())
            if not meta.get("description"):
                errors.append(f"{label}: missing meta description")
            if canonical != public_url(page):
                errors.append(f"{label}: canonical mismatch ({canonical or 'missing'})")
            missing_social = sorted(key for key in REQUIRED_SOCIAL if not meta.get(key))
            if missing_social:
                errors.append(f"{label}: missing social metadata: {', '.join(missing_social)}")
            if not any("icon" in item.get("rel", "").split() for item in parser.links):
                errors.append(f"{label}: missing favicon")

        for reference in parser.refs:
            target = resolve_local(page, reference)
            if target is not None and ROOT not in target.parents and target != ROOT:
                errors.append(f"{label}: local reference escapes site root: {reference}")
            elif target is not None and not target.exists():
                errors.append(f"{label}: broken local reference: {reference}")

    for path in sorted(ROOT.rglob("*")):
        relative = path.relative_to(ROOT)
        if not path.is_file() or path.suffix not in PUBLIC_TEXT_SUFFIXES:
            continue
        if any(part in IGNORED_DIRS or part.startswith(".") for part in relative.parts):
            continue
        if relative.as_posix() == "data/portfolio-repository-ledger.json":
            continue  # Local-only file, ignored by Git and never assembled.
        text = path.read_text(encoding="utf-8", errors="replace")
        for name, pattern in PRIVATE_PATTERNS.items():
            if pattern.search(text):
                errors.append(f"{relative.as_posix()}: possible private information ({name})")

    # Only approved projects may have a page or an inventory entry.
    source = (ROOT / "js/projects.js").read_text(encoding="utf-8")
    block = re.search(r"const caseStudyPaths = \{(.*?)\};", source, re.S)
    approved_pages = set(re.findall(r"\./projects/([\w-]+)/", block.group(1))) if block else set()
    for directory in sorted((ROOT / "projects").iterdir()):
        if directory.is_dir() and directory.name not in approved_pages:
            errors.append(f"projects/{directory.name}: page exists for a project that is not in the approved list")
    for script in ("js/projects.js", "js/github.js"):
        if "filter(isApprovedRepository)" not in (ROOT / script).read_text(encoding="utf-8"):
            errors.append(f"{script}: GitHub API results are not filtered by the approved list")

    inventory = json.loads((ROOT / "data/project-inventory.json").read_text(encoding="utf-8"))
    for project in inventory["projects"]:
        if not project.get("repository") and "github.com" in json.dumps(project):
            errors.append(f"project-inventory.json: private project exposes a repository: {project['id']}")

    incoming: dict[Path, set[Path]] = {page: set() for page in indexable_paths}
    outgoing: dict[Path, set[Path]] = {page: set() for page in indexable_paths}
    for source in indexable_paths:
        for reference in parsed_pages[source].anchor_refs:
            target = resolve_local(source, reference)
            if target is not None:
                target = target.resolve()
            if target in indexable_paths and target != source:
                outgoing[source].add(target)
                incoming[target].add(source)

    for source, parser in parsed_pages.items():
        for reference in parser.anchor_refs:
            fragment = unquote(urlparse(reference).fragment)
            if not fragment:
                continue
            target = source if reference.startswith("#") else resolve_local(source, reference)
            if target is None:
                continue
            target = target.resolve()
            target_parser = parsed_pages.get(target)
            if target_parser is not None and fragment not in target_parser.ids:
                label = source.relative_to(ROOT).as_posix()
                errors.append(f"{label}: broken fragment reference: {reference}")

    home = (ROOT / "index.html").resolve()
    orphan_pages = sorted(page for page, sources in incoming.items() if page != home and not sources)
    for page in orphan_pages:
        errors.append(f"{page.relative_to(ROOT).as_posix()}: orphan indexable page (no incoming internal links)")

    reachable = {home}
    pending = [home]
    while pending:
        source = pending.pop()
        for target in outgoing.get(source, set()):
            if target not in reachable:
                reachable.add(target)
                pending.append(target)
    for page in sorted(indexable_paths - reachable):
        errors.append(f"{page.relative_to(ROOT).as_posix()}: indexable page is not reachable from Home")

    sitemap = ElementTree.parse(ROOT / "sitemap.xml")
    namespace = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    sitemap_urls = {element.text.strip() for element in sitemap.findall("sm:url/sm:loc", namespace) if element.text}
    if sitemap_urls != indexable:
        for missing in sorted(indexable - sitemap_urls):
            errors.append(f"sitemap.xml: missing indexable URL: {missing}")
        for extra in sorted(sitemap_urls - indexable):
            errors.append(f"sitemap.xml: non-indexable or missing URL: {extra}")

    robots = (ROOT / "robots.txt").read_text(encoding="utf-8")
    expected_sitemap = f"Sitemap: {ORIGIN}/sitemap.xml"
    if expected_sitemap not in robots:
        errors.append(f"robots.txt: missing {expected_sitemap}")

    publisher_ids = {
        source.split("ca-pub-", 1)[1].split('"', 1)[0]
        for page in pages
        for source in (script.get("src", "") for script in parsed_pages[page.resolve()].scripts)
        if "pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-" in source
    }
    if len(publisher_ids) != 1:
        errors.append(f"AdSense: expected one publisher ID, found {sorted(publisher_ids)}")
    else:
        publisher_id = next(iter(publisher_ids))
        expected_ads = f"google.com, pub-{publisher_id}, DIRECT, {ADSENSE_SELLER_ID}"
        ads_path = ROOT / "ads.txt"
        if not ads_path.is_file():
            errors.append("ads.txt: missing from site root")
        elif ads_path.read_text(encoding="utf-8").strip() != expected_ads:
            errors.append("ads.txt: publisher record does not match the AdSense loader")

    if errors:
        print("Site audit failed:", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1
    print(f"Site audit passed: {len(pages)} HTML files, {len(indexable)} indexable URLs.")
    print("Orphan pages: 0")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
