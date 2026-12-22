# francis-portfolio

Personal site for Francis Bravon Madiro — operations and technology.
Static HTML, CSS and JS. No build step, no dependencies. Fonts are self-hosted
in `assets/fonts/`.

Live: https://bravonmadiro.github.io/francis-portfolio/

## Files

- `index.html` — the site
- `styles.css` — all styling
- `script.js` — footer year, reveal on scroll, nav scrollspy
- `cv.html` — A4 CV source, prints to PDF
- `assets/francis-bravon-madiro-cv.pdf` — the downloadable CV

## Regenerating the CV PDF

Edit `cv.html`, then render it with WeasyPrint:

```bash
python3 -m venv .venv
.venv/bin/pip install weasyprint
.venv/bin/python -c 'from weasyprint import HTML; HTML(filename="cv.html", base_url=".").write_pdf("assets/francis-bravon-madiro-cv.pdf")'
```

Or open `cv.html` in a browser and print to PDF (A4, margins default).
