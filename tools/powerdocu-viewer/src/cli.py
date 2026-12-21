#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
PowerDocu Viewer Generator v__VERSION__
=============================

Transforme un export PowerDocu (ZIP ou dossier) en documentation web navigable :
arborescence classée, sources de données par catégorie (Dataverse, SharePoint,
Excel, Outlook…), recherche dans les titres de toutes les pages, thème unifié
clair / sombre appliqué à chaque page, diagrammes zoomables.

Usage :
  python powerdocu_viewer.py <chemin_zip_ou_dossier>
  python powerdocu_viewer.py "C:\\Exports\\Solution_X.zip"
  python powerdocu_viewer.py "C:\\Exports\\Solution_X" --open
  python powerdocu_viewer.py --help

Ou par glisser-déposer : glissez un ZIP ou un dossier sur GenererViewer.bat.
Version en ligne (sans installation) : __HOME_URL__

Aucune dépendance : uniquement la bibliothèque standard de Python 3.8+.
"""
from __future__ import annotations

import argparse
import base64
import html
import json
import os
import re
import sys
import webbrowser
import zipfile
from pathlib import Path

VERSION = "__VERSION__"
HOME_URL = "__HOME_URL__"
ASSET_DIR = "_viewer"
START = "<!--pdv:start-->"
END = "<!--pdv:end-->"

# Ressources embarquées (générées par build.py)
_VIEWER_B64 = "__VIEWER_B64__"
_THEME_B64 = "__THEME_B64__"
_PAGE_B64 = "__PAGE_B64__"


def _asset(b64: str) -> str:
    return base64.b64decode(b64).decode("utf-8")


# ---------------------------------------------------------------------------
# Journal
# ---------------------------------------------------------------------------
def log(msg: str, level: str = "info") -> None:
    prefix = {"info": "[INFO]", "ok": "[OK]  ", "warn": "[WARN]", "err": "[ERR] ", "step": ">>>   "}.get(level, "      ")
    line = f"{prefix} {msg}"
    try:
        print(line)
    except UnicodeEncodeError:
        print(line.encode("ascii", "replace").decode("ascii"))


# ---------------------------------------------------------------------------
# Localisation de l'export
# ---------------------------------------------------------------------------
MARKER_DIR = re.compile(r"^[A-Za-z]+Doc[ _]", re.I)


def has_powerdocu_content(folder: Path) -> bool:
    if not folder.is_dir():
        return False
    for child in folder.iterdir():
        if child.is_dir() and MARKER_DIR.match(child.name):
            return True
        if child.is_file() and child.name.lower().startswith("solution-") and child.suffix.lower() in (".html", ".htm"):
            return True
    return False


def find_root(folder: Path, depth: int = 5) -> Path | None:
    """Cherche le dossier racine de l'export (jusqu'à 3 niveaux de profondeur)."""
    if has_powerdocu_content(folder):
        return folder
    if depth == 0:
        return None
    for sub in sorted(p for p in folder.iterdir() if p.is_dir() and not p.name.startswith((".", "__MACOSX"))):
        found = find_root(sub, depth - 1)
        if found:
            return found
    return None


def find_html_root(base: Path) -> Path | None:
    """Repli : dossier le moins profond contenant des pages HTML."""
    dirs = sorted({p.parent for p in base.rglob("*.htm*") if p.name.lower() != "viewer.html" and "__MACOSX" not in p.parts},
                  key=lambda d: len(d.parts))
    return dirs[0] if dirs else None


def diagnose(base: Path) -> str:
    names = {p.name.lower() for p in base.rglob("*") if p.is_file()}
    if names & {"solution.xml", "customizations.xml"}:
        return ("Ceci est l'export de la solution Power Platform, pas la documentation. "
                "Passez-le d'abord dans PowerDocu (format HTML), puis relancez sur le dossier produit.")
    if any(n.endswith(".msapp") for n in names):
        return "Ceci contient une application (.msapp). Passez-la d'abord dans PowerDocu au format HTML."
    if any(n.endswith(".docx") for n in names):
        return "Documentation au format Word (.docx) : relancez PowerDocu en choisissant le format HTML."
    if any(n.endswith(".md") for n in names):
        return "Documentation au format Markdown (.md) : relancez PowerDocu en choisissant le format HTML."
    return "Aucune page HTML trouvée : vérifiez que la documentation PowerDocu a été générée au format HTML."


def extract_zip(zip_path: Path) -> Path:
    target = zip_path.parent / zip_path.stem
    if target.exists():
        log(f"Le dossier '{target.name}' existe déjà : il est réutilisé.", "warn")
    else:
        log(f"Décompression de '{zip_path.name}'…", "step")
        target.mkdir(parents=True)
        with zipfile.ZipFile(zip_path) as zf:
            base = target.resolve()
            for member in zf.infolist():
                dest = (target / member.filename).resolve()
                if base != dest and base not in dest.parents:
                    raise ValueError(f"Chemin dangereux dans le ZIP : {member.filename}")
            zf.extractall(target)
        log(f"Décompressé dans '{target.name}'", "ok")
    return target


# ---------------------------------------------------------------------------
# Extraction des informations (identique à la version web)
# ---------------------------------------------------------------------------
TAG = re.compile(r"<[^>]+>")
SPACE = re.compile(r"\s+")


def strip_tags(s: str) -> str:
    return html.unescape(SPACE.sub(" ", TAG.sub(" ", s)).strip())


def extract_page(name: str, text: str) -> dict:
    out: dict = {}
    m = re.search(r"<title[^>]*>(.*?)</title>", text, re.I | re.S)
    out["t"] = strip_tags(m.group(1)) if m else ""
    i = re.search(r"<main[\s>]", text, re.I)
    main = text[i.start():] if i else text
    heads = []
    for hm in re.finditer(r"<h([1-4])([^>]*)>(.*?)</h\1>", main, re.I | re.S):
        if len(heads) >= 400:
            break
        idm = re.search(r'\sid="([^"]+)"', hm.group(2), re.I)
        txt = strip_tags(hm.group(3))[:140]
        if txt:
            heads.append([int(hm.group(1)), html.unescape(idm.group(1)) if idm else "", txt])
    out["h"] = heads
    low = name.lower()
    if low.startswith("datasource-"):
        tm = re.search(r"<td>\s*Type\s*</td>\s*<td>(.*?)</td>", text, re.I | re.S)
        apis = sorted({a.lower() for a in re.findall(r"shared_[a-z0-9]+", text, re.I)})
        ds = {"type": strip_tags(tm.group(1)) if tm else "", "apis": apis}
        if re.search(r"NativeCDS|commondataservice", text, re.I):
            ds["cds"] = True
        out["ds"] = ds
    if low.startswith("connections-"):
        apis = [a.lower() for a in re.findall(r"connectors/([a-z0-9_]+)", text, re.I)]
        apis += [a.lower() for a in re.findall(r"shared_[a-z0-9]+", text, re.I)]
        seen, conn = set(), []
        for a in apis:
            a = re.sub(r"^shared_", "", a)
            if a not in seen:
                seen.add(a)
                conn.append(a)
        out["conn"] = conn
    return out


# ---------------------------------------------------------------------------
# Thème : ajout du lien vers le thème et le script dans chaque page
# ---------------------------------------------------------------------------
V1_BLOCK = re.compile(r'<style id="__viewer_embed__">.*?</style>\s*<script id="__viewer_embed_js__">.*?</script>\s*', re.S)
V2_BLOCK = re.compile(re.escape(START) + r".*?" + re.escape(END) + r"\s*", re.S)


def inject(root: Path, page: Path, text: str) -> str | None:
    depth = len(page.relative_to(root).parts) - 1
    up = "../" * depth
    block = (f'{START}<link rel="stylesheet" href="{up}{ASSET_DIR}/pdv-theme.css">'
             f'<script src="{up}{ASSET_DIR}/pdv-page.js"></script>{END}\n')
    new = V2_BLOCK.sub("", V1_BLOCK.sub("", text))
    idx = new.lower().find("</head>")
    if idx == -1:
        return None
    new = new[:idx] + block + new[idx:]
    return None if new == text else new


def read_text(p: Path) -> str:
    return p.read_text(encoding="utf-8-sig", errors="replace")


# ---------------------------------------------------------------------------
# Pipeline
# ---------------------------------------------------------------------------
def detect_title(root: Path, pages: dict, sol: str | None) -> str:
    if sol and pages.get(sol, {}).get("t"):
        return re.sub(r"^Solution\s*[-:]\s*", "", pages[sol]["t"], flags=re.I)
    name = re.sub(r"^Solution\s+", "", root.name, flags=re.I)
    return re.sub(r"[_\s]+\d+(?:[._]\d+)+\s*$", "", name) or "Documentation"


def process(input_path: Path, open_after: bool = False) -> int:
    if not input_path.exists():
        log(f"Chemin introuvable : {input_path}", "err")
        return 2
    if input_path.is_file() and input_path.suffix.lower() == ".zip":
        log("Entrée : fichier ZIP", "info")
        base = extract_zip(input_path)
    elif input_path.is_dir():
        log("Entrée : dossier", "info")
        base = input_path
    else:
        log("Type d'entrée non pris en charge (ZIP ou dossier attendu).", "err")
        return 2

    root = find_root(base) or find_html_root(base)
    if not root:
        log(diagnose(base), "err")
        return 3
    log(f"Dossier de l'export : {root}", "info")

    # Ressources du thème
    assets = root / ASSET_DIR
    assets.mkdir(exist_ok=True)
    (assets / "pdv-theme.css").write_text(_asset(_THEME_B64), encoding="utf-8")
    (assets / "pdv-page.js").write_text(_asset(_PAGE_B64), encoding="utf-8")

    files, pages = [], {}
    changed = total = 0
    log("Analyse et mise en forme des pages…", "step")
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = sorted(d for d in dirnames if d != ASSET_DIR and not d.startswith("."))
        for fn in sorted(filenames):
            p = Path(dirpath) / fn
            rel = p.relative_to(root).as_posix()
            if rel == "viewer.html":
                continue
            files.append(rel)
            if p.suffix.lower() not in (".html", ".htm"):
                continue
            total += 1
            try:
                text = read_text(p)
            except OSError as e:
                log(f"Lecture impossible : {rel} ({e})", "warn")
                continue
            pages[rel] = extract_page(fn, text)
            new = inject(root, p, text)
            if new is not None:
                p.write_text(new, encoding="utf-8")
                changed += 1
            if total % 200 == 0:
                log(f"{total} pages traitées…", "info")
    log(f"{total} pages analysées, {changed} mises à jour.", "ok")

    sol = next((f for f in files if "/" not in f and re.match(r"solution-.*\.html?$", f, re.I)), None)
    raw = {"title": detect_title(root, pages, sol), "files": files, "pages": pages, "generator": f"powerdocu_viewer.py v{VERSION}"}

    apps = sum(1 for f in files if f.startswith("AppDoc ") and re.search(r"/index-[^/]+\.html?$", f))
    flows = sum(1 for f in files if f.startswith("FlowDoc ") and re.search(r"/index-[^/]+\.html?$", f))
    ds = sum(1 for v in pages.values() if "ds" in v)
    tables = sum(1 for h in pages.get(sol, {}).get("h", []) if h[1].startswith("table-")) if sol else 0
    print()
    log(f"Titre : {raw['title']}", "info")
    log(f"{apps} application(s) canvas, {flows} flux cloud, {tables} table(s) Dataverse, {ds} source(s) de données", "info")
    print()

    boot = json.dumps(raw, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    out = (_asset(_VIEWER_B64)
           .replace("__THEME_CSS_JSON__", "null")
           .replace("__PAGE_JS_JSON__", "null")
           .replace("__JSZIP_SRC__", "")
           .replace("__ROBOTS__", "noindex")
           .replace("__TITLE__", html.escape(raw["title"]) + " — Documentation technique")
           .replace("__BOOT__", boot))  # en dernier : le contenu ne doit pas être retouché
    viewer = root / "viewer.html"
    viewer.write_text(out, encoding="utf-8")
    log(f"Créé : {viewer} ({viewer.stat().st_size / 1024:.0f} Ko)", "ok")
    print()
    log("Terminé. Ouvrez viewer.html (double-clic) pour consulter la documentation.", "ok")
    log("Gardez viewer.html dans ce dossier : il affiche les pages qui l'entourent.", "info")
    if open_after:
        webbrowser.open(viewer.resolve().as_uri())
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(
        prog="powerdocu_viewer",
        description="Transforme un export PowerDocu (ZIP ou dossier) en documentation web navigable.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=("Exemples :\n"
                "  python powerdocu_viewer.py Solution_MaSolution.zip\n"
                "  python powerdocu_viewer.py \"C:\\Exports\\Solution_MaSolution\" --open\n\n"
                f"Version en ligne, sans installation : {HOME_URL}\n"),
    )
    parser.add_argument("input", help="ZIP ou dossier de l'export PowerDocu")
    parser.add_argument("--open", action="store_true", help="ouvrir la documentation dans le navigateur à la fin")
    parser.add_argument("--version", action="version", version=f"%(prog)s {VERSION}")
    args = parser.parse_args()
    try:
        return process(Path(args.input).expanduser().resolve(), args.open)
    except KeyboardInterrupt:
        log("Interrompu.", "warn")
        return 130
    except Exception as e:  # noqa: BLE001
        log(f"Erreur inattendue : {e}", "err")
        import traceback
        traceback.print_exc()
        return 1


if __name__ == "__main__":
    sys.exit(main())
