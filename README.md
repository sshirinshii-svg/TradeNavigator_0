# TradeNavigator (Vercel-ready)

Minimal notes to run and deploy the TradeNavigator app on Vercel.

Prerequisites
- Node.js 18+ or compatible
- npm (or yarn/pnpm)
- A Vercel account (for deployment)

Local development
1. Install dependencies

```
npm install
```

2. Start dev server

```
npm run dev
```

Build & run production locally

```
npm run build
npm start
```

Environment variables
- Copy `.env.example` to `.env` and fill in real secrets.
- On Vercel, set these variables in Project Settings -> Environment Variables:
  - `GEMINI_API_KEY` (Google Gemini key)
  - `JWT_SECRET` (secure random string)
  - `SUPABASE_URL`, `SUPABASE_ANON_KEY` (or `SUPABASE_SERVICE_ROLE_KEY` as needed)
  - `VERCEL=1` (optional)

Vercel deployment
1. Push repository to GitHub.
2. Import the GitHub repo in the Vercel dashboard.
3. Vercel will detect this is a Node/Vite app. Build command: `npm run build`. Output directory: `dist`.
4. Add the same environment variables into Vercel's Project Settings.

Notes
- The server bundles `server.ts` into `dist/server.cjs` during `npm run build` using `esbuild`.
- Client-side Supabase variables must start with `VITE_` to be available to the browser.

If you want, I can attempt to commit these files and push to your GitHub remote; you'll need to provide authentication (GitHub CLI login or a personal access token) if required.
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/b8541bab-d949-4abc-9ab4-71319216d26e

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
