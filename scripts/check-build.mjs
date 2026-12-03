import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const prefix = process.env.PORTFOLIO_BASE === '' ? '/' : (process.env.PORTFOLIO_BASE ?? '/SpencerThiessen.github.io-labs').replace(/\/?$/, '/');
const root = readFileSync('dist/index.html', 'utf8');
const project = readFileSync('dist/projects/quick-and-crash/index.html', 'utf8');
assert(root.includes('Spencer'));
assert(root.includes('cum laude'));
assert(root.includes('href="' + prefix + 'projects/quick-and-crash/"'));
assert(project.includes('data-model="' + prefix + 'assets/quick-and-crash.glb"'));
assert(project.includes('id="reset-view"'));
for (const page of [root, project]){
  for (const [,url] of page.matchAll(/(?:href|src|data-model|data-poster)="([^"]+)"/g)){
    if (!url.startsWith('/')) continue;
    assert(url.startsWith(prefix), 'Missing base prefix: ' + url);
    const path = url.slice(prefix.length).split('#')[0];
    if (!path) continue;
    assert(existsSync(join('dist', path.endsWith('/') ? path + 'index.html' : path)), 'Broken link to ' + url);
  }
}
const glb=readFileSync('dist/assets/quick-and-crash.glb');
assert.equal(glb.toString('ascii',0,4),'glTF');
assert.equal(glb.readUInt32LE(8),glb.length);
console.log('Both pages, local URLs, and cabinet asset passed.');
