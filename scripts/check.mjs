import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
for (const dir of ['dist', 'scripts', 'tests']) {
  for (const file of readdirSync(resolve(root, dir))) {
    if (!/\.(?:js|mjs|cjs)$/.test(file)) continue;
    const result = spawnSync(process.execPath, ['--check', resolve(root, dir, file)], { stdio: 'inherit' });
    assert.equal(result.status, 0, `Syntax check failed: ${dir}/${file}`);
  }
}
const html = readFileSync(resolve(root, 'dist/index.html'), 'utf8');
for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (/^(?:https?:|#)/.test(url)) continue;
  assert(existsSync(resolve(root, 'dist', url)), `Missing asset: ${url}`);
}
console.log('JavaScript syntax and HTML asset references passed.');
