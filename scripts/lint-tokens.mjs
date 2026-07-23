import { readdir, readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = new URL('../src/', import.meta.url);
const ALLOWED = new Set(['.astro', '.ts', '.tsx', '.js', '.mjs', '.css']);
const HEX = /#[0-9a-fA-F]{6}/;
const GOOGLE_FONTS = /fonts\.googleapis/;

/** @type {string[]} */
const failures = [];

/**
 * @param {URL} dir
 * @param {string} rel
 */
async function walk(dir, rel = '') {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
    const nextUrl = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dir);
    if (entry.isDirectory()) {
      await walk(nextUrl, nextRel);
      continue;
    }
    if (!ALLOWED.has(extname(entry.name))) continue;
    // Theme file is the only place hex is allowed
    if (nextRel.replace(/\\/g, '/') === 'styles/global.css') continue;

    const text = await readFile(nextUrl, 'utf8');
    const lines = text.split(/\r?\n/);
    lines.forEach((line, i) => {
      if (HEX.test(line)) {
        failures.push(`${nextRel}:${i + 1}: hex colour outside global.css`);
      }
      if (GOOGLE_FONTS.test(line)) {
        failures.push(`${nextRel}:${i + 1}: fonts.googleapis reference`);
      }
    });
  }
}

await walk(ROOT);

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log('tokens ok');
