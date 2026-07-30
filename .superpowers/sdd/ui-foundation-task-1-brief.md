# Dashboard UI Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the project’s Tailwind pipeline and install daisyUI 5 before role agents generate redesigned workspace JSX.

**Architecture:** Migrate the shared build pipeline once, before parallel role work, using Tailwind CSS 4’s PostCSS plugin and CSS-first setup. Add one light Tashkeel daisyUI theme that maps semantic colors to the already approved visual language; role shells remain separate.

**Tech Stack:** Next.js 16, Tailwind CSS 4, `@tailwindcss/postcss`, daisyUI 5, PostCSS

## Global Constraints

- This task changes build configuration only; it does not introduce a shared role shell.
- Existing pages must retain their current appearance after migration.
- Tashkeel palette: Paper `#fbfbf9`, Ink `#0f172a`, Emerald `#059669`, Forest `#047857`, Orange `#f97316`, Danger `#dc2626`.
- Use semantic daisyUI colors in redesigned components: primary for the principal action, success for approved/healthy, warning for pending/aging, error for destructive/high-risk, and base colors for most surfaces.
- Preserve Inter because matching the established student workspace takes priority over introducing unrelated typography.

---

### Task 1: Tailwind 4 and daisyUI 5 Build Pipeline

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `postcss.config.js` or the existing PostCSS configuration file
- Modify: `app/globals.css`
- Create: `app/ui-foundation.test.mjs`

**Interfaces:**
- Produces: Tailwind CSS 4 utilities and daisyUI 5 semantic component/color classes for all later role plans
- Preserves: existing CSS variables used by shadcn-style components

- [ ] **Step 1: Write the failing build-contract test**

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('uses Tailwind 4 with the Tashkeel daisyUI theme', () => {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const css = fs.readFileSync('app/globals.css', 'utf8');
  const postcss = fs.readFileSync('postcss.config.js', 'utf8');

  assert.match(pkg.dependencies.tailwindcss ?? pkg.devDependencies.tailwindcss, /^4\./);
  assert.match(pkg.devDependencies.daisyui, /^5\./);
  assert.ok(pkg.devDependencies['@tailwindcss/postcss']);
  assert.match(postcss, /@tailwindcss\/postcss/);
  assert.match(css, /@import ['"]tailwindcss['"]/);
  assert.match(css, /@plugin ['"]daisyui['"]/);
  assert.match(css, /name:\s*['"]?tashkeel/);
});
```

- [ ] **Step 2: Run test and verify RED**

Run: `node --test app/ui-foundation.test.mjs`

Expected: FAIL because the repository uses Tailwind CSS 3 and has no daisyUI package/theme.

- [ ] **Step 3: Upgrade packages**

Run:

```powershell
npm install -D tailwindcss@^4 @tailwindcss/postcss@latest daisyui@^5 tw-animate-css@latest
npm uninstall autoprefixer tailwindcss-animate
```

- [ ] **Step 4: Replace the PostCSS plugin configuration**

```js
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};
```

- [ ] **Step 5: Convert the CSS entry and add the light theme**

Replace the three `@tailwind` directives with:

```css
@import "tailwindcss";
@import "tw-animate-css";
@plugin "daisyui" {
  themes: tashkeel --default;
  logs: false;
}
@plugin "daisyui/theme" {
  name: "tashkeel";
  default: true;
  prefersdark: false;
  color-scheme: light;
  --color-base-100: #ffffff;
  --color-base-200: #fbfbf9;
  --color-base-300: #e2e8f0;
  --color-base-content: #0f172a;
  --color-primary: #059669;
  --color-primary-content: #ffffff;
  --color-secondary: #047857;
  --color-secondary-content: #ffffff;
  --color-accent: #f97316;
  --color-accent-content: #ffffff;
  --color-neutral: #334155;
  --color-neutral-content: #ffffff;
  --color-info: #2563eb;
  --color-info-content: #ffffff;
  --color-success: #059669;
  --color-success-content: #ffffff;
  --color-warning: #f97316;
  --color-warning-content: #431407;
  --color-error: #dc2626;
  --color-error-content: #ffffff;
  --radius-selector: 0.5rem;
  --radius-field: 0.5rem;
  --radius-box: 0.75rem;
  --size-selector: 0.25rem;
  --size-field: 0.25rem;
  --border: 1px;
  --depth: 1;
  --noise: 0;
}
```

Keep the existing shadcn HSL variables below this theme until all existing components are migrated.

- [ ] **Step 6: Run focused and production verification**

```powershell
node --test app/ui-foundation.test.mjs
npx tsc --noEmit --incremental false
npm run build
```

Expected: all commands exit 0 and existing routes compile.

- [ ] **Step 7: Commit**

```powershell
git add -- package.json package-lock.json postcss.config.js app/globals.css app/ui-foundation.test.mjs
git commit -m "Upgrade dashboard UI foundation"
```

