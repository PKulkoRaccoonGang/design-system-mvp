# my-ui

Minimal design system built with [Lit](https://lit.dev/) Web Components. Ships ES modules, works in native HTML, React 18+, and Vue 3+.

## Components

### `<ui-button>`

| Property   | Type                                       | Default     |
|------------|--------------------------------------------|-------------|
| `variant`  | `primary` \| `success` \| `danger` \| `neutral` | `neutral`   |
| `size`     | `small` \| `medium` \| `large`             | `medium`    |
| `type`     | `button` \| `submit`                       | `button`    |
| `disabled` | `boolean`                                  | `false`     |

### `<ui-alert>`

| Property   | Type                                             | Default   |
|------------|--------------------------------------------------|-----------|
| `variant`  | `primary` \| `success` \| `warning` \| `danger`  | `primary` |
| `closable` | `boolean`                                        | `false`   |
| `open`     | `boolean`                                        | `true`    |

**Event:** `ui-close` — fires when the close button is clicked. Bubbles through shadow DOM.

### `<ui-badge>`

Wraps [`sl-badge`](https://shoelace.style/components/badge) from Shoelace — inherits its accessibility (`role="status"`) and animation (pulse) while rendering with the system's design tokens.

| Property  | Type                                                          | Default     |
|-----------|---------------------------------------------------------------|-------------|
| `variant` | `primary` \| `success` \| `warning` \| `danger` \| `neutral` | `primary`   |
| `pill`    | `boolean`                                                     | `false`     |
| `pulse`   | `boolean`                                                     | `false`     |

## Installation

```bash
npm install my-ui lit @shoelace-style/shoelace
```

`lit` and `@shoelace-style/shoelace` are peer dependencies — your app must provide them.

## Importing

```js
// Individual components (recommended — tree-shakeable)
import 'my-ui/button.js';
import 'my-ui/alert.js';
import 'my-ui/badge.js';

// All components at once
import { UiButton, UiAlert, UiBadge } from 'my-ui';

// Design tokens
import 'my-ui/tokens.css';

// Types only (zero runtime cost)
import type { ButtonVariant, AlertVariant, BadgeVariant } from 'my-ui';
```

## Usage

### Plain HTML (with a bundler)

If your HTML page is served by Vite, webpack, or another bundler that resolves bare specifiers:

```html
<link rel="stylesheet" href="node_modules/my-ui/dist/tokens.css" />
<script type="module">
  import 'my-ui/button.js';
  import 'my-ui/alert.js';
</script>

<ui-button variant="primary">Save</ui-button>
<ui-alert variant="success" closable>Operation completed.</ui-alert>
```

### Plain HTML (no bundler)

To use the components in a standalone HTML file without any build tool, you need:

1. **Relative paths** to the `dist/` files (browsers cannot resolve bare `my-ui/...` specifiers).
2. An **import map** so the browser knows where to find `lit` (which our built files import).

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <link rel="stylesheet" href="./dist/tokens.css" />

  <script type="importmap">
    {
      "imports": {
        "lit":                "https://esm.run/lit",
        "lit/":               "https://esm.run/lit/",
        "lit-html":           "https://esm.run/lit-html",
        "lit-html/":          "https://esm.run/lit-html/",
        "lit-element/":       "https://esm.run/lit-element/",
        "@lit/reactive-element/": "https://esm.run/@lit/reactive-element/"
      }
    }
  </script>

  <script type="module" src="./dist/button.js"></script>
  <script type="module" src="./dist/alert.js"></script>
</head>
<body>
  <ui-button variant="primary">Save</ui-button>
  <ui-button variant="danger" size="small" disabled>Delete</ui-button>

  <ui-alert variant="success" closable>Operation completed.</ui-alert>

  <script type="module">
    document.querySelector('ui-alert').addEventListener('ui-close', () => {
      console.log('alert dismissed');
    });
  </script>
</body>
</html>
```

> **Note:** This must be served over HTTP — opening via `file://` will fail due to CORS. Use any static server: `npx serve .`

### React 18+

```tsx
import 'my-ui/tokens.css';
import 'my-ui/button.js';
import 'my-ui/alert.js';
import { useEffect, useRef } from 'react';

function App() {
  const alertRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = alertRef.current;
    if (!el) return;
    const handler = () => console.log('alert dismissed');
    el.addEventListener('ui-close', handler);
    return () => el.removeEventListener('ui-close', handler);
  }, []);

  return (
    <>
      <ui-button variant="primary" onClick={() => console.log('clicked')}>
        Save
      </ui-button>
      <ui-alert ref={alertRef} variant="danger" closable>
        Something went wrong.
      </ui-alert>
    </>
  );
}
```

> React 19+ passes events to custom elements natively. For React 18, use a ref with `addEventListener` for custom events as shown above.

### Vue 3

```vue
<script setup>
import 'my-ui/tokens.css';
import 'my-ui/button.js';
import 'my-ui/alert.js';

function handleClose() {
  console.log('alert dismissed');
}
</script>

<template>
  <ui-button variant="primary">Save</ui-button>
  <ui-alert variant="danger" closable @ui-close="handleClose">
    Something went wrong.
  </ui-alert>
</template>
```

Vue requires one config line so it treats `ui-*` tags as custom elements instead of unknown Vue components:

```ts
// vite.config.ts
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('ui-'),
        },
      },
    }),
  ],
});
```

## Design Tokens

All styling is driven by CSS custom properties defined in `tokens.css`. Load the file once and every component picks up the values through shadow DOM.

### Available tokens

| Category  | Pattern                       | Example                     |
|-----------|-------------------------------|-----------------------------|
| Color     | `--my-color-{name}-{stop}`    | `--my-color-primary-500`    |
| Radius    | `--my-radius-{size}`          | `--my-radius-md`            |
| Spacing   | `--my-spacing-{size}`         | `--my-spacing-lg`           |
| Font size | `--my-font-size-{size}`       | `--my-font-size-sm`         |
| Transition| `--my-transition-{speed}`     | `--my-transition-fast`      |
| Focus     | `--my-focus-ring`             | `--my-focus-ring`           |

### Theming

Override any token on `:root` for a global theme, or scope overrides to a container:

```css
/* Global override */
:root {
  --my-color-primary-500: #8b5cf6;
  --my-color-primary-600: #7c3aed;
  --my-color-primary-700: #6d28d9;
}

/* Scoped override */
.dark-section {
  --my-color-neutral-0: #1a1a2e;
  --my-color-neutral-900: #e0e0e0;
}
```

Components use every token with a hardcoded fallback, so they render correctly even without `tokens.css` loaded.

## Build output

```
dist/
├── index.js            0.14 kB    barrel re-exports
├── index.js.map
├── index.d.ts                     type re-exports
├── index.d.ts.map
├── button.js           4.50 kB    <ui-button>
├── button.js.map
├── button.d.ts
├── button.d.ts.map
├── alert.js            5.56 kB    <ui-alert>
├── alert.js.map
├── alert.d.ts
├── alert.d.ts.map
└── tokens.css          3.33 kB    design tokens
```

- ES modules only, unminified (consumer's bundler minifies)
- Sourcemaps for debugging
- Declaration maps for "Go to Definition" in IDEs
- `lit` is externalized — not bundled, resolved from the consumer's `node_modules`
- `sideEffects: ["**/*.css"]` enables tree-shaking of unused components

## Local Development

### Prerequisites

- Node.js 18+
- npm

### Setup

```bash
git clone <repo-url>
cd design-system-mvp
npm install
```

### Dev server

```bash
npm run dev
```

Opens `index.html` at `http://localhost:5173` with hot module replacement. Edit any file in `src/` and changes reflect instantly — no manual reload needed.

The dev page (`index.html`) includes all components, every variant, and a themed section for visual testing.

### Testing the built output

`test.html` loads from `dist/` directly (not from `src/`). Use it to verify the production build works end-to-end.

Build first, then serve the project root with any static server:

```bash
npm run build
npx serve .
```

Then open `http://localhost:3000/test.html`.

> **Note:** Opening `test.html` via `file://` will fail — browsers block ES module imports over the file protocol. You must use an HTTP server.

### Production build

```bash
npm run build
```

Runs three steps in sequence:
1. **Vite** — bundles `src/*.ts` into `dist/*.js` with sourcemaps
2. **tsc** — emits `.d.ts` and `.d.ts.map` declaration files into `dist/`
3. **cp** — copies `src/tokens.css` to `dist/tokens.css`

### Verify the build

After building, check the output:

```bash
ls -la dist/
```

You should see 13 files: 3 JS + 3 JS maps + 3 `.d.ts` + 3 `.d.ts` maps + 1 CSS.

### Framework examples

The `examples/` folder contains minimal apps showing real consumer usage:

```
examples/
├── html/       no build tool, import map + CDN
├── react/      Vite + React 18
└── vue/        Vite + Vue 3
```

**HTML** — no install needed, just serve over HTTP:

```bash
npm run build                          # build the library first
npx serve .                            # from project root
# open http://localhost:3000/examples/html/
```

**React / Vue** — each is a standalone Vite app:

```bash
cd examples/react   # or examples/vue
npm install
npm run dev
```

These reference the library via `"my-ui": "file:../../"` in their `package.json`, so they resolve imports exactly like a real consumer would.

### Project structure

```
design-system-mvp/
├── src/
│   ├── index.ts          barrel — re-exports all components
│   ├── button.ts         <ui-button> component
│   ├── alert.ts          <ui-alert> component
│   └── tokens.css        design tokens (CSS custom properties)
├── dist/                 build output (git-ignored)
├── examples/
│   ├── html/index.html   standalone HTML (import map + CDN)
│   ├── react/            Vite + React 18 app
│   └── vue/              Vite + Vue 3 app
├── index.html            dev page (Vite serves from src/)
├── test.html             production test (loads from dist/)
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### Adding a new component

1. Create `src/newcomponent.ts` following the pattern in `button.ts`
2. Re-export from `src/index.ts`
3. Add an entry in `vite.config.ts` under `build.lib.entry`
4. Add an export in `package.json` under `exports`
5. Add examples to `index.html`
6. Run `npm run build` and verify `dist/` output

### Key conventions

- Tag prefix: `ui-` (e.g. `ui-button`, `ui-alert`)
- Token prefix: `--my-` (e.g. `--my-color-primary-500`)
- Every `var()` in component CSS includes a hardcoded fallback
- All properties use `reflect: true` so they appear as HTML attributes
- Custom events use `bubbles: true` and `composed: true` to cross shadow DOM

## Tech Stack

| Tool       | Role                                        |
|------------|---------------------------------------------|
| Lit 3      | Web Component base class + templating       |
| Vite 6     | Dev server + library-mode bundler           |
| TypeScript | Type checking + declaration generation      |
