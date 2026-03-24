# Smart Library

A full-stack Smart Library management system.

## Architecture
```
smart-library/
├── backend/     # Express API
│   ├── server.js
│   ├── routes/
│   └── models/
├── frontend/    # Static UI + JS
│   ├── index.html
│   ├── js/
│   ├── css/
│   └── data/
├── README.md
├── package.json
└── .gitignore
```

## Setup
**No Node.js needed for basic frontend (local search/reco).**

**Full-stack:**
1. Install Node.js (nodejs.org LTS)
2. `npm install`
3. `npm start` (server :3000)
4. Open `frontend/index.html`

**Frontend only:** Open `frontend/index.html` - API error shown (install Node for full).


## Features
- Book catalog with search
- Smart recommendations (by genre/author)
- User loans (TBD)

## Deploy to GitHub Pages / Repo
1. Install Git: git-scm.com/download/win
2. Create repo: github.com/new → "smart-library" (public)
3. Terminal:
   ```
   git init
   git add .
   git commit -m "Initial Smart Library architecture"
   git branch -M main
   git remote add origin https://github.com/rohithlavu108-star/smart-llibary.git

   git push -u origin main
   ```
4. GH Pages: Settings > Pages > Deploy from branch "main" / (root) → live demo at username.github.io/smart-library


MIT License.

