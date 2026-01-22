# ed — React + Vite + TypeScript

A minimal React starter with Vite, TypeScript, ESLint, and a small counter component to verify state updates.

## Requirements

- Node.js 22+ (Vite 7 and ESLint 9 require modern Node). Use `nvm use 22` in this repo.
- npm (ships with Node).

## Scripts

- `npm install` — install dependencies.
- `npm run dev` — start the dev server with HMR.
- `npm run build` — type-check and build for production.
- `npm run lint` — run ESLint on the project.
- `npm run preview` — preview the production build locally.

## Project notes

- Source entry: `src/main.tsx`; app shell: `src/App.tsx` with a typed `Counter` example in `src/components/Counter.tsx`.
- Styling lives in `src/App.css` and `src/index.css`; dark-first palette with simple layout tweaks.
- ESLint is configured via `eslint.config.js` using the flat config.
- Static pages live in `public/*.html`; routes `/`, `/dailyboost`, `/golong`, `/grower`, `/ready`, `/recharge`, and `/weighin` rewrite to their matching HTML (e.g., `/` → `home.html`).
- The main React view now includes front-end-only registration, login, and profile editing stored in `localStorage` (not secure for production use).

## Quick start

```bash
nvm use 22
npm install
npm run dev
```

## Backend (Django API)

This repo includes a Django backend in `backend/` that provides auth endpoints used by the React frontend.

Quick backend setup (recommended in a Python virtual environment):

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

Important notes:
- The backend uses JWT (SimpleJWT). Login and register endpoints are at `/api/auth/login/` and `/api/auth/register/` and return `access` and `refresh` tokens plus a `user` payload.
- The frontend expects the backend to run on `http://localhost:8000`. Update `src/services/auth.ts` if you run the API at a different host or port.

Production considerations (short):
- Move `SECRET_KEY` to environment variables and set `DEBUG=False`.
- Use HTTPS and secure httpOnly cookies for refresh tokens (avoid storing refresh tokens in localStorage for production).
- Configure proper CORS and allowed hosts.
- Rotate and shorten token lifetimes and implement refresh token rotation if needed.

