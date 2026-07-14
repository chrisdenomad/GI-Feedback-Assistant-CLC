# GI Feedback Generator

A React SPA for HR interviewers to fill out structured post-interview feedback forms and generate a formatted plain-text report to copy-paste into an HR system.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- No backend, no router — persistence via `localStorage` only

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deployment

Pushes to `main` are built and deployed to GitHub Pages via [.github/workflows/deploy.yml](.github/workflows/deploy.yml).
