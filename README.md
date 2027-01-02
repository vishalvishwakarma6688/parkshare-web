# ParkShare Public Website

Public product showcase and live parking explorer for **ParkShare**, built with React 19, Vite, TypeScript, TanStack Query, Zustand, and Axios. Mirrors the exact architecture and **Urban Slate & Forest Spruce** design system of `../admin-web`.

## Live Deployments

- **Public Web App:** https://parkshare-application.vercel.app/
- **Admin Console:** https://parkshare-admin-web.vercel.app/login
- **Backend API Health:** https://parkshare-backend-emd8.onrender.com/api/v1/health

## Architecture

- `src/constants/` — Design tokens (`theme.ts`), API endpoints (`apiEndpoints.ts`), query keys (`queryKeys.ts`), app config/routes (`app.ts`), and centralized marketing copy (`content.ts`)
- `src/styles/tokens.css` — CSS custom properties for both Light and Dark themes
- `src/api/` — Axios client + public API module (`public.api.ts`)
- `src/hooks/` — React Query hooks (`usePublicData.ts`)
- `src/store/` — Zustand theme store (`useThemeStore.ts`)
- `src/components/` — Reusable UI primitives (`ui/`) and layout (`Navbar`, `Footer`, `SiteShell`)
- `src/pages/` — `HomePage`, `ExplorePage`, `FeaturesPage`, `HostsPage`, `FaqPoliciesPage`

## Getting Started

1. Ensure `../backend` is running on `http://localhost:5000` (CORS allows `http://localhost:5174`).
2. Start the dev server:

```bash
npm install
npm run dev
```

Open `http://localhost:5174`.

## Scripts

- `npm run dev` — Start Vite dev server on port `5174`
- `npm run build` — Typecheck (`tsc -b`) and build for production
- `npm run preview` — Preview production bundle locally
