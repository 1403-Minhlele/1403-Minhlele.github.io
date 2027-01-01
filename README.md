# Krinoa · Security Portfolio & CTF Blog

Static portfolio and CTF writeup blog built with **Astro 5**, **Tailwind CSS v4**, and **GitHub Pages**.

## Routes
- `/` — Overview, Skills, Projects preview, Recent Writeups, Education & Timeline
- `/writeups` — Searchable & tag-filterable CTF writeups index
- `/writeups/<slug>` — Pre-rendered static Markdown writeup with Shiki syntax highlighting, copy code, Table of Contents, and image lightbox
- `/projects` — Projects & DFIR Toolkit
- `/rss.xml` — RSS feed for CTF writeups

## Local Development
```bash
npm install
npm run dev      # http://127.0.0.1:4321
npm run build    # outputs static site to dist/
```

## Adding a New Writeup (1 Step)
Create a new Markdown file in `src/content/writeups/<slug>.md`:

```markdown
---
title: "PicoCTF: Challenge Name"
platform: "PicoCTF"
category: "Disk Forensics"
date: "2026-05-01"
readTime: "6 min"
summary: "Short one-line summary of the writeup."
tags: ["Forensics", "PicoCTF"]
sourceUrl: "https://github.com/1403-Minhlele/wucitief/blob/main/..."
---

Write your Markdown content here...
```

Then commit and push to `main` — GitHub Actions (`.github/workflows/deploy.yml`) automatically builds and deploys to GitHub Pages.
