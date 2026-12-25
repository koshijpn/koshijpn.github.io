#!/usr/bin/env python3
"""Local browser checks for the assembled site. Requires: playwright (Chromium).

Usage: python3 scripts/assemble_site.py && python3 scripts/browser_check.py [site_dir] [screenshot_dir] [shard/total]
Shards such as 1/4 can run at the same time; the interaction checks run in shard 1.
All third-party requests are stubbed, so no analytics or GitHub traffic is created.
"""

from __future__ import annotations

import json
import re
import sys
import threading
from collections import Counter
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

SITE = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / "_site"
LANGUAGES = ["ja", "en", "zh-TW", "zh-CN", "ko", "th", "vi", "es"]
EIGHT = {"/", "/projects.html", "/profile.html", "/contact/"}
WIDTHS = [(320, 640), (375, 812), (768, 1024), (1280, 800)]
def repo(name: str) -> dict:
    return {"name": name, "private": False, "fork": False, "stargazers_count": 0, "forks_count": 0, "language": "JavaScript", "topics": ["unapproved-topic"], "html_url": f"https://github.com/koshijpn/{name}", "homepage": None, "description": "unapproved-description", "pushed_at": "2026-12-01T00:00:00Z"}


REPOS = [repo("unapproved-sample"), repo("next-jobs-frontend"), repo("koshijpn.github.io")]

PROBE = r"""
() => {
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const kana = /[\u3041-\u3096\u30a1-\u30fa]/;
  const japanese = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const p = walker.currentNode.parentElement;
    if (!p || p.closest('script,noscript,style,select,[data-original-article]') || p.closest('[lang]')?.lang === 'ja' && document.documentElement.lang !== 'ja') continue;
    const text = walker.currentNode.nodeValue.trim();
    if (kana.test(text)) japanese.push(text);
  }
  document.querySelectorAll('[aria-label],[alt],[placeholder]').forEach((el) => ['aria-label', 'alt', 'placeholder'].forEach((a) => { const v = el.getAttribute(a); if (v && kana.test(v) && !el.closest('[data-original-article]')) japanese.push(`@${a}: ${v}`); }));
  const rgb = (v) => { const m = v.match(/[\d.]+/g)?.map(Number); return m ? [m[0], m[1], m[2], m[3] ?? 1] : [0, 0, 0, 0]; };
  const lum = (c) => { const f = c.slice(0, 3).map((x) => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  const bg = (el) => { for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c[3] > .9) return c; } return [255, 255, 255, 1]; };
  const contrast = [];
  document.querySelectorAll('p,li,dt,dd,a,span,h1,h2,h3,label,button,time').forEach((el) => {
    if (!visible(el) || el.closest('.hero,.site-header:not(.scrolled),.menu-button,[aria-hidden="true"],.skip-link,.back-to-top,[disabled]') || ![...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())) return;
    const s = getComputedStyle(el); const a = lum(rgb(s.color)), b = lum(bg(el)); const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    const large = parseFloat(s.fontSize) >= 24 || parseFloat(s.fontSize) >= 18.6 && +s.fontWeight >= 700;
    if (ratio < (large ? 3 : 4.5)) contrast.push(`${ratio.toFixed(1)} ${el.tagName}.${el.className} ${el.textContent.trim().slice(0, 30)}`);
  });
  const unnamed = [...document.querySelectorAll('a[href],button,select,input:not([type=hidden]),textarea')].filter((el) => !(el.textContent.trim() || el.getAttribute('aria-label') || el.labels?.length || el.querySelector('img[alt]:not([alt=""])'))).map((el) => el.outerHTML.slice(0, 90));
  const small = [...document.querySelectorAll('a.button,button,select,.project-links a,.site-nav a,footer a,.text-link')].filter((el) => visible(el) && el.getBoundingClientRect().height < 43.5).map((el) => `${Math.round(el.getBoundingClientRect().height)} ${el.className || el.tagName} ${el.textContent.trim().slice(0, 24)}`);
  const wide = document.documentElement.scrollWidth > innerWidth + 1 ? [...document.querySelectorAll('body *')].filter((el) => el.getBoundingClientRect().right > innerWidth + 1 && !el.closest('pre,.site-nav')).slice(0, 4).map((el) => `${el.tagName}.${el.className}`) : null;
  const empty = [...document.querySelectorAll('.career-copy,[data-career-2026],main [data-i18n],[data-contact-copy]')].filter((el) => !el.textContent.trim()).map((el) => el.outerHTML.slice(0, 90));
  return { empty, lang: document.documentElement.lang, japanese: [...new Set(japanese)], contrast: [...new Set(contrast)], unnamed, small: [...new Set(small)], wide, rawKeys: document.querySelector('[data-original-article]') ? [] : document.body.innerText.match(/\b(?:project|status|section|hero|evidence|focus|studies|latest|footer|contact|github|career|commercial|details)\.(?!io\b)[a-zA-Z0-9]+\b/g) || [] };
}
"""


def main() -> int:
    shots = Path(sys.argv[2]) if len(sys.argv) > 2 else None
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(type("Quiet", (SimpleHTTPRequestHandler,), {"log_message": lambda *_: None}), directory=str(SITE)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}"
    paths = sorted("/" + p.relative_to(SITE).as_posix().replace("index.html", "") for p in SITE.rglob("*.html"))
    shard, total = map(int, sys.argv[3].split("/")) if len(sys.argv) > 3 else (1, 1)
    paths = paths[shard - 1 :: total]
    problems: Counter[str] = Counter()
    checked = 0

    with sync_playwright() as pw:
        browser = pw.chromium.launch()

        def visit(path: str, language: str, size: tuple[int, int], api: str = "ok"):
            nonlocal checked
            checked += 1
            context = browser.new_context(viewport={"width": size[0], "height": size[1]}, locale="en-US", timezone_id="UTC")
            page = context.new_page()
            third: Counter[str] = Counter()
            errors: list[str] = []

            def route(r):
                url = r.request.url
                if url.startswith(base):
                    return r.continue_()
                third[re.sub(r"[?].*", "", url) + ("?id=" + re.search(r"id=([\w-]+)", url)[1] if "id=" in url else "")] += 1
                if "api.github.com" in url:
                    if api == "down":
                        return r.abort()
                    return r.fulfill(status=200 if api == "ok" else 403, content_type="application/json", headers={"access-control-allow-origin": "*"}, body=json.dumps(REPOS if "/repos?" in url else [{"commit": {"committer": {"date": "2026-12-01T00:00:00Z"}}}]))
                if "koshijpn.com" in url:
                    return r.fulfill(status=503, headers={"access-control-allow-origin": "*"}, body="")
                return r.fulfill(status=200, content_type="text/css" if "fonts" in url else "application/javascript", body="")

            context.route("**/*", route)
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: errors.append(f"pageerror {e}"))
            page.goto(f"{base}{path}?lang={language}", wait_until="networkidle")
            page.wait_for_timeout(60)
            return context, page, page.evaluate(PROBE), third, errors

        for path in paths:
            for language in LANGUAGES:
                context, page, r, third, errors = visit(path, language, (375, 812))
                expected = language if path in EIGHT else {"ja": "ja", "en": "en", "zh-TW": "zh-TW", "zh-CN": "zh-TW"}.get(language, "en")
                if r["lang"] != expected:
                    problems[f"{path} [{language}] html lang is {r['lang']}, expected {expected}"] += 1
                if language != "ja":
                    for text in r["japanese"]:
                        problems[f"{path} [{expected}] untranslated: {text[:90]}"] += 1
                for item in r["empty"]:
                    problems[f"{path} [{language}] empty text: {item}"] += 1
                for key in r["rawKeys"]:
                    problems[f"{path} [{language}] raw key shown: {key}"] += 1
                if r["wide"]:
                    problems[f"{path} [{language}] horizontal overflow at 375px: {r['wide']}"] += 1
                for tag in ("gtm.js?id=GTM-T6BQ47G3", "gtag/js?id=G-ZKZNCJZ6DF", "clarity.ms/tag/xy6zsg56uc"):
                    count = sum(n for url, n in third.items() if tag in url)
                    if count != 1:
                        problems[f"{path} [{language}] {tag} loaded {count} times"] += 1
                for text in errors:
                    if "503" not in text:
                        problems[f"{path} console: {text[:200]}"] += 1
                if language == "ja":
                    for kind in ("contrast", "unnamed", "small"):
                        for item in r[kind]:
                            problems[f"{path} {kind}: {item}"] += 1
                context.close()
            for size in WIDTHS:
                context, page, r, _, _ = visit(path, "ja", size)
                if r["wide"]:
                    problems[f"{path} overflow at {size[0]}px: {r['wide']}"] += 1
                if shots and size[0] in (375, 1280):
                    page.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager')")
                    page.evaluate("Promise.all([...document.images].map(i => i.decode().catch(() => null)))")
                    shots.mkdir(parents=True, exist_ok=True)
                    page.screenshot(path=str(shots / f"{path.strip('/').replace('/', '_') or 'home'}-{size[0]}.png"), full_page=True)
                context.close()

        for api in ("down", "limited") if shard == 1 else ():
            context, page, _, _, errors = visit("/", "en", (1280, 800), api)
            if page.locator("#featured-project-grid .project-card").count() < 4 :
                problems[f"API {api}: curated cards disappeared"] += 1
            if "temporarily unavailable" not in page.locator("#github-metrics").inner_text() or page.locator("#github-metrics a").count() != 1:
                problems[f"API {api}: dashboard fallback missing"] += 1
            if any("pageerror" in e for e in errors):
                problems[f"API {api}: uncaught error"] += 1
            context.close()
            context, page, _, _, _ = visit("/projects.html", "ja", (1280, 800), api)
            if page.locator("#other-project-grid .project-card").count() < 1:
                problems[f"API {api}: public project fallback missing"] += 1
            context.close()

        for path in ("/", "/projects.html") if shard == 1 else ():
            context, page, _, _, _ = visit(path, "ja", (1280, 800))
            if "unapproved" in page.content():
                problems[f"{path}: an unapproved GitHub repository was shown"] += 1
            context.close()

        if shard == 1:
            context, page, _, _, _ = visit("/", "ja", (375, 812))
            page.locator(".menu-button").click()
            if page.locator(".menu-button").get_attribute("aria-expanded") != "true":
                problems["mobile menu does not open"] += 1
            page.select_option("#language-select", "ko")
            if page.evaluate("document.documentElement.lang") != "ko" or page.evaluate("localStorage.getItem('koshi.preferredLocale')") != "ko":
                problems["language choice is not applied or stored"] += 1
            page.keyboard.press("Escape")
            if page.locator(".menu-button").get_attribute("aria-expanded") != "false":
                problems["Escape does not close the mobile menu"] += 1
            context.close()

            context, page, _, _, _ = visit("/contact/", "ja", (375, 812))
            page.wait_for_timeout(200)
            if page.locator('button[type="submit"]').is_enabled() or page.locator("#message").is_enabled():
                problems["contact form stays usable while the service is down"] += 1
            if page.locator("[data-contact-form]").is_visible() or not page.locator("[data-form-paused]").is_visible():
                problems["paused contact form is still shown"] += 1
            if "linkedin.com/in/" not in (page.locator("main a.button").first.get_attribute("href") or ""):
                problems["LinkedIn is not the first contact option"] += 1
            context.close()
        browser.close()
    server.shutdown()

    print(f"{len(paths)} pages, {checked} page loads, {len(problems)} problems")
    for text, count in sorted(problems.items()):
        print(f"- {text}" + (f" (x{count})" if count > 1 else ""))
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
