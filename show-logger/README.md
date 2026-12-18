# Show Logger

A React single-page app for logging what you watch, read and listen to: TV shows, movies, books and vinyl records. It also covers watchlists, upcoming episodes, AMC transactions, yearly stats and sharing history with friends.

The app is a front end only. All data comes from the OA Projects API (`/show-logger/*` endpoints), and users sign in with Auth0.

## Tech stack

- **React 18** + **TypeScript**, built with **Vite 5** (SWC plugin)
- **MUI 5** (Material UI, icons, date pickers) for UI
- **Redux Toolkit** for app state (user preferences, loading, errors, popups, mobile detection)
- **React Router 6** for routing
- **Axios** for API calls
- **Auth0** (`@auth0/auth0-react`) for authentication
- **vite-plugin-pwa**, so the app can be installed as a Progressive Web App

## Getting started

### Prerequisites

- Node.js 20 or later (CI builds with Node 20)
- npm

### Install and run

```bash
cd show-logger
npm install
npm run dev
```

The dev server starts at http://localhost:5173 and opens in your browser.

To sign in locally, the Auth0 application must allow `http://localhost:5173` as a callback, logout and web origin URL. You also need an API at `VITE_APP_API_URL` that you can reach.

## Environment variables

Vite loads these from `.env.development` (`npm run dev`) and `.env.production` (`npm run build:production`):

| Variable | Purpose |
| --- | --- |
| `VITE_APP_API_URL` | Base URL of the OA Projects API. Every endpoint in [src/config/apiConfig.tsx](src/config/apiConfig.tsx) is built from it. |
| `VITE_APP_AUTH0_DOMAIN` | Auth0 tenant domain (not used yet, see below) |
| `VITE_APP_AUTH0_CLIENT_ID` | Auth0 client ID (not used yet, see below) |

> **Note:** The Auth0 domain, client ID and API audience are currently set directly in [src/main.tsx](src/main.tsx), not read from the env vars. To point the app at a different Auth0 tenant, change them there.

To override values on your machine without committing them, create a `.env.development.local` file. `*.local` files are git-ignored.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Production build into `dist/` (Vite does not run the TypeScript type check) |
| `npm run build:production` | Build using `.env.production` (used by CI) |
| `npm run preview` | Serve the built `dist/` folder locally |
| `npm run lint` | Run ESLint; fails on any warning |

Formatting rules are in `.prettierrc.json`.

## Features and routes

| Route | Page | What it does |
| --- | --- | --- |
| `/` | Landing page | Public landing page and login |
| `/home` | Home | Cards that link to each area. You can set one area as your default landing page. |
| `/shows` | Shows | Log TV and movie watches, binge watches, watchlist, What's Next (upcoming episodes from subscriptions), AMC transactions, TV, movie and yearly stats, and friend history |
| `/watched` | Watched | Browse watched TV and movies |
| `/books` | Books | Log books, yearly reading stats and friend history |
| `/vinyl-records` | Vinyl Records | Track your vinyl collection |
| `/friends` | Friends | Manage friends and friend requests |
| `/info` | Info (admin only) | Manage TV and movie metadata and link unlinked shows. Only users with `hasAdminRole` see this route. |

## Project structure

```
show-logger/
├── public/                 Static assets (PWA icons, etc.)
├── src/
│   ├── api/                One module per API area (showApi, bookApi, vinylRecordApi, ...)
│   ├── components/
│   │   ├── Common/         Shared UI pieces (inputs, tabs, lists, FABs, notifications)
│   │   ├── Shows/          Show logging, watchlist, What's Next, AMC, stats
│   │   ├── Books/          Book logging and stats
│   │   ├── VinylRecords/   Vinyl record tracking
│   │   ├── Watched/        Watched TV and movies
│   │   ├── Friends/        Friend management
│   │   ├── Info/           Admin metadata tools
│   │   ├── Pages.tsx       Route definitions
│   │   └── NavigationBar.tsx
│   ├── config/apiConfig.tsx  API endpoint URLs
│   ├── hooks/              Auth-aware fetch hooks
│   ├── models/             TypeScript models for API data
│   ├── slices/             Redux Toolkit slices
│   ├── store.ts            Redux store
│   └── main.tsx            Entry point (Auth0 + Router providers)
└── vite.config.ts          Vite and PWA configuration
```

### Adding a new area

Recent features such as Vinyl Records follow this pattern:

1. Add models in `src/models/`.
2. Add the endpoint to `protectedResources.oaprojectsApi` in `src/config/apiConfig.tsx`.
3. Add an API module in `src/api/`.
4. Add components under `src/components/<Area>/`.
5. Register the route in `src/components/Pages.tsx`, then add it to `NavigationBar.tsx` and a card on `HomePage.tsx`.

## CI/CD

[.github/workflows/node.js.yml](../.github/workflows/node.js.yml) runs on every push and pull request to `main`. It:

1. Installs dependencies with `npm ci`
2. Builds with `npm run build:production`
3. Deploys `dist/` to the production server over SFTP

> **Warning:** The deploy step also runs on pull requests, not only on merges to `main`.

The deploy step needs the repository secrets `SSH_USER`, `SSH_IP_ADDRESS` and `SSH_PRIVATE_KEY`.
