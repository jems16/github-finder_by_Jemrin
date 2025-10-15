# GitHub Finder by Jemrin

A recruitment-task-ready React + TypeScript project to search GitHub users (up to 5 results) and show repositories for a selected user.

Features:
- React + TypeScript + Vite
- Tailwind CSS
- Dark mode toggle
- Circular loading spinner
- Keyboard support (press Enter to search)
- Responsive and mobile-friendly
- Configured for GitHub Pages deployment (base path and deploy script)

## Run locally

1. Install:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```
Open http://localhost:5173

## 🧩 How to Use

1. Open the app in your browser (Open http://localhost:5173).
2. Type any GitHub username keyword, for example: Jems15


## Notes about GitHub API
This app uses unauthenticated requests (60 requests/hour per IP). If you hit rate limits, consider using a personal access token in `src/api.ts`.

Made by Jemrin Simatupang
