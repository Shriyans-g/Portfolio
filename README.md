# Shriyans Gunda — portfolio

A Next.js site where your experience is drawn as a single transit line.

## Edit your content
Everything lives in **`data/stops.ts`**:
- `site` → name, headline, intro, summary, education, skills, links
- `stops` → each internship / project / leadership role, in order (oldest first). The map draws them in that order.
- Search for `TODO` to find what only you can fill in. Empty fields are hidden.

Put your resume at **`public/resume.pdf`**.
Change the line color by editing `--accent` at the top of `app/globals.css`.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
```

## Deploy to Vercel
1. Push this folder to a new GitHub repo.
2. vercel.com → Add New → Project → import the repo → Deploy (no settings needed).
3. Optional: Settings → Domains to add a custom domain.
