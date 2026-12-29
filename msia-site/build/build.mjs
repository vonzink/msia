/**
 * Builds the MSIA pages.
 *
 *   node build/build.mjs local   full HTML pages in dist/local, for a browser on this machine
 *   node build/build.mjs ghl     paste-ready blocks in dist/ghl, for a GoHighLevel code element
 *
 * Each page becomes one block: fonts, scoped CSS, markup, and a small script.
 * The 3D scene is too large to paste, so it is bundled to msia-scene.js and loaded by URL.
 *
 * Template syntax in src/pages and src/partials:
 *   {{> name key="value"}}   include src/partials/name.html; the keys become variables in it
 *   {{name}}                 a variable (page front matter, site.config.json "vars", include keys)
 *   {{asset:stills/hero}}    URL of assets/stills/hero.webp for the current target
 *   {{link:quote}}           URL of a page for the current target
 *   {{asset:$poster}}        "$" reads the name from a variable first
 */
import { build, transform } from 'esbuild';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = (...parts) => path.join(root, 'src', ...parts);

/** Oldest browsers the CSS and JS are lowered for. */
const BROWSERS = ['chrome100', 'edge100', 'firefox100', 'safari15'];
/** Styles every page gets, in cascade order. A page adds src/styles/pages/<page>.css. */
const SHARED_STYLES = ['base', 'depth', 'shell', 'parts'];
const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Funnel+Display:wght@500;600&family=Funnel+Sans:wght@400;500;600&display=swap';

const targetName = process.argv[2] ?? 'local';
const config = JSON.parse(await readFile(path.join(root, 'site.config.json'), 'utf8'));
const target = config.targets[targetName];
if (!target) fail(`Unknown target "${targetName}". Use one of: ${Object.keys(config.targets).join(', ')}.`);
const outDir = path.join(root, 'dist', targetName);

/** Problems found while rendering. The build reports all of them, then stops. */
const problems = new Set();

function fail(message) {
  console.error(`Build failed: ${message}`);
  process.exit(1);
}

/** Maps "stills/hero" to "stills/hero.webp" for every file in assets/. */
async function listAssets() {
  const assets = new Map();
  const dir = path.join(root, 'assets');
  for (const entry of await readdir(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || entry.name.startsWith('.')) continue;
    const file = path.relative(dir, path.join(entry.parentPath, entry.name)).split(path.sep).join('/');
    assets.set(file.replace(/\.[^.]+$/, ''), file);
  }
  return assets;
}

function assetUrl(name, assets) {
  const file = assets.get(name);
  if (!file) {
    problems.add(`No file in assets/ for "{{asset:${name}}}".`);
    return '';
  }
  if (target.assetBase !== undefined) return target.assetBase + file;
  const url = target.assetUrls?.[name];
  if (!url) problems.add(`site.config.json: targets.${targetName}.assetUrls has no URL for "${name}" (assets/${file}).`);
  return url ?? '';
}

function linkUrl(name) {
  const url = target.links?.[name];
  if (url === undefined) problems.add(`site.config.json: targets.${targetName}.links has no entry for "${name}".`);
  return url ?? '';
}

/** Reads the "key: value" lines in the comment at the top of a page. */
function splitFrontMatter(source, file) {
  const match = source.match(/^<!--\n([\s\S]*?)\n-->\n/);
  if (!match) fail(`${file} must start with a front matter comment (title, closeLine).`);
  const meta = {};
  for (const line of match[1].split('\n')) {
    const at = line.indexOf(':');
    if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  return { meta, body: source.slice(match[0].length) };
}

async function render(template, vars, assets, depth = 0) {
  if (depth > 5) fail('Partials are nested too deep. Check for a partial that includes itself.');

  const includes = [...template.matchAll(/\{\{>\s*([\w-]+)((?:\s+[\w-]+="[^"]*")*)\s*\}\}/g)];
  for (const [whole, name, rawParams] of includes) {
    const file = src('partials', `${name}.html`);
    if (!existsSync(file)) fail(`Partial "${name}" does not exist (src/partials/${name}.html).`);
    const params = Object.fromEntries([...rawParams.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
    const html = await render(await readFile(file, 'utf8'), { ...vars, ...params }, assets, depth + 1);
    template = template.replace(whole, () => html.trim());
  }

  return template.replace(/\{\{\s*(?:(asset|link):)?(\$?)([\w./-]+)\s*\}\}/g, (whole, kind, indirect, name) => {
    const value = indirect ? vars[name] : name;
    if (indirect && value === undefined) {
      problems.add(`Variable "${name}" is not set (used in ${whole}).`);
      return '';
    }
    if (kind === 'asset') return assetUrl(value, assets);
    if (kind === 'link') return linkUrl(value);
    if (vars[name] === undefined) problems.add(`Variable "${name}" is not set (used in ${whole}).`);
    return vars[name] ?? '';
  });
}

async function buildStyles(page) {
  const files = [...SHARED_STYLES.map((name) => src('styles', `${name}.css`))];
  const pageStyles = src('styles', 'pages', `${page}.css`);
  if (existsSync(pageStyles)) files.push(pageStyles);
  const css = (await Promise.all(files.map((file) => readFile(file, 'utf8')))).join('\n');
  const result = await transform(css, { loader: 'css', minify: true, target: BROWSERS });
  return result.code.trim();
}

async function buildScript(page) {
  const entry = src('scripts', `${page}.ts`);
  if (!existsSync(entry)) return '';
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    minify: true,
    format: 'iife',
    target: BROWSERS,
    write: false,
    logLevel: 'warning'
  });
  return result.outputFiles[0].text.trim();
}

async function buildPage(page, assets) {
  const file = `src/pages/${page}.html`;
  const { meta, body } = splitFrontMatter(await readFile(path.join(root, file), 'utf8'), file);
  const vars = { ...config.vars, ...meta, year: String(new Date().getFullYear()) };
  const [markup, css, js] = await Promise.all([render(body, vars, assets), buildStyles(page), buildScript(page)]);

  const block = [
    `<!-- MSIA ${page}. Generated by msia-site/build/build.mjs: change src/ and rebuild, do not edit this copy. -->`,
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    `<link rel="stylesheet" href="${FONTS_URL.replaceAll('&', '&amp;')}">`,
    `<style>${css}</style>`,
    `<div class="msia" data-page="${page}" data-scene-src="${target.sceneUrl}">`,
    markup.trim(),
    '</div>',
    js ? `<script>${js}</script>` : ''
  ].join('\n');

  return { title: meta.title ?? page, block: block.trim() + '\n' };
}

async function bundleScene() {
  await build({
    entryPoints: [src('scene', 'index.js')],
    bundle: true,
    minify: true,
    format: 'iife',
    target: BROWSERS,
    outfile: path.join(outDir, 'msia-scene.js'),
    logLevel: 'warning'
  });
}

const assets = await listAssets();
const pages = (await readdir(src('pages'))).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5)).sort();
const built = [];
for (const page of pages) built.push({ page, ...(await buildPage(page, assets)) });

if (targetName !== 'local' && !target.sceneUrl) {
  problems.add(`site.config.json: targets.${targetName}.sceneUrl is empty. Host msia-scene.js and put its URL there.`);
}
if (problems.size) fail(`${problems.size} problem(s):\n  - ${[...problems].join('\n  - ')}`);

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
await bundleScene();

const isLocal = targetName === 'local';
const shell = isLocal ? await readFile(path.join(root, 'build', 'preview-shell.html'), 'utf8') : '';
for (const { page, title, block } of built) {
  const html = isLocal ? shell.replace('{{title}}', () => title).replace('{{block}}', () => block) : block;
  await writeFile(path.join(outDir, `${page}.html`), html);
  console.log(`${page}.html  ${(Buffer.byteLength(block) / 1024).toFixed(1)} KB block`);
}
if (isLocal) await cp(path.join(root, 'assets'), path.join(outDir, 'assets'), { recursive: true });
console.log(`Built ${built.length} page(s) for "${targetName}" in dist/${targetName}/`);
