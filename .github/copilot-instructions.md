# Copilot / AI Agent Instructions

Purpose: give an AI code assistant the minimal, concrete context to be productive in this repo.

- **Project type:** Vite + React single-page app using the SWC React plugin for fast refresh.
- **Primary workflow commands:** `npm install`, `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`.

Big picture
- Vite serves `src/main.jsx` which mounts the app into the DOM node with id `root` ([index.html](index.html#L1-L12)).
- The React entry is [src/main.jsx](src/main.jsx#L1-L12). The root component is `App` in [src/App.jsx](src/App.jsx#L1-L20).
- Global styles live in [src/index.css](src/index.css#L1-L80) and are imported from `main.jsx`.
- Build and dev behavior is controlled by Vite config: [vite.config.js](vite.config.js#L1-L20) which uses `@vitejs/plugin-react-swc`.

Key files to read first
- [package.json](package.json#L1-L120): scripts and dependencies (dev: `vite`, plugin is `@vitejs/plugin-react-swc`).
- [vite.config.js](vite.config.js#L1-L20): plugin setup for SWC/React.
- [index.html](index.html#L1-L20): DOM mount point and module entry.
- [src/main.jsx](src/main.jsx#L1-L12) and [src/App.jsx](src/App.jsx#L1-L20): app bootstrap and root component.
- [src/index.css](src/index.css#L1-L80): base styles and dark/light rules.

Project-specific conventions and patterns
- Components are simple default-exported function components (see `App` in [src/App.jsx](src/App.jsx#L1-L20)).
- `main.jsx` uses `createRoot(...).render(<StrictMode><App/></StrictMode>)` — follow this pattern for top-level mounting.
- Global CSS is imported once in `main.jsx`; prefer local component CSS modules only if added explicitly.
- The project uses ES modules (`"type": "module"` in package.json) — use `import`/`export` consistently.

Linting, builds, and debugging
- Dev server: `npm run dev` (Vite with HMR). Use browser devtools for runtime debugging.
- Build: `npm run build` to produce production assets via Vite.
- Lint: `npm run lint` runs `eslint .` — project includes ESLint devDependencies; respect existing rules.

Integration notes and caveats
- The template uses `@vitejs/plugin-react-swc`. The repository README notes React Compiler incompatibility with SWC; avoid switching the plugin without checking compatibility.
- There is a sibling template folder `vite-project/` containing a parallel sample — only modify it if intentionally updating example templates.

When editing or adding files
- Keep entry points and import paths stable: `index.html` expects `/src/main.jsx`.
- Preserve `createRoot` + `StrictMode` mounting unless intentionally changing lifecycle behavior.
- Add tests only if a test runner is introduced — none exist by default.

If you need more context
- Open the files listed in "Key files to read first"; they contain the minimal run/build/lint instructions the project uses.

If you update this file
- Merge existing content conservatively: preserve scripts, commands, and any repository-specific notes.

Questions for the maintainer
- Should I add testing instructions or a recommended Node version to `package.json`? Please advise.
