#!/usr/bin/env node
/**
 * Normalize Figma exporter dump (v2+ @tdr-export markers) into @tdr/foundation CSS packs.
 * Input:  packages/foundation/raw/figma-tokens.css
 * Output: packages/foundation/src/{tokens,themes,styles.css} + raw/normalize-report.md
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, '..');
const RAW_PATH = path.join(PKG_ROOT, 'raw', 'figma-tokens.css');
const OUT_TOKENS = path.join(PKG_ROOT, 'src', 'tokens');
const OUT_THEMES = path.join(PKG_ROOT, 'src', 'themes');
const OUT_STYLES = path.join(PKG_ROOT, 'src', 'styles.css');
const REPORT_PATH = path.join(PKG_ROOT, 'raw', 'normalize-report.md');

/** @typedef {{ layer: string, mode: string | null, body: string, declarations: string }} Block */

const OPT_IN_KEYS = new Set([
  'color-mode:dark',
  'brand:lead',
  'brand:internal',
  'radius:relaxed',
  'spacing:large',
  'density:density-XL',
  'density:density-MD',
  'density:density-XS',
]);

/**
 * @param {string} layer
 * @param {string | null} mode
 */
function resolveTarget(layer, mode) {
  const m = mode ?? '';
  if (layer === 'primitives') {
    return { file: 'tokens/primitives.css', selector: ':root', key: 'primitives' };
  }
  if (layer === 'defaults') {
    return { file: 'tokens/defaults.css', selector: ':root', key: 'defaults' };
  }
  if (layer === 'color-mode' && m === 'light') {
    return {
      file: 'tokens/color-mode-light.css',
      selector: ':root, [data-tdr-color-mode="light"]',
      key: 'color-mode:light',
    };
  }
  if (layer === 'color-mode' && m === 'dark') {
    return {
      file: 'tokens/color-mode-dark.css',
      selector: '[data-tdr-color-mode="dark"]',
      key: 'color-mode:dark',
    };
  }
  if (layer === 'brand' && m === 'lead') {
    return {
      file: 'themes/brand-lead.css',
      selector: '[data-tdr-brand="lead"]',
      key: 'brand:lead',
    };
  }
  if (layer === 'brand' && m === 'internal') {
    return {
      file: 'themes/brand-internal.css',
      selector: '[data-tdr-brand="internal"]',
      key: 'brand:internal',
    };
  }
  if (layer === 'radius' && m === 'relaxed') {
    return {
      file: 'themes/radius-relaxed.css',
      selector: '[data-tdr-radius="relaxed"]',
      key: 'radius:relaxed',
    };
  }
  if (layer === 'spacing' && m === 'large') {
    return {
      file: 'themes/spacing-large.css',
      selector: '[data-tdr-spacing="large"]',
      key: 'spacing:large',
    };
  }
  if (layer === 'density' && m === 'density-XL') {
    return {
      file: 'themes/density-xl.css',
      selector: ':root, [data-tdr-density="XL"]',
      key: 'density:density-XL',
    };
  }
  if (layer === 'density' && m === 'density-MD') {
    return {
      file: 'themes/density-md.css',
      selector: '[data-tdr-density="MD"]',
      key: 'density:density-MD',
    };
  }
  if (layer === 'density' && m === 'density-XS') {
    return {
      file: 'themes/density-xs.css',
      selector: '[data-tdr-density="XS"]',
      key: 'density:density-XS',
    };
  }
  if (layer === 'typography-utilities') {
    return {
      file: 'tokens/typography-utilities.css',
      selector: null,
      key: 'typography-utilities',
    };
  }
  return null;
}

/**
 * @param {string} css
 * @returns {Block[]}
 */
function parseBlocks(css) {
  const re =
    /\/\*\s*@tdr-export\s+layer:\s*([^\s*]+?)(?:\s+mode:\s*([^\s*]+?))?\s*\*\//g;
  const matches = [...css.matchAll(re)];
  /** @type {Block[]} */
  const blocks = [];

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const start = match.index + match[0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : css.length;
    const body = css.slice(start, end).trim();
    const layer = match[1];
    const mode = match[2] ?? null;
    blocks.push({
      layer,
      mode,
      body,
      declarations: extractDeclarations(body),
    });
  }
  return blocks;
}

/**
 * Extract custom-property declarations from a CSS rule block,
 * or return full utility class rules for typography.
 * @param {string} body
 */
function extractDeclarations(body) {
  // Utility classes: keep full rules (may be multiple)
  if (body.includes('.tdr-text-')) {
    return body
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .trim();
  }

  const decls = [];
  const ruleRe = /\{([^{}]*)\}/g;
  let m;
  while ((m = ruleRe.exec(body))) {
    const chunk = m[1]
      .split(';')
      .map((s) => s.trim())
      .filter(Boolean);
    for (const line of chunk) {
      if (line.startsWith('--')) {
        decls.push(line.endsWith(';') ? line : `${line};`);
      }
    }
  }
  return decls.join('\n  ');
}

/**
 * @param {string} decls
 */
function parseDeclMap(decls) {
  /** @type {Map<string, string>} */
  const map = new Map();
  for (const line of decls.split('\n')) {
    const trimmed = line.trim().replace(/;$/, '');
    const idx = trimmed.indexOf(':');
    if (idx === -1) continue;
    const name = trimmed.slice(0, idx).trim();
    const value = trimmed.slice(idx + 1).trim();
    map.set(name, value);
  }
  return map;
}

/**
 * @param {Map<string, string>} map
 */
function formatDecls(map) {
  return [...map.entries()]
    .map(([k, v]) => `${k}: ${v};`)
    .join('\n  ');
}

/**
 * @param {Map<string, string>} map
 */
function findSelfRefs(map) {
  /** @type {string[]} */
  const bad = [];
  for (const [name, value] of map) {
    if (value === `var(${name})`) bad.push(name);
  }
  return bad;
}

function main() {
  if (!fs.existsSync(RAW_PATH)) {
    console.error(`Missing raw dump: ${RAW_PATH}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(RAW_PATH, 'utf8');
  const versionMatch = raw.match(/@tdr-export\s+version:\s*(\d+)/);
  const version = versionMatch ? Number(versionMatch[1]) : 0;
  if (version < 2) {
    console.error(`Export version must be >= 2 (got ${version || 'missing'})`);
    process.exit(1);
  }

  const blocks = parseBlocks(raw);
  /** @type {Map<string, { file: string, selector: string | null, decls: Map<string, string>, utilities: string[] }>} */
  const outputs = new Map();
  /** @type {string[]} */
  const workarounds = [];
  /** @type {string[]} */
  const warnings = [];
  /** @type {string[]} */
  const processed = [];

  for (const block of blocks) {
    const target = resolveTarget(block.layer, block.mode);
    if (!target) {
      warnings.push(`Unmapped block layer=${block.layer} mode=${block.mode ?? '—'}`);
      continue;
    }

    const key = target.key;
    if (!outputs.has(key)) {
      outputs.set(key, {
        file: target.file,
        selector: target.selector,
        decls: new Map(),
        utilities: [],
      });
    }
    const bucket = outputs.get(key);

    if (key === 'typography-utilities') {
      const cleaned = block.body.replace(/\/\*[\s\S]*?\*\//g, '').trim();
      if (cleaned && !bucket.utilities.includes(cleaned)) {
        bucket.utilities.push(cleaned);
      }
      processed.push(`${block.layer}${block.mode ? ` mode:${block.mode}` : ''} → ${target.file}`);
      continue;
    }

    const incoming = parseDeclMap(block.declarations);
    // Dedup: later identical values ignored; different values overwrite with note
    for (const [name, value] of incoming) {
      if (bucket.decls.has(name) && bucket.decls.get(name) === value) {
        workarounds.push(`Dedup identical ${name} in ${key}`);
        continue;
      }
      bucket.decls.set(name, value);
    }
    processed.push(`${block.layer}${block.mode ? ` mode:${block.mode}` : ''} → ${target.file}`);
  }

  // Workaround: move paddings/heights from density-XL into defaults
  const densityXl = outputs.get('density:density-XL');
  const defaults = outputs.get('defaults');
  if (densityXl && defaults) {
    for (const [name, value] of [...densityXl.decls]) {
      if (name.startsWith('--tdr-paddings-') || name.startsWith('--tdr-height-')) {
        defaults.decls.set(name, value);
        densityXl.decls.delete(name);
        workarounds.push(`Moved ${name} from density-XL → defaults`);
      }
    }
  }

  // Assert primitives
  const primitives = outputs.get('primitives');
  if (primitives) {
    for (const name of primitives.decls.keys()) {
      if (
        name.startsWith('--tdr-bg-') ||
        name.startsWith('--tdr-fg-') ||
        name.startsWith('--tdr-br-') ||
        name.startsWith('--tdr-brand-')
      ) {
        console.error(`Critical: semantic/brand token in primitives: ${name}`);
        process.exit(1);
      }
    }
    const selfRefs = findSelfRefs(primitives.decls);
    if (selfRefs.length) {
      console.error(`Critical: self-ref in primitives: ${selfRefs.join(', ')}`);
      process.exit(1);
    }
  } else {
    warnings.push('Missing primitives block');
  }

  if (!outputs.has('color-mode:light') || !outputs.has('color-mode:dark')) {
    warnings.push('Missing color-mode light and/or dark');
  }
  if (defaults && !defaults.decls.has('--tdr-layout-related')) {
    warnings.push('defaults missing --tdr-layout-related');
  }

  // Self-ref check all
  for (const [key, bucket] of outputs) {
    if (key === 'typography-utilities') continue;
    const bad = findSelfRefs(bucket.decls);
    if (bad.length) {
      console.error(`Critical: self-ref in ${key}: ${bad.join(', ')}`);
      process.exit(1);
    }
  }

  // Ensure opt-in packs never use :root alone — already set in resolveTarget;
  // if dump had :root on lead, we already emit only product selector.
  for (const key of OPT_IN_KEYS) {
    if (key === 'density:density-XL') continue; // XL density may include :root for default type scale
    const b = outputs.get(key);
    if (b && b.selector === ':root') {
      workarounds.push(`Forced opt-in ${key} off bare :root`);
    }
  }

  // Clean output dirs of previous generated token/theme css (keep index if any)
  fs.mkdirSync(OUT_TOKENS, { recursive: true });
  fs.mkdirSync(OUT_THEMES, { recursive: true });

  // Remove stale generated css except we rewrite all known files
  const knownFiles = new Set();

  /** @type {string[]} */
  const importOrder = [];

  const writeOrder = [
    'primitives',
    'defaults',
    'color-mode:light',
    'color-mode:dark',
    'brand:lead',
    'brand:internal',
    'radius:relaxed',
    'spacing:large',
    'density:density-XL',
    'density:density-MD',
    'density:density-XS',
    'typography-utilities',
  ];

  for (const key of writeOrder) {
    const bucket = outputs.get(key);
    if (!bucket) continue;
    const abs = path.join(PKG_ROOT, 'src', bucket.file);
    knownFiles.add(abs);
    fs.mkdirSync(path.dirname(abs), { recursive: true });

    let css;
    if (key === 'typography-utilities') {
      css = `/**\n * Generated by normalize-figma-css.mjs — do not edit by hand.\n */\n\n${bucket.utilities.join('\n\n')}\n`;
    } else {
      const body = formatDecls(bucket.decls);
      css = `/**\n * Generated by normalize-figma-css.mjs — do not edit by hand.\n * Source: raw/figma-tokens.css\n */\n\n${bucket.selector} {\n  ${body}\n}\n`;
    }
    fs.writeFileSync(abs, css, 'utf8');
    importOrder.push(bucket.file);
  }

  // styles.css aggregate
  const styles = `/**\n * @tdr/foundation — aggregate theme entry.\n * Generated by normalize-figma-css.mjs\n */\n\n${importOrder
    .map((f) => `@import './${f}';`)
    .join('\n')}\n`;
  fs.writeFileSync(OUT_STYLES, styles, 'utf8');

  // Remove obsolete stub files if present
  for (const stale of [
    path.join(OUT_TOKENS, 'tokens.css'),
    path.join(OUT_THEMES, 'default.css'),
  ]) {
    if (fs.existsSync(stale)) fs.unlinkSync(stale);
  }

  const report = `# normalize-report

Generated: ${new Date().toISOString()}
Source: \`raw/figma-tokens.css\` (export version ${version})

## Blocks processed

${processed.map((l) => `- ${l}`).join('\n')}

## Workarounds applied

${workarounds.length ? [...new Set(workarounds)].map((l) => `- ${l}`).join('\n') : '- (none)'}

## Warnings

${warnings.length ? warnings.map((l) => `- ${l}`).join('\n') : '- (none)'}

## Output files

${importOrder.map((f) => `- \`src/${f}\``).join('\n')}
- \`src/styles.css\`
`;

  fs.writeFileSync(REPORT_PATH, report, 'utf8');
  console.log(`Normalized ${processed.length} blocks → ${importOrder.length} CSS files`);
  console.log(`Report: ${REPORT_PATH}`);
  if (warnings.length) {
    console.warn('Warnings:\n' + warnings.map((w) => `  - ${w}`).join('\n'));
  }
}

main();
