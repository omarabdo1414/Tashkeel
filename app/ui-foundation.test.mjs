import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('uses Tailwind 4 with the Tashkeel daisyUI theme', () => {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const css = fs.readFileSync('app/globals.css', 'utf8');
  const postcss = fs.readFileSync('postcss.config.js', 'utf8');
  const config = fs.readFileSync('tailwind.config.ts', 'utf8');

  assert.match(pkg.dependencies.tailwindcss ?? pkg.devDependencies.tailwindcss, /^4\./);
  assert.match(pkg.devDependencies.daisyui, /^5\./);
  assert.ok(pkg.devDependencies['@tailwindcss/postcss']);
  assert.match(postcss, /@tailwindcss\/postcss/);
  assert.match(css, /@import ['\"]tailwindcss['\"]/);
  assert.match(css, /@plugin ['\"]daisyui['\"]/);
  assert.match(css, /name:\s*['\"]?tashkeel/);
  assert.match(css, /@config ['\"]\.\.\/tailwind\.config\.ts['\"]/);
  assert.doesNotMatch(config, /tailwindcss-animate/);
  assert.match(config, /darkMode:\s*\['class',\s*'\.dark'\]/);
});