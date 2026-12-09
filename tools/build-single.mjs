#!/usr/bin/env node
/* Build dist/ek-din.html: the whole app in one file, to share over WhatsApp, Bluetooth or a pen drive.
   CSS, every script and the icon are inlined. Fonts still load from Google Fonts when online;
   offline, the page falls back to the phone's own fonts (which include Devanagari).
   Run: node tools/build-single.mjs */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
let html = read('index.html');

// Inline the stylesheet.
html = html.replace(/<link rel="stylesheet" href="css\/app\.css">/, () => '<style>\n' + read('css/app.css') + '\n</style>');

// Inline every local script, in order. "</script" inside code would end the tag early, so escape it.
let count = 0;
html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, src) => {
  count++;
  return '<script>\n' + read(src).replace(/<\/script/gi, '<\\/script') + '\n</script>';
});

// Mark the build so the app skips the service worker, and drop links that need sibling files.
html = html.replace('<script>', '<script>window.EK_SINGLE_FILE = true;</script>\n<script>');
html = html.replace(/<link rel="manifest"[^>]*>\n?/, '');
html = html.replace(/<link rel="apple-touch-icon"[^>]*>\n?/, '');
const svg = read('icons/icon.svg').trim();
html = html.replace(/<link rel="icon" href="icons\/icon\.svg" type="image\/svg\+xml">/, '<link rel="icon" href="data:image/svg+xml,' + encodeURIComponent(svg) + '">');

// Check the page shell (not the inlined code) for links to files that won't travel with it.
const shell = html.replace(/<script>[\s\S]*?<\/script>/g, '').replace(/<style>[\s\S]*?<\/style>/g, '');
if (/src="(?!data:|https:)/.test(shell) || /href="(css|js|data|icons)\//.test(shell)) throw new Error('a local file reference was left in the build');

mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/ek-din.html'), html);
console.log('dist/ek-din.html: ' + count + ' scripts inlined, ' + Math.round(Buffer.byteLength(html) / 1024) + ' KB');
