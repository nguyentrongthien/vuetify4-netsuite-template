# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Vue 3 + Vuetify template for building NetSuite Suitelet pages. The app is compiled into a **single HTML file** (via `vite-plugin-singlefile`) and uploaded to NetSuite's file cabinet. It communicates with NetSuite via Suitelet HTTP GET/POST requests.

## Commands

```sh
npm run dev          # Start Vite dev server
npm run build        # Build and auto-upload dist/index.html to NetSuite (runs postbuild)
npm run lint         # ESLint with auto-fix
npm run format       # Prettier format src/

# Upload SuiteScripts directly (bundles dependencies via esbuild, injects env vars, renames files)
npm run upload-suitelet    # Upload SuiteScripts/suitelet_script.js
npm run upload-client      # Upload SuiteScripts/client_script.js
npm run upload-mr.script   # Upload SuiteScripts/mare_script.js

npm run test:unit    # Run Vitest tests
```

## Environment Variables

Copy `.env.example` to `.env`. Required vars for upload:
- `VITE_NS_AUTHENTICATION` or OAuth vars (`VITE_NS_KEY`, `VITE_NS_SECRET`, `VITE_NS_CONSUMER_TOKEN`, `VITE_NS_CONSUMER_SECRET`, `VITE_NS_REALM`)
- `VITE_NS_RESTLET_URL` — URL of the RESTlet used for file uploads
- `VITE_GOOGLE_MAP` — injected into `index.html` at build time

All `VITE_*` env vars are injected into SuiteScripts at upload time (replacing `import.meta.env.VITE_*` with literal values).

## Architecture

### Build & Deployment Flow

1. `npm run build` → Vite bundles everything into `dist/index.html` (single file)
2. `postbuild` hook runs `netsuite.upload.mjs` → uploads the HTML file to NetSuite
3. Script filenames are derived from `package.json > netsuite` fields:
   - `projectName` + `suffixName` → `mp_sl_{projectName}_{suffixName}.js` etc.
   - Override with `suiteletFilename`, `clientFilename`, `scheduledScriptName`, `mapReduceScriptName`

### Vue App Structure

- **`src/App.vue`** — Root component. Renders app bar, left/right navigation drawers, `<MainView>`, and `<GlobalDialog>`. Calls `mainStore.init()` on mount.
- **`src/views/Main.vue`** — Tab router: iterates `mainStore.mainTabOptions` and dynamically renders the active tab component.
- **`src/stores/main.js`** — Central state: page title, app bar, drawers, tab management. `init()` reads URL params and calls `useUserStore().init()`.
- **`src/stores/user.js`** — User identity/role. When not on `app.netsuite.com` (dev mode), uses hardcoded test user ID and role.
- **`src/stores/global-dialog.js`** — Global modal/dialog with modes: `displayBusy`, `displayError`, `displayInfo`, `displayProgress`, `displayConfirmation` (returns a Promise resolving 0/1).

### Adding a New Tab/View

1. Create a component in `src/views/`
2. Import it in `src/views/Main.vue` and add to `components`
3. Add an entry to `mainTabOptions` in `src/stores/main.js`

### HTTP Utility (`src/utils/http.mjs`)

Wraps `superagent` for Suitelet communication. Automatically reads `script` and `deploy` params from the current URL. Auto-displays error popup via `useGlobalDialog` on failure (suppress with `options.noErrorPopup: true`).

```js
import http from '@/utils/http.mjs';
await http.get('operationName', { param1: value });
await http.post('operationName', { body: data });
```

### SuiteScripts (`SuiteScripts/`)

- **`suitelet_script.js`** — NetSuite Suitelet (server-side). Handles GET (serves HTML or responds to `requestData`) and POST requests. Uses `@NApiVersion 2.1`.
- **`client_script.js`** — NetSuite Client Script, attached to the inline form rendered by the Suitelet.
- Contain placeholder variables (`var htmlTemplateFilename;`, `var clientScriptFilename;`) that are replaced with actual filenames by `netsuite.upload.mjs` during upload.
- Can import from `src/` using the `@` alias (resolved by esbuild at upload time).

### Plugins

- **Vuetify** — auto-imported, SCSS config at `src/styles/settings.scss`
- Optional plugins (not registered by default): `src/plugins/ag-grid.js`, `src/plugins/echarts.js`, `src/plugins/xlsx.js`

## Key Conventions

- **Path alias**: `@/` maps to `./src/` (configured in `jsconfig.json`)
- **Validation rules**: Declarative string-based rules in `src/utils/utils.mjs` (e.g., `"required|email:company"`)
- **Dialog widths**: Use `getDialogWidth()` from utils for responsive dialog sizing via Vuetify breakpoints
- **AG Grid customization**: Custom cell renderers, filters, and column defs live alongside views in `src/views/master-list/`
- **Grid state**: Column selection, order, and search persisted in localStorage
- **Vuetify theme**: Custom colors (primary: `#095c7b`, secondary: `#eaf044`), Australian locale
- **Environment config**: Copy `.env.example` to `.env` for NetSuite credentials, Google Maps, Twilio, and Short.io API keys
- **Code indentation**: 4 spaces
- **Single-line blocks**: `if (condition) return value;` but also applied to other keywords like while, for, etc.
- **Semicolons**: Always
- **Trailing commas**: Always
- **Single quotes**: Always
