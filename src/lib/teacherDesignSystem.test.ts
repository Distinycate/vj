import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('root layout loads looped Thai Google Fonts (IBM Plex Sans Thai Looped + Nunito), sets lang="th", and mounts Sonner toaster', () => {
  const layout = readFileSync('src/app/layout.tsx', 'utf8');
  assert.match(layout, /import\s*\{\s*IBM_Plex_Sans_Thai_Looped,\s*Nunito\s*\}\s*from\s*["']next\/font\/google["']/);
  assert.match(layout, /lang="th"/);
  assert.match(layout, /<ToasterProvider\s*\/>/);
});

test('teacher light theme tokens and reduced-motion rules are scoped cleanly in globals.css and admin layout', () => {
  const css = readFileSync('src/app/globals.css', 'utf8');
  const adminLayout = readFileSync('src/app/admin/layout.tsx', 'utf8');
  assert.match(adminLayout, /teacher-theme/);
  assert.match(css, /\.teacher-theme\s*\{/);
  assert.match(css, /--brand-primary:\s*#4f46e5/i);
  assert.match(css, /--brand-accent:\s*#ea580c/i);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test('shared shadcn/ui primitives exist in src/components/ui', () => {
  for (const file of [
    'AlertDialog.tsx',
    'Badge.tsx',
    'Button.tsx',
    'Dialog.tsx',
    'Progress.tsx',
    'Sheet.tsx',
    'Skeleton.tsx',
    'Table.tsx',
    'Tabs.tsx',
    'Tooltip.tsx',
    'ToasterProvider.tsx',
  ]) {
    assert.ok(existsSync(`src/components/ui/${file}`), `Missing src/components/ui/${file}`);
  }
});

test('main admin page uses Toast and ConfirmDialog instead of browser alert/confirm/prompt', () => {
  const adminPage = readFileSync('src/app/admin/page.tsx', 'utf8');
  assert.doesNotMatch(adminPage, /\b(window\.)?(alert|confirm|prompt)\(/);
  assert.match(adminPage, /from\s*['"]sonner['"]/);
  assert.match(adminPage, /<ConfirmDialog\b/);
});
