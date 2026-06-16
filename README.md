# Wedding Planner — SPA + Capacitor Android

Pure client-side React SPA built with Vite + TanStack Router (hash history).
Compatible with GitHub Pages, Vercel, Netlify, Cloudflare Pages, and Capacitor Android.

## Develop
```bash
npm install
npm run dev
```

## Build (web)
```bash
npm run build      # outputs dist/index.html (+ assets)
npm run preview
```

## Deploy
- **Vercel / Netlify / Cloudflare Pages**: import the repo. Build = `npm run build`, output = `dist`. SPA fallback files (`vercel.json`, `netlify.toml`, `public/404.html`) are included.
- **GitHub Pages**: push `dist/` to `gh-pages`. Hash routing (`/#/path`) means refresh never 404s.

## Android APK (Capacitor)
```bash
npm install
npm run build
npx cap add android        # first time only
npx cap sync android
npx cap open android       # opens Android Studio → Build APK
```
Requires Android Studio + JDK 17.

App ID: `com.weddingplanner.app` (edit in `capacitor.config.ts`).

## Notes
- Routing uses **hash history** so the app works on `file://` (Capacitor WebView) and any static host.
- Firebase config is in `src/lib/firebase.ts` — no env vars required.
- No backend / no SSR / no server functions.
