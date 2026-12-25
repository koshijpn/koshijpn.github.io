#!/usr/bin/env python3
"""Copy only the public files into _site for GitHub Pages.

Internal documents and scripts stay in the repository but are not served.
An unclassified top-level file stops the build, so nothing is published by accident.
Media and scripts that no page refers to are left out as well.
"""

from __future__ import annotations

import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT / "_site"
PUBLIC_DIRS = {"articles", "case-study", "contact", "css", "data", "development-notes", "img", "js", "movie", "now", "projects", "sns-logo", "uses"}
PUBLIC_SUFFIXES = {".html", ".xml", ".txt", ".png", ".ico", ".svg", ".webmanifest"}
INTERNAL = {".github", ".gitignore", "scripts"}
INTERNAL_SUFFIXES = {".md"}
MEDIA_DIRS = {"img", "movie", "sns-logo"}
REFERENCED_ONLY = MEDIA_DIRS | {"js"}
TEXT_SUFFIXES = {".html", ".js", ".css", ".xml", ".json", ".webmanifest"}


def main() -> int:
    tracked = subprocess.run(["git", "ls-files", "-z"], cwd=ROOT, check=True, capture_output=True, text=True).stdout.split("\0")
    if OUTPUT.exists() and any(OUTPUT.iterdir()) and not (OUTPUT / ".nojekyll").exists():
        print(f"{OUTPUT} is not a previous build. Choose an empty directory.", file=sys.stderr)
        return 1
    shutil.rmtree(OUTPUT, ignore_errors=True)
    copied, unknown, unused = 0, [], 0
    text = "\n".join(
        (ROOT / name).read_text(encoding="utf-8")
        for name in filter(None, tracked)
        if Path(name).suffix in TEXT_SUFFIXES and Path(name).parts[0] not in INTERNAL | MEDIA_DIRS
    )
    for name in filter(None, tracked):
        path = Path(name)
        top = path.parts[0]
        if path.name == ".DS_Store" or top in INTERNAL or path.suffix in INTERNAL_SUFFIXES:
            continue
        if top in REFERENCED_ONLY and name not in text:
            unused += 1
            continue
        if top in {".nojekyll", ".well-known"} or top in PUBLIC_DIRS or (len(path.parts) == 1 and path.suffix in PUBLIC_SUFFIXES):
            target = OUTPUT / path
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(ROOT / path, target)
            copied += 1
        else:
            unknown.append(name)
    if unknown:
        print("Unclassified files. Add them to PUBLIC_* or INTERNAL_* first:\n- " + "\n- ".join(unknown), file=sys.stderr)
        return 1
    print(f"Assembled {copied} public files into {OUTPUT.name}/. Skipped {unused} unused files.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
