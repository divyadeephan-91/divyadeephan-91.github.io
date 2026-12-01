# AI Engineer Portfolio

A dark, modern, single-page portfolio in plain HTML/CSS/JS — no build step.

## Edit your content
All text lives in the `PROFILE` object at the top of [`script.js`](script.js): name, roles, about, projects, experience, skills, email and social links.

Optional files in `assets/`:
- `profile.jpg` — your photo (square works best; falls back to your initials if missing)
- `resume.pdf` — linked from the "Download résumé" button

## Preview locally
Open `index.html` in a browser, or run a small server:

```bash
python -m http.server 8000
```

## Deploy (free)
- **GitHub Pages:** push this folder to a repo → Settings → Pages → deploy from `main` branch.
- **Netlify / Vercel:** drag-and-drop the folder, or connect the repo.
