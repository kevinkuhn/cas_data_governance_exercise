#!/usr/bin/env python3
"""Baut die Übung als eine eigenständige Datei index.html (GitHub Pages und Offline-Version zugleich).

Eingaben:  src/style.css, src/engine.js, src/faelle/*.js (alphabetisch), src/dq/…, src/theorie/…, src/app.js
Ausgabe:   index.html im Repository-Root

Aufruf: python3 src/build.py
"""
import glob
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)


def read(*parts):
    with open(os.path.join(HERE, *parts), encoding="utf-8") as f:
        return f.read()


def script(code):
    return "<script>\n" + code.replace("</script", "<\\/script") + "\n</script>"


def main():
    faelle = sorted(glob.glob(os.path.join(HERE, "faelle", "*.js")))
    dq_faelle = sorted(glob.glob(os.path.join(HERE, "dq", "faelle", "*.js")))
    js = ([read("engine.js")] + [open(p, encoding="utf-8").read() for p in faelle]
          + [read("dq", "engine.js")] + [open(p, encoding="utf-8").read() for p in dq_faelle]
          + [read("theorie", "inhalt.js"), read("theorie", "app.js")]
          + [read("dq", "app.js"), read("app.js")])
    html = f"""<!doctype html>
<html lang="de-CH">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22%3E%3Crect width=%2232%22 height=%2232%22 rx=%226%22 fill=%22%232743d6%22/%3E%3Cpath d=%22M8 10h6M8 16h6M8 22h6M18 10h6M18 16h6M18 22h6M14 10l4 6M14 16l4 -6%22 stroke=%22white%22 stroke-width=%222%22/%3E%3C/svg%3E">
<title>Data-Governance-Übungen · CAS Data Governance</title>
<meta name="description" content="Selbstlern-Übungen zu Datenqualität und Data Catalogue Mapping, mit Theorie zur Bewertung von Datenqualität.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>
{read("style.css")}
</style>
</head>
<body>
<header class="top">
  <div class="top-row">
    <div class="top-left"><a class="home" href="#">Data-Governance-Übungen</a><span class="crumb" id="crumb"></span></div>
    <div class="top-right" id="top-right"></div>
  </div>
  <nav class="steps" id="steps" aria-label="Schritte" hidden></nav>
</header>
<main id="app"><noscript><div class="page">Diese Übung braucht JavaScript.</div></noscript></main>
<footer class="nav" id="nav"></footer>
{chr(10).join(script(c) for c in js)}
</body>
</html>
"""
    out = os.path.join(ROOT, "index.html")
    with open(out, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"index.html geschrieben ({len(html) // 1024} KB, {len(faelle)} Mapping-Fälle, {len(dq_faelle)} DQ-Fälle)")


if __name__ == "__main__":
    main()
