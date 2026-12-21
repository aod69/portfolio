#!/usr/bin/env python3
"""Assemble PowerDocu Viewer : script autonome, version web du site et archive à télécharger.

    python tools/powerdocu-viewer/build.py
"""
import base64
import json
import shutil
import zipfile
from pathlib import Path

VERSION = "3.0.0"
HOME_URL = "https://elhadj-diallo.pages.dev/outils/powerdocu/"

HERE = Path(__file__).resolve().parent
SRC = HERE / "src"
DIST = HERE / "dist"
SITE = HERE.parent.parent
WEB = SITE / "public" / "outils" / "powerdocu"
DOWNLOADS = SITE / "public" / "downloads"


def read(name: str) -> str:
    return (SRC / name).read_text(encoding="utf-8")


def common(text: str) -> str:
    return text.replace("__VERSION__", VERSION).replace("__HOME_URL__", HOME_URL)


def b64(text: str) -> str:
    return base64.b64encode(text.encode("utf-8")).decode("ascii")


def main() -> None:
    viewer = common(read("viewer.html").replace("/*__SOLUTION_JS__*/", read("solution.js")))
    cli_viewer = viewer.replace("__YAML_SRC__", "")
    theme = read("theme.css")
    page = read("page.js")

    # 1. Script autonome
    DIST.mkdir(exist_ok=True)
    cli = (common(read("cli.py"))
           .replace("__VIEWER_B64__", b64(cli_viewer))
           .replace("__THEME_B64__", b64(theme))
           .replace("__PAGE_B64__", b64(page)))
    (DIST / "powerdocu_viewer.py").write_text(cli, encoding="utf-8")
    (DIST / "GenererViewer.bat").write_text(common(read("GenererViewer.bat")).replace("\n", "\r\n"), encoding="utf-8", newline="")
    (DIST / "README.md").write_text(common(read("README.md")), encoding="utf-8")

    # 2. Version web (dépôt d'un ZIP dans le navigateur)
    WEB.mkdir(parents=True, exist_ok=True)
    js = lambda s: json.dumps(s, ensure_ascii=False).replace("</", "<\\/")  # noqa: E731
    web = (viewer.replace("__THEME_CSS_JSON__", js(theme))
           .replace("__PAGE_JS_JSON__", js(page))
           .replace("__JSZIP_SRC__", "jszip.min.js")
           .replace("__YAML_SRC__", "js-yaml.min.js")
           .replace("__ROBOTS__", "index, follow")
           .replace("__TITLE__", "PowerDocu Viewer — documentation Power Platform navigable")
           .replace("__BOOT__", "null"))
    (WEB / "index.html").write_text(web, encoding="utf-8")
    shutil.copy(SITE / "node_modules" / "jszip" / "dist" / "jszip.min.js", WEB / "jszip.min.js")
    shutil.copy(SITE / "node_modules" / "js-yaml" / "dist" / "js-yaml.min.js", WEB / "js-yaml.min.js")

    # 3. Archive à télécharger
    DOWNLOADS.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(DOWNLOADS / "powerdocu-viewer.zip", "w", zipfile.ZIP_DEFLATED) as z:
        for name in ("powerdocu_viewer.py", "GenererViewer.bat", "README.md"):
            z.write(DIST / name, f"PowerDocu-Viewer/{name}")
    print(f"PowerDocu Viewer {VERSION} : dist/, public/outils/powerdocu/, public/downloads/powerdocu-viewer.zip")


if __name__ == "__main__":
    main()
