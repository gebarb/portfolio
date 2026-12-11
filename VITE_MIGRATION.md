# Migration Plan: react-scripts (CRA) → Vite

**Status:** Planned, not implemented.
**Branch context:** `experience-card-promotions`

## Why

`react-scripts@5.0.1` is the final CRA release (project EOL). It exact-pins a
dependency tree carrying **66 vulnerabilities** (1 critical, 16 high) and a long
list of deprecation warnings (`inflight`, `stable`, `@babel/plugin-proposal-*`,
`rollup-plugin-terser`, `svgo@1`, `popper.js`, `react-images`, `bootstrap@4`,
`eslint@8`, etc.). `npm audit fix` cannot help — every "fix" requires removing
react-scripts. The only real fix is replacing the build tool.

## Inventory (what CRA currently provides)

- **Build/dev server:** `react-scripts start|build|test`
- **Entry:** `src/index.tsx` → `ReactDOM.render(<App/>, #root)`
- **HTML:** `public/index.html` (no `%PUBLIC_URL%` or env-var usage found — good)
- **Polyfills:** `react-app-polyfill/ie11` + `/stable` imported in both
  `src/index.tsx` and `src/App.tsx` (react-scripts transitive dep — must be
  removed or added explicitly)
- **Browser JS:** `bootstrap/dist/js/bootstrap.min` + `jquery.easing` imported
  for side effects in `src/index.tsx` and `src/App.tsx` — Vite handles these
  fine (CJS interop)
- **Styles:** global `src/style.scss`, component scss importing Bootstrap scss
  via relative `node_modules` paths — Vite + `sass` handles this
- **TS:** `typescript@3.7.5`, `jsx: "react"` (classic runtime — React 16 has no
  `react/jsx-runtime`)
- **No tests** in `src/` (`*.test.*`/`*.spec.*` — none found)
- **Deploy:** `gh-pages` via `predeploy` → `npm run build`; `homepage: "./"`
  means relative asset paths — Vite needs `base: './'` to match
- **Lint:** `eslint . --ext .ts` script + `eslint-config-react-app` (CRA's
  config) — will need a standalone eslint flat config or drop the script

## Proposed changes

### Dependencies

- **Add:** `vite`, `@vitejs/plugin-react` (or `@vitejs/plugin-react-swc`)
- **Remove:** `react-scripts`, `react-app-polyfill` (transitive — just delete
  the imports), `eslint-config-react-app`, `eslint-webpack-plugin` chain,
  `source-map-loader`, `ts-loader` (CRA leftovers, likely unused)
- **TypeScript:** bump `typescript` 3.7 → ~5.x. Required for modern tooling
  and to silence the IDE's `target=ES5`/`moduleResolution=node10` deprecation
  errors. Will need `@types/react`/`@types/react-dom` review (currently 16.x).
- **React:** decide whether to stay on React 16 or bump to 18.
  - React 16 + `@vitejs/plugin-react`: automatic JSX runtime needs
    `react/jsx-runtime` (React 17+). Either configure classic runtime
    (`esbuild.jsx: 'transform'` without the react plugin's refresh, or
    `@vitejs/plugin-react` with classic runtime) or upgrade React.
  - **Recommendation:** bump to React 18 — it's a small app, `ReactDOM.render`
    still works (legacy mode, deprecation warning), and it unlocks Fast
    Refresh. Alternatively stay on 16 with classic JSX and no Fast Refresh.

### Config files

- **`vite.config.ts`** (new):
  ```ts
  import { defineConfig } from 'vite'
  import react from '@vitejs/plugin-react'

  export default defineConfig({
    base: './',               // match CRA "homepage": "./" for gh-pages
    plugins: [react()],
  })
  ```
- **`index.html`** at repo root (Vite convention) — adapt from
  `public/index.html`, add `<script type="module" src="/src/index.tsx">`.
  `public/` stays as-is for static assets (`img/`, favicon if any).
- **`tsconfig.json`:** update for Vite (`moduleResolution: "bundler"`,
  `module: "ESNext"`, `jsx: "react-jsx"` if React 18, `types: ["vite/client"]`,
  add `"ignoreDeprecations": "6.0"` if staying on older target — or modernize
  target/lib).
- **`package.json` scripts:**
  - `"dev": "vite"` / `"start": "vite"` (keep `start` for familiarity)
  - `"build": "vite build"` (outputs to `dist/` — update gh-pages deploy path
    or set `build.outDir: 'build'` to keep the existing `build/` convention)
  - `"preview": "vite preview"`
  - `"test"`: remove or replace with `vitest` if tests are ever added
  - remove `eject`, `lint` (or rewire to standalone eslint)

### Source changes (minimal)

- Delete the two `react-app-polyfill/*` import lines in `src/index.tsx` and
  `src/App.tsx`.
- `src/react-app-env.d.ts` references `react-scripts` types — delete or
  replace with `/// <reference types="vite/client" />`.
- Everything else (JSX, scss, redux, react-bootstrap) should work unchanged.

## IDE / TypeScript version mismatch (pre-migration gotcha)

The editor's bundled TypeScript (6.x-era) is much newer than the project's
pinned `typescript@3.9.10`, which produces phantom diagnostics that don't
reflect what CRA actually builds:

- **TS2882** — "Cannot find module or type declarations for side-effect
  import" on `import "./style.scss"` / `animate.css` / `normalize.css`.
  `react-app.d.ts` only declares `*.module.scss`, not plain `.scss`. Fixed
  project-wide by `src/styles.d.ts` (ambient `*.css`/`*.scss`/`*.sass`
  declarations). Harmless to keep after migration, but likely redundant once
  `vite/client` types are referenced (they declare CSS/asset modules).
- **Deprecation errors** on `target: "es5"` and `moduleResolution: "node"` —
  flagged for removal in TS 7.0. These options are correct for CRA/TS 3.9;
  do NOT "fix" them pre-migration (`"ignoreDeprecations": "6.0"` is unknown
  to TS 3.9 and will itself error). They resolve naturally when TypeScript
  is bumped to 5.x and tsconfig is modernized (see Config files above).

**Interim workaround:** point the editor at the workspace TypeScript
(`node_modules/typescript`, v3.9.10) via "TypeScript: Select TypeScript
Version" → "Use Workspace Version". Caveat: TS 3.9 can't parse some modern
`@types/*` packages (e.g. `@types/babel__traverse`), so `tsc --noEmit`
directly already fails pre-migration — another reason the IDE-on-workspace-
TS option is imperfect until dependencies are bumped.

## Remaining dependency deprecations (independent of bundler)

Even after Vite, these direct deps still warn:

| Package | Status | Options |
|---|---|---|
| `bootstrap@4` + `popper.js` | Deprecated (v4 EOL) | Upgrade to `bootstrap@5` + `react-bootstrap@2.x` — visual/markup changes possible; or accept the warning (v4 still works) |
| `react-images@0.6.7` | Deprecated beta | Upgrade to `1.1.0-beta.4` (check API changes — used for gallery/modal) or replace with `yet-another-react-lightbox` |
| `react-router-dom@5` | Old major | Only used for `Link`/routing-lite? Check usage; upgrade to v6/v7 or replace with plain anchors if only hash-scroll is needed |
| `react@16`, `react-dom@16` | Old | Covered above (recommend 18) |
| `@types/react-router@5` | Stale types | Remove if react-router isn't actually used at runtime |
| `typescript@3.7` | Ancient | Bump to 5.x (see above) |
| `react-typed`, `typed.js` | Unmaintained-ish | Works; replace with `typewriter-effect` if desired (optional) |

## Verification checklist

- [ ] `npm run dev` — app renders, nav smooth-scroll works, images load
- [ ] `npm run build` — clean build, reasonable bundle size
- [ ] Deploy preview on gh-pages staging (relative `base: './'` paths work)
- [ ] `npm audit` → target 0 vulnerabilities (Vite tree is far smaller; any
      stragglers handled with `overrides` or direct upgrades)
- [ ] Spot-check: experience cards + promotions watermark, portfolio grid,
      contact mailto links

## Effort estimate

Half a day-ish: most time on React/TS version bumps and verifying the
react-bootstrap 1.0.0-beta UI still looks right. The bundler swap itself is
mechanical.
