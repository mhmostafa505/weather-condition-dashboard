# Weather Dashboard

A bilingual (English / فارسی) weather dashboard built with React, TypeScript, Vite, MUI and Tailwind CSS. It shows current conditions, a monthly temperature chart, and a 14-day forecast for the browser's location or a manually selected city.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-9-007FFF?logo=mui&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Requirements](#requirements)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Application Architecture](#application-architecture)
  - [Bootstrap and Providers](#bootstrap-and-providers)
  - [Routing and Access Control](#routing-and-access-control)
  - [Authentication](#authentication)
  - [User Preferences and Storage](#user-preferences-and-storage)
  - [Location Resolution](#location-resolution)
  - [Data Fetching](#data-fetching)
  - [Weather Widgets](#weather-widgets)
  - [Theming and Dark Mode](#theming-and-dark-mode)
  - [Internationalization and RTL](#internationalization-and-rtl)
  - [Error Handling](#error-handling)
- [Data Sources and API Reference](#data-sources-and-api-reference)
- [Customization Guides](#customization-guides)
- [Build and Deployment](#build-and-deployment)
- [Troubleshooting](#troubleshooting)
- [Browser Support](#browser-support)
- [Security Notes](#security-notes)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements](#acknowledgements)

---

## Overview

Weather Dashboard is a single-page application. A user enters a name on the login screen, and the dashboard opens using the browser's current position (when geolocation permission is granted) or a city chosen from the built-in list.

The app stores language, theme, and preferred city per user in `localStorage`, supports full right-to-left layout for Persian, and renders loading skeletons and localized error states for every data source.

> **Note:** The login screen is a lightweight, name-based profile selector — not a security boundary. The session is kept in React state, so refreshing the page returns to `/login`.

---

## Features

- Current weather for the browser location or a selected city.
- Localized date and time for the city's timezone (English and Persian calendars).
- Daily high/low temperatures derived from the 3-hourly forecast.
- Average monthly temperature line chart (January–December) from historical data.
- 14-day forecast in a touch-friendly slider.
- English and Persian UI with complete RTL support.
- Light and dark themes, persisted per user and kept on the login screen after logout.
- Per-user preferences: language, theme, and preferred city.
- Loading skeletons, empty states, and duplicate-safe error toasts.
- Responsive layout for mobile, tablet, and desktop.

---

## Tech Stack

| Area | Technology |
| --- | --- |
| UI framework | React 19 |
| Language | TypeScript 6 (strict mode) |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 + MUI 9 (Emotion) |
| Charts | MUI X Charts |
| Slider | Swiper |
| Data fetching | TanStack Query 5 + axios |
| Routing | React Router 8 |
| Internationalization | i18next + react-i18next |
| Notifications | react-hot-toast |
| Icons | MUI Icons |
| Fonts | Roboto (`@fontsource/roboto`) |

---

## Requirements

- **Node.js** `20.19+` or `22.12+` (required by Vite 8)
- **npm** 10+ (a `package-lock.json` is included)
- A modern browser with `navigator.geolocation` and `Intl.DateTimeFormat`
- An **OpenWeatherMap API key** — [create one here](https://home.openweathermap.org/api_keys)

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd weather_dashboard_nadinsoft
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

```bash
# macOS / Linux
cp .env.example .env

# Windows (PowerShell)
Copy-Item .env.example .env
```

Open `.env` and add your key:

```text
VITE_OPEN_WEATHER_MAP_API_KEY=your_openweathermap_api_key
```

### 4. Start the development server

```bash
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

> Geolocation works on `localhost` without HTTPS. On any other host it requires HTTPS.

---

## Environment Variables

The project reads a single variable at build time.

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_OPEN_WEATHER_MAP_API_KEY` | Yes | API key for OpenWeatherMap current weather, 3-hourly forecast, and reverse geocoding. |

### `.env` vs `.env.example`

| File | Committed | Purpose |
| --- | --- | --- |
| `.env` | No (gitignored) | Your real key and local settings. |
| `.env.example` | Yes | A safe template listing the required variable names with placeholder values. |

The `.gitignore` rule is:

```text
.env*
!.env.example
```

New contributors copy `.env.example` to `.env` and fill in their own key. Never commit `.env`.

> **Important:** Variables prefixed with `VITE_` are embedded into the client bundle. Treat this key as public and restrict it by domain/IP in the OpenWeatherMap dashboard. If a key is exposed, rotate it.

Open-Meteo endpoints do not require a key.

---

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `npm run dev` | Start the Vite development server with HMR. |
| `build` | `npm run build` | Type-check with `tsc -b` and build for production. |
| `preview` | `npm run preview` | Serve the production build locally. |
| `lint` | `npm run lint` | Run ESLint over the repository. |
| `typecheck` | `npm run typecheck` | Type-check without emitting files. |

There is no test suite configured in this project.

---

## Project Structure

```text
weather_dashboard_nadinsoft/
├── public/
│   └── favicon.svg               # Static favicon (copy of the cloudy illustration)
├── src/
│   ├── assets/
│   │   └── img/                  # Logos, weather illustrations, login artwork
│   ├── caches/
│   │   └── emotionCache.ts       # LTR and RTL Emotion caches
│   ├── components/
│   │   ├── LoginPage.tsx         # Name login, language and theme entry point
│   │   ├── HomePage.tsx          # Location resolution and dashboard composition
│   │   ├── Navbar.tsx            # Logo, location selector, settings
│   │   ├── NavbarSelectBox.tsx   # City dropdown
│   │   ├── NavbarSetting.tsx     # Theme, language, logout popover
│   │   ├── CurrentWeatherBox.tsx # Current conditions card
│   │   ├── AvgMonthlyTempBox.tsx # Monthly temperature chart card
│   │   ├── TwoWeeksForecastBox.tsx  # Forecast slider container
│   │   ├── TwoWeeksForecastCard.tsx # Single forecast day card
│   │   └── Footer.tsx            # Company info, contact, date/time
│   ├── config/
│   │   └── api.ts                # Shared API base URLs and API key
│   ├── contents/
│   │   ├── location.ts           # Built-in cities
│   │   ├── currentWeatherBoxContents.ts
│   │   └── avgMonthlyTempBoxContents.ts
│   ├── context/
│   │   ├── AuthContext.tsx       # Auth context definition
│   │   ├── AuthProvider.tsx      # In-memory auth state
│   │   └── useAuth.ts            # Auth hook
│   ├── hooks/
│   │   ├── useCurrentWeatherData.ts
│   │   ├── useThreeHourlyForecast.ts
│   │   ├── useAvgDailyTempData.ts
│   │   ├── useTwoWeekForecastData.ts
│   │   └── useReverseGeocoding.ts
│   ├── locales/
│   │   ├── en/translation.json   # English strings
│   │   └── fa/translation.json   # Persian strings
│   ├── routes/
│   │   ├── AppRouter.tsx         # Route table
│   │   └── ProtectedRoute.tsx    # Auth guard
│   ├── types/
│   │   ├── apiTypes.ts           # API response types
│   │   ├── forecastTypes.ts      # Forecast response types
│   │   ├── homeBoxesPropsType.ts # Shared widget props
│   │   ├── locationsType.ts      # City shape
│   │   └── mui.d.ts              # MUI palette augmentation
│   ├── utils/
│   │   ├── chooseWeatherImage.ts # Condition/code → image mapping
│   │   ├── date.ts               # Browser date/time formatting
│   │   ├── getAvgMonthlyTemp.ts  # Daily data → monthly averages
│   │   ├── getDailyTemps.ts      # Today's min/max from 3-hourly data
│   │   ├── getLocationDate.ts    # City-local date/time formatting
│   │   ├── getLocalizedMonths.ts # Localized month labels
│   │   ├── getUserLocation.ts    # Browser geolocation wrapper
│   │   ├── storage.ts            # Safe localStorage helpers
│   │   ├── storageKeys.ts        # Central storage key names
│   │   ├── userPreferences.ts    # Per-user preference storage
│   │   └── validateName.ts       # Name validation
│   ├── App.tsx                   # Query client and global providers
│   ├── Root.tsx                  # Theme, direction, i18n, router setup
│   ├── i18n.ts                   # i18next initialization
│   ├── index.css                 # Tailwind theme tokens and Swiper styles
│   ├── main.tsx                  # Application entry point
│   ├── theme.ts                  # MUI light/dark themes
│   └── vite-env.d.ts             # Typed environment variables
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## Application Architecture

### Bootstrap and Providers

`src/main.tsx` loads global CSS, the Roboto font, and initializes i18next before rendering. The provider order in `src/Root.tsx` is:

```text
CacheProvider (LTR/RTL Emotion cache)
└── ThemeProvider (MUI light/dark + CSS variables)
    └── CssBaseline
        └── BrowserRouter
            └── AuthProvider
                └── App
                    └── QueryClientProvider
                        ├── AppRouter
                        └── Toaster
```

`src/App.tsx` configures TanStack Query:

- `refetchOnWindowFocus: false`
- `staleTime: 5 minutes`
- retries are skipped for `400`, `401`, `403`, and `404`; other errors are retried up to twice.

### Routing and Access Control

| Path | Access | Behavior |
| --- | --- | --- |
| `/login` | Public | Login screen. |
| `/` | Protected | Dashboard. Redirects to `/login` when unauthenticated. |
| `/home` | Public | Redirects to `/` (kept for old links). |
| `*` | Public | Redirects to `/`. |

`ProtectedRoute` renders its child route only when `isAuthenticated` is true; otherwise it navigates to `/login`.

### Authentication

Authentication is intentionally minimal:

- A user enters a name; `validateName` checks length and allowed characters (letters, combining marks, spaces, hyphens, apostrophes, and the Persian ZWNJ).
- `AuthProvider` keeps `isAuthenticated` and `userName` in React state.
- Refreshing the page resets the session and returns to `/login`.
- The selected city is cleared on login so geolocation can run from the current position.

This is a profile selector, not a real authentication system. Do not rely on it for security.

### User Preferences and Storage

Preferences are stored per user, keyed by the normalized name:

```text
userPreferences:<encodeURIComponent(name.trim().toLowerCase())>
```

Stored shape:

```json
{
  "name": "Ada",
  "language": "en",
  "theme": "dark",
  "location": "Berlin"
}
```

`src/utils/userPreferences.ts` also performs a one-time migration from the older single-user `userPreferences` key.

All `localStorage` keys are defined in `src/utils/storageKeys.ts`:

| Key | Owner | Purpose |
| --- | --- | --- |
| `appLanguage` | `i18n.ts` | Last selected UI language, used before login. |
| `selectedLocation` | `HomePage` | Manually selected city name. Cleared on login/logout. |
| `mui-mode` | MUI `useColorScheme` | Persisted light/dark mode. |
| `userPreferences:<name>` | `userPreferences.ts` | Per-user language, theme, city. |
| `userPreferences` | `userPreferences.ts` | Legacy record; migrated and removed. |

`src/utils/storage.ts` wraps reads and writes in `try/catch` so private browsing or a full quota cannot crash the app.

### Location Resolution

`HomePage` resolves coordinates in this order:

1. On login, `selectedLocation` is cleared.
2. If a city is cached in `selectedLocation`, its coordinates are used immediately.
3. Otherwise, the browser's position is requested through `getUserLocation()` (`enableHighAccuracy`, 10 s timeout, 5 min maximum age).
4. Selecting a city stores its name in `selectedLocation` and in the user's preferences.
5. Reverse geocoding is skipped when a city was selected manually, because its name is already known.

The location dropdown currently contains the cities defined in `src/contents/location.ts`.

### Data Fetching

Each data source has its own hook:

| Hook | Query key | Source |
| --- | --- | --- |
| `useCurrentWeatherData` | `current-weather-data` | OpenWeatherMap current weather |
| `useThreeHourlyForecast` | `three-hourly-forecast` | OpenWeatherMap 3-hour forecast |
| `useAvgDailyTempData` | `average-Daily-temperature` | Open-Meteo archive |
| `useTwoWeekForecastData` | `two-week-forecast` | Open-Meteo forecast |
| `useReverseGeocoding` | `reverse-geocoding` | OpenWeatherMap reverse geocoding |

All hooks are disabled until both latitude and longitude are available. Requests are typed with the interfaces in `src/types/apiTypes.ts` and `src/types/forecastTypes.ts`.

Shared base URLs and the API key live in `src/config/api.ts`.

### Weather Widgets

| Widget | Data | Notes |
| --- | --- | --- |
| `CurrentWeatherBox` | Current weather + 3-hourly forecast | Shows location, city-local date/time, temperature, feels-like, condition, and today's high/low computed from 3-hourly entries. |
| `AvgMonthlyTempBox` | Open-Meteo archive | Aggregates daily mean temperatures into monthly averages and renders a January–December line chart. The archive is queried from January 1 to five days ago. |
| `TwoWeeksForecastBox` | Open-Meteo daily forecast | Renders 14 daily cards in a Swiper slider with navigation. |
| `Footer` | — | Company text, contact link, and browser-local date/time. |

Weather artwork is selected in `src/utils/chooseWeatherImage.ts`, which maps both OpenWeatherMap condition names and Open-Meteo WMO codes to local images.

### Theming and Dark Mode

- `src/theme.ts` defines MUI `light` and `dark` color schemes using CSS variables with `colorSchemeSelector: "class"`.
- Tailwind reads the same `.dark` class through the custom variant in `src/index.css`:

  ```css
  @custom-variant dark (&:where(.dark, .dark *));
  ```

- Custom palette keys (`customBackground`, `customBorder`, `customText`) are declared in `src/types/mui.d.ts`.
- MUI persists the selected mode under `mui-mode`. `Root.tsx` sets `defaultMode="light"`.
- Logging out does not reset the theme, so the login screen keeps the active theme. Logging in applies the saved preference for that name; a new name gets the defaults (light theme).

### Internationalization and RTL

- `src/i18n.ts` registers `en` and `fa`, reads `appLanguage`, and updates `<html lang dir>` on every language change.
- Persian uses the `fa-IR-u-ca-persian-nu-latn` locale for Persian calendar dates.
- `Root.tsx` selects the RTL Emotion cache when the language is Persian, so MUI styles are mirrored correctly.
- Translations live in `src/locales/<language>/translation.json`.

### Error Handling

- Every data widget shows a skeleton while loading, a “no location” state, a generic error card, and a toast on request failure.
- Toasts use stable IDs, so the same error is not stacked repeatedly when the language changes.
- Name validation returns translation keys, so messages update immediately when the language switches.
- Storage failures are swallowed by the safe storage helpers.

---

## Data Sources and API Reference

| Provider | Endpoint | Used for | Key required |
| --- | --- | --- | --- |
| OpenWeatherMap | `GET /data/2.5/weather` | Current conditions | Yes |
| OpenWeatherMap | `GET /data/2.5/forecast` | 3-hourly forecast (today's high/low) | Yes |
| OpenWeatherMap | `GET /geo/1.0/reverse` | Coordinates → city name | Yes |
| Open-Meteo | `GET /v1/forecast` | 14-day daily forecast | No |
| Open-Meteo | `GET /v1/archive` | Historical daily mean temperatures | No |

All requests use metric units. Open-Meteo requests use `timezone: "auto"`.

Useful references:

- [OpenWeatherMap API docs](https://openweathermap.org/api)
- [Open-Meteo forecast API](https://open-meteo.com/en/docs)
- [Open-Meteo archive API](https://open-meteo.com/en/docs/historical-weather-api)

---

## Customization Guides

### Add a city

1. Add an entry to `src/contents/location.ts`:

   ```ts
   {
     name: "Tokyo",
     lat: 35.6762,
     lon: 139.6503,
   },
   ```

2. Optionally add translations for the name in `src/locales/en/translation.json` and `src/locales/fa/translation.json` under both `navbar` and `weather.currentWeather`:

   ```json
   "Tokyo": "Tokyo"
   ```

The city appears in the dropdown automatically.

### Add a language

1. Create `src/locales/<code>/translation.json`.
2. Register it in `src/i18n.ts`.
3. Extend `LanguagePreference` in `src/utils/userPreferences.ts`.
4. Update the direction logic in `src/i18n.ts` and `src/Root.tsx` if the language is RTL.
5. Add the option to the language selectors in `LoginPage` and `NavbarSetting`.

### Change theme colors

- MUI palette values: `src/theme.ts`
- Tailwind tokens: `src/index.css` (`@theme` block)
- Type declarations: `src/types/mui.d.ts`

Keep the MUI and Tailwind values in sync so both styling systems agree.

### Change the default theme

- `defaultMode` in `src/Root.tsx`
- The `theme: "light"` fallback in `LoginPage.tsx` for new users

---

## Build and Deployment

Build the production bundle:

```bash
npm run build
```

The output is written to `dist/`. Preview it locally with:

```bash
npm run preview
```

### Set the API key for the build

Vite reads `.env` at build time. On a hosting provider, add `VITE_OPEN_WEATHER_MAP_API_KEY` as an environment variable for the build step.

### SPA fallback is required

The app uses client-side routing. The host must serve `index.html` for unknown paths.

**Netlify** — `public/_redirects`:

```text
/*  /index.html  200
```

**Vercel** — `vercel.json`:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Nginx**:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

**Apache** — `.htaccess`:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ /index.html [L]
```

### Subdirectory deployments

If the app is served from a sub-path (for example `https://example.com/weather/`), set `base` in `vite.config.ts`:

```ts
export default defineConfig({
  base: "/weather/",
  // ...
});
```

---

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Weather requests fail, console shows a missing key | `.env` is missing or the variable name is wrong | Copy `.env.example` to `.env` and restart `npm run dev`. |
| “Could not access your location” | Permission denied, or the site is not HTTPS | Allow location access; use HTTPS or `localhost`. |
| Blank page after refreshing a deployed route | Missing SPA fallback | Configure the rewrite shown above. |
| Dashboard stays on skeletons | Geolocation is waiting for permission or timed out | Accept the prompt, or pick a city from the dropdown. |
| Data looks stale for a few minutes | `staleTime` is 5 minutes | Reload or wait for the cache to expire. |
| Persian text renders left-to-right | `dir` was not updated | Check that `i18n.changeLanguage("fa")` runs and `<html dir>` changes. |
| Favicon missing | `public/favicon.svg` was removed | Restore the file; Vite serves `public/` at the site root. |

---

## Browser Support

The app targets evergreen browsers:

- Chrome / Edge (recent)
- Firefox (recent)
- Safari 16.4+

It relies on modern CSS (`dvh`, CSS custom properties), `Intl.DateTimeFormat` with Persian calendar support, and the Geolocation API.

---

## Security Notes

- `VITE_` environment variables are **public** in the built bundle.
- Restrict the OpenWeatherMap key by domain/IP and rotate it if it has been shared.
- The name-based login is a profile selector, not authentication. Preferences live in `localStorage` and can be edited by the user.
- Do not store secrets, tokens, or personal data in `localStorage`.
- Geolocation requires explicit browser permission and a secure context.

---

## Contributing

1. Create a feature branch.
2. Keep TypeScript strict and run the checks before opening a pull request:

   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

3. Follow the existing structure: shared logic in `src/utils` and `src/hooks`, UI in `src/components`, types in `src/types`, translations in `src/locales`.
4. Keep UI changes consistent across light/dark and LTR/RTL.

---

## License

Proprietary software. All rights reserved by **Nadin Sadr Aria Engineering Company**.

No part of this project may be copied, modified, or distributed without permission.

---

## Acknowledgements

- [OpenWeatherMap](https://openweathermap.org/) for current weather, forecasts, and geocoding.
- [Open-Meteo](https://open-meteo.com/) for historical and forecast data.
- [MUI](https://mui.com/) and [Tailwind CSS](https://tailwindcss.com/) for the UI foundation.
- [Swiper](https://swiperjs.com/) for the forecast slider.
- [TanStack Query](https://tanstack.com/query) for data fetching and caching.
- [i18next](https://www.i18next.com/) for localization.
