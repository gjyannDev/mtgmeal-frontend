# mtgmeal-frontend
MtgMeal — A Capstone Thesis Project built with the MERN stack. An online ordering system for the MTG Meal Plan that enables customers to browse, order, and manage meal plans seamlessly through a web application.

Stack: React 19 + Vite 7 + TypeScript, Tailwind 4, React Router, TanStack Query, Leaflet.

## Local setup

### 1. Prerequisites
- **Node.js 20.19+ or 22+**
- The backend (`mtgmeal-backend`) running locally on http://localhost:3000

### 2. Install
```bash
npm install
```

### 3. Configure environment
```bash
cp .env.example .env.development
```
Fill in the values — `.env.example` explains each one. Minimum to boot: `VITE_API_URL=http://localhost:3000` (no trailing slash, no `/api`). The Mapbox and HERE keys are needed for the map and address-search features.

### 4. Run
```bash
npm run dev           # http://localhost:5173
```
The backend's `APP_ORIGIN` must be `http://localhost:5173` (its default) or login/API calls will be blocked by CORS.

## Scripts
| Script | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check + production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm test` | Vitest |

## Deploying to Vercel
- **Framework preset:** Vite · **Build command:** `npm run build` · **Output directory:** `dist`
- **Environment variables:** add every `VITE_*` variable from `.env.example` in Project → Settings → Environment Variables (they are baked in at build time — redeploy after changing). Set `VITE_API_URL` to your Render URL.
- **SPA routing:** handled by `vercel.json` (rewrites all paths to `/index.html`), so refreshing a page like `/signin` works.
