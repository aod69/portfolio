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
    cli_viewer = viewer.replace("__YAML_SRC__", "").replace("__META__", "")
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
           .replace("__META__", "<!--meta:start-->\n<meta name=\"description\" content=\"Outil gratuit pour consultants et développeurs : générez la documentation d'une solution Power Platform (Power Apps, Power Automate, Dataverse) avec diagrammes et contrôle qualité. Export Word, PDF ou HTML. Rien n'est envoyé sur internet.\">\n<link rel=\"canonical\" href=\"https://elhadj-diallo.pages.dev/outils/powerdocu/\">\n<meta property=\"og:type\" content=\"website\">\n<meta property=\"og:site_name\" content=\"Elhadj Diallo — Consultant Power Platform\">\n<meta property=\"og:title\" content=\"PowerDocu Viewer — Documentez votre solution Power Platform\">\n<meta property=\"og:description\" content=\"Déposez l'export de la solution : applications, flux, tables Dataverse, diagrammes et contrôle qualité. Export Word, PDF ou HTML. Gratuit.\">\n<meta property=\"og:url\" content=\"https://elhadj-diallo.pages.dev/outils/powerdocu/\">\n<meta property=\"og:image\" content=\"https://elhadj-diallo.pages.dev/og-powerdocu.png\">\n<meta property=\"og:image:width\" content=\"1200\"><meta property=\"og:image:height\" content=\"630\">\n<meta name=\"twitter:card\" content=\"summary_large_image\">\n<meta name=\"twitter:image\" content=\"https://elhadj-diallo.pages.dev/og-powerdocu.png\">\n<script type=\"application/ld+json\">{\"@context\": \"https://schema.org\", \"@type\": \"WebApplication\", \"name\": \"PowerDocu Viewer\", \"url\": \"https://elhadj-diallo.pages.dev/outils/powerdocu/\", \"applicationCategory\": \"DeveloperApplication\", \"operatingSystem\": \"Web\", \"isAccessibleForFree\": true, \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"EUR\"}, \"inLanguage\": [\"fr\", \"en\"], \"description\": \"Générez la documentation technique d'une solution Microsoft Power Platform depuis son export : Power Apps, Power Automate, Dataverse, diagrammes, contrôle qualité, export Word, PDF et HTML.\", \"author\": {\"@type\": \"Person\", \"name\": \"Elhadj Diallo\", \"url\": \"https://elhadj-diallo.pages.dev/\"}}</script>\n<!--meta:end-->")
           .replace("__ROBOTS__", "index, follow")
           .replace("__TITLE__", "PowerDocu Viewer — Documentation technique Power Platform gratuite (Word, PDF)")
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
