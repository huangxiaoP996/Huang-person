# HUANG Xiaopeng - Personal Resume Site

Personal portfolio / resume website for **HUANG Xiaopeng (黄小鹏)** -
mechanical design & manufacturing and automation, structural design,
CAE simulation.

Static site: a single `index.html` plus `assets/`. No build step, no
external CDN dependencies - the page works offline and self-contained.

## Deploy

Hosted on Cloudflare Pages.

- Source: this repository (`main` branch)
- Output directory: repository root
- Build command: *(none - static)*

## Local preview

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Contents

```
index.html          the whole site (HTML + CSS + JS inline)
assets/avatar.png   profile photo
assets/works/       CAD renders, FEA plots, simulation videos
assets/awards/      award certificates
assets/docs/        CV PDFs (Chinese + English)
```
