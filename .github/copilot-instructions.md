# Copilot Instructions for delta-vercel-app

## Project Overview

- **Stack:** Svelte 5, TypeScript, Vite, SCSS
- **Purpose:** Minimal template for rapid Svelte + TS development with Vite. Not SvelteKit, but structured for easy migration.
- **Key Files:**
  - `src/App.svelte`: Main app shell, imports assets and core components
  - `src/lib/Counter.svelte`: Example stateful component
  - `src/main.ts`: App entrypoint, uses Svelte's `mount()`
  - `src/app.scss` & `src/styles/tokens.scss`: Global styles and design tokens
  - `vite.config.ts`: Vite config, SCSS preprocessor, alias `@` → `/src`
  - `svelte.config.js`: Svelte preprocessor config
  - `vitest.config.ts`: Vitest configuration for testing with Svelte 5
  - `src/test-setup.ts`: Test setup file for Vitest
  - `.vscode/settings.json`: VS Code workspace settings for Test Explorer

## Architecture & Patterns

- **Component Structure:**
  - All UI logic in `.svelte` files, TypeScript preferred
  - Shared components in `src/lib/`
  - Assets in `src/assets/`
- **State Management:**
  - Use Svelte's built-in reactivity (`$state`, stores if needed)
  - Example: `Counter.svelte` uses `$state(0)` for local state
- **Styling:**
  - SCSS with global tokens (`src/styles/tokens.scss`)
  - Use `@use './styles/tokens' as *;` in SCSS files
- **Aliases:**
  - Use `@` for imports from `/src` (see `vite.config.ts`)

## Developer Workflows

- **Dev Server:** `npm run dev` (default port 5173)
- **Build:** `npm run build` (output to `dist/`)
- **Preview:** `npm run preview` (serves production build)
- **Type Checking:** `npm run check` (runs `svelte-check` and `tsc`)
- **Testing:** `npm test` (runs Vitest with jsdom environment)
- **Test UI:** `npm run test:ui` (opens Vitest UI in browser)
- **Test Coverage:** `npm run test:coverage` (generates coverage report)
- **Recommended IDE:** VS Code + Svelte extension

## Testing Configuration

- **Test Runner:** Vitest
- **Testing Library:** @testing-library/svelte 5.x
- **Environment:** jsdom
- **Test Files:** `src/**/*.{test,spec}.{ts,js}`
- **Setup:** `src/test-setup.ts` (global mocks and browser environment setup)

### Testing Svelte 5 Components

When testing Svelte 5 components, ensure proper configuration to avoid `lifecycle_function_unavailable` errors:

- **Vitest Config:** Use `runes: true` and `prebundleSvelteLibraries: true`
- **SS Configuration:** Set `ssr.noExternal` to include `@testing-library/svelte` and `svelte`
- **Cache:** Clear Vite cache with `rm -rf node_modules/.vite node_modules/.vitest` if tests fail

## VS Code Test Explorer Setup

To make TypeScript Svelte tests visible in VS Code Test Explorer:

### 1. Required Extensions

- **Vitest** (or Test Explorer UI)
- **Svelte for VS Code**
- **TypeScript Importer**

### 2. VS Code Workspace Settings

Create `.vscode/settings.json`:

```json
{
  "vitest.enable": true,
  "vitest.commandLine": "npm run test",
  "typescript.preferences.includePackageJsonAutoImports": "on",
  "testExplorer.useNativeTesting": true,
  "testing.automaticallyOpenPeekView": "never",
  "testing.followRunningTest": true,
  "testing.openTesting": "neverOpen"
}
```

### 3. Package.json Scripts

```json
{
  "scripts": {
    "test": "vitest",
    "test:run": "vitest run",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

### 4. Test File Structure

```
src/
  lib/
    Counter.test.ts
    Counter.svelte
    counterMachine.test.ts
  test-setup.ts
```

## Conventions & Gotchas

- **TypeScript:**
  - `allowJs` enabled for `.js` and `.svelte` files (see `tsconfig.app.json`)
  - Use triple-slash references for type info
- **HMR:**
  - HMR state preservation is disabled by default (see README)
  - For persistent state, use Svelte stores
- **SCSS Tokens:**
  - All design tokens in `src/styles/tokens.scss`
  - Reference tokens via SCSS variables (e.g., `$color-primary`)
- **Aliases:**
  - Use `@` for imports from `/src` (e.g., `import App from '@/App.svelte'`)

## External Integrations

- No backend or API integration by default
- Static assets in `src/assets/` and `public/`

## Example Patterns

### Component Usage

```svelte
<script lang="ts">
  import Counter from '@/lib/Counter.svelte'
</script>
<Counter />
```

### SCSS Styling

```scss
@use "./styles/tokens" as *;
.app-container {
  color: $color-primary;
}
```

### Testing Components

```typescript
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/svelte";
import Counter from "./Counter.svelte";

describe("Counter Component", () => {
  it("should render with initial count 0", () => {
    render(Counter);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("should increment count when increment button is clicked", async () => {
    render(Counter);
    const incrementButton = screen.getByRole("button", { name: "+" });

    await fireEvent.click(incrementButton);
    expect(screen.getByText("1")).toBeInTheDocument();
  });
});
```

### Test Setup File (src/test-setup.ts)

```typescript
import "@testing-library/jest-dom";
import { vi } from "vitest";

// Mock dla globalnych obiektów przeglądarki
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
```

---

If any conventions or workflows are unclear, please ask for clarification or examples from the codebase.
