// Verificação independente de dependências: node scripts/check-theme.mjs
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { join } from 'node:path';
const css = readFileSync(new URL('../src/App.css', import.meta.url), 'utf8');
const tokens = new Map([...css.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));
function resolve(name) {
  assert(tokens.has(name), `Token ausente: ${name}`);
  const value = tokens.get(name);
  const alias = /^var\((--[\w-]+)\)$/.exec(value);
  return alias ? resolve(alias[1]) : value;
}
function luminance(name) {
  const hex = resolve(name);
  assert.match(hex, /^#[\da-f]{6}$/i);
  const rgb = hex.slice(1).match(/../g).map(c => parseInt(c, 16) / 255);
  return rgb.reduce((sum, c, i) => sum + [.2126, .7152, .0722][i] * (c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4), 0);
}
const cases = [
  ['--header-brand-accent', '--header-surface', 4.5], ['--header-brand-accent', '--header-login-surface', 4.5],
  ['--header-text', '--header-surface', 4.5], ['--header-muted', '--header-surface', 4.5],
  ['--header-text', '--header-hover', 4.5], ['--header-accent', '--header-surface', 3],
  ['--header-text', '--header-login-surface', 4.5], ['--header-accent', '--header-hover', 3],
  ['--brand-ink', '--background', 4.5], ['--brand-accent', '--background', 4.5],
  ['--brand-ink', '--surface-container-lowest', 4.5], ['--brand-accent', '--surface-container-lowest', 4.5],
  ['--on-surface', '--background', 4.5], ['--muted', '--background', 4.5],
  ['--muted', '--surface-container', 4.5], ['--muted', '--surface-container-low', 4.5],
  ['--on-primary', '--primary', 4.5], ['--on-primary', '--primary-hover', 4.5],
  ['--on-primary', '--primary-active', 4.5], ['--primary', '--surface-container', 4.5],
  ['--primary', '--surface-container-low', 4.5], ['--primary', '--surface-container-lowest', 4.5],
  ['--on-secondary-container', '--secondary-container', 4.5],
  ['--hero-text', '--hero-surface', 4.5], ['--hero-muted', '--overlay-surface', 4.5],
  ['--secondary-container', '--overlay-surface', 4.5], ['--input-placeholder', '--surface-container-low', 4.5],
  ['--color-error', '--color-error-surface', 4.5], ['--color-error', '--background', 4.5],
  ['--color-success', '--color-success-surface', 4.5], ['--disabled-text', '--disabled-surface', 4.5],
  ['--color-focus', '--background', 3], ['--outline', '--surface-container-low', 3],
  ['--primary', '--progress-track', 3], ['--board-light-text', '--board-light', 4.5],
  ['--board-light-text', '--board-dark', 4.5], ['--board-light-text', '--board-selected', 4.5],
  ['--board-piece-dark', '--board-light', 3], ['--board-piece-dark', '--board-dark', 3],
  ['--board-piece-light', '--board-piece-dark', 3], ['--board-legal', '--board-light', 3],
  ['--board-legal', '--board-dark', 3], ['--board-legal', '--board-selected', 3],
  ['--board-check', '--board-check-background', 4.5], ['--board-focus', '--board-dark', 3],
];
for (const [fg, bg, minimum] of cases) {
  const a = luminance(fg), b = luminance(bg);
  const ratio = (Math.max(a,b) + .05) / (Math.min(a,b) + .05);
  assert(ratio >= minimum, `${fg} / ${bg}: ${ratio.toFixed(2)} < ${minimum}`);
  console.log(`${fg} / ${bg}: ${ratio.toFixed(2)}:1 (mín. ${minimum})`);
}
function inspect(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) inspect(path);
    else if (path.endsWith('.css')) {
      const contents = readFileSync(path, 'utf8');
      for (const [, name] of contents.matchAll(/var\((--[\w-]+)\)/g)) assert(tokens.has(name), `${path}: ${name} não definido`);
    }
  }
}
const headerSvg = readFileSync(new URL('../src/assets/logo_xadrezedu_header.svg', import.meta.url), 'utf8');
assert.deepEqual([...headerSvg.matchAll(/fill="(#[0-9a-f]{6})"/gi)].map(m => m[1].toUpperCase()).sort(), [resolve('--header-brand-accent'), resolve('--header-text')].map(s => s.toUpperCase()).sort(), 'Cores do SVG devem corresponder aos tokens do cabeçalho');
inspect(new URL('../src', import.meta.url).pathname);
console.log(`${cases.length} pares aprovados e referências CSS verificadas.`);
