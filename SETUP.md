# Setup

## Prerequisites

- Node.js 18+
- npm
- A modern browser

## Install

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

Open the local preview URL printed by Vite, usually `http://localhost:4173`.

## Troubleshooting

- If dependencies fail to install, confirm Node.js 18+ is active.
- If the app shows old data after code changes, use the app's "Restore sample data" button or clear the site's browser storage.
- IndexedDB data is browser-specific. Opening the app in another browser starts with separate data.
- If PDF export is blocked, allow pop-ups for the local Vite URL or use the browser print dialog from Charter View.
- If `npm run preview` fails, run `npm run build` first.
