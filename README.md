# Boilerplate for NetSuite + Vue 3

This template should help get you started developing NetSuite's suitelet in Vue 3 and it's designed specifically for Mailplus Pty ltd.

## Initializing a New Project

Run the setup script to initialize the project. It will prompt you for details
and automatically update the relevant files:

```sh
node setup.mjs
```

The script will ask for:

1. **Project name** — 1–2 words, letters only (e.g. `Invoice Portal`). Used to
   set the `package.json` name, NetSuite `projectName`, page title, and README heading.
2. **Your full name** — written into the SuiteScript comment blocks.
3. **Your email address** — saved to `.env` and `.env.example` as `VITE_NS_AUTHOR_EMAIL`.
4. **Project description** — replaces the description line in `README.md`.

Once complete, `npm install` is run automatically.

## Development

```sh
npm run dev      # Start Vite dev server (hot-reload)
npm run build    # Build and upload dist/index.html to NetSuite
npm run lint     # ESLint with auto-fix
```
