import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const file = new URL('../index.html', import.meta.url);
const html = readFileSync(file, 'utf8');
const fail = message => { console.error(`FAIL: ${message}`); process.exitCode = 1; };
const pass = message => console.log(`PASS: ${message}`);

if (!/^<!doctype html>/i.test(html.trimStart())) fail('index.html must begin with a doctype');
else pass('HTML doctype');

if (!/<html\b[^>]*\blang=["'][a-z]{2}(?:-[A-Z]{2})?["']/i.test(html)) fail('html lang attribute is missing');
else pass('document language');

if (!/<meta\s+name=["']viewport["'][^>]*>/i.test(html)) fail('viewport meta tag is missing');
else pass('responsive viewport');

if (!/<title>[^<]+<\/title>/i.test(html)) fail('document title is missing');
else pass('document title');

const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
if (scripts.length !== 1) fail(`expected one inline application script, found ${scripts.length}`);
else {
  try {
    new vm.Script(scripts[0][1], { filename: 'index.html:inline-script' });
    pass('inline JavaScript syntax');
  } catch (error) {
    fail(`inline JavaScript syntax: ${error.message}`);
  }
}

const styles = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)];
if (!styles.length) fail('no inline styles found');
else pass(`${styles.length} inline style blocks found`);

function balancedCss(source) {
  let depth = 0, quote = '', comment = false, escaped = false;
  for (let i = 0; i < source.length; i++) {
    const c = source[i], n = source[i + 1];
    if (comment) { if (c === '*' && n === '/') { comment = false; i++; } continue; }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (c === '\\') { escaped = true; continue; }
      if (c === quote) quote = '';
      continue;
    }
    if (c === '/' && n === '*') { comment = true; i++; continue; }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === '{') depth++;
    if (c === '}' && --depth < 0) return false;
  }
  return depth === 0 && !quote && !comment;
}
for (let i = 0; i < styles.length; i++) {
  if (!balancedCss(styles[i][1])) fail(`CSS block ${i + 1} has unbalanced braces, strings, or comments`);
}
if (styles.length && styles.every(m => balancedCss(m[1]))) pass('CSS block structure');

if (!html.includes('id="antheo-quality-pass"')) fail('shared quality layer is missing');
const craftStart = html.lastIndexOf('<style id="antheo-craft-system">');
const craftEnd = html.indexOf('</style>', craftStart);
const lastStyle = html.lastIndexOf('</style>');
if (craftStart < 0 || craftEnd < 0 || craftEnd !== lastStyle) fail('canonical typography layer must be the final style block');
else pass('canonical typography layer is last in cascade');

const craftCss = craftStart >= 0 && craftEnd >= 0 ? html.slice(craftStart, craftEnd) : '';
if (!craftCss.includes('--serif:"Instrument Serif"') || !craftCss.includes('--cover:var(--serif)') || !craftCss.includes('--jost:var(--sans)') || !craftCss.includes('--display:var(--sans)')) fail('legacy font aliases are not unified in the final cascade');
else pass('Instrument Serif + DM Sans aliases');
if (!craftCss.includes('font-family:var(--serif)!important') || !craftCss.includes('font-family:var(--sans)!important')) fail('canonical font roles are missing');
else pass('canonical editorial and interface font roles');

if (!html.includes('prefers-reduced-motion: reduce')) fail('reduced-motion support is missing');
else pass('reduced-motion support');

if (!html.includes('Antheo dramatic overhaul — 22 Dec 2026')) fail('dramatic editorial overhaul layer is missing');
else pass('dramatic editorial overhaul layer');


if (html.includes('id="antheo-visual-finish"')) fail('temporary global visual override must not ship');
else pass('temporary global visual override removed');
if (html.includes('Scrolltide-inspired interaction layer')) fail('decorative pointer-tracking layer should not ship');
else pass('decorative pointer-tracking layer removed');

if (process.exitCode) process.exit(process.exitCode);
console.log('Antheo preview checks passed.');
