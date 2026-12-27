# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast

## Setup

1. Copy `.env.example` to `.env` and add your TMDB API Read Access Token.
2. Run `npm install`, then `npm run dev`.

## Deploying to Vercel

1. In the Vercel project, add an environment variable called `TMDB_TOKEN` with your TMDB API Read Access Token.
2. Deploy. `api/tmdb.js` runs as a serverless function that keeps the token private, and `vercel.json` makes page links work after a refresh.
