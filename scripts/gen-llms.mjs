import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const docsDir = join(rootDir, 'docs');
const BASE = 'https://sunasty-docs.readthedocs.io/en/latest';

function toUrlPath(mdPath) {
  if (mdPath === 'index.md') return `${BASE}/`;
  return `${BASE}/${mdPath.replace(/\.md$/, '')}/`;
}

function stripTitle(md) {
  const m = md.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : '';
}

const packageFiles = [
  'packages/javascript-en16931-parser.md',
  'packages/javascript-pii-scrub.md',
  'packages/javascript-email-header-forensics.md',
  'packages/javascript-asn1-pki.md',
  'packages/javascript-har-sanitizer.md',
  'packages/javascript-tournament-math.md',
  'packages/javascript-code128-svg.md',
  'packages/javascript-color-math.md',
  'packages/javascript-qr-payload.md',
  'packages/dart-color-math.md',
  'packages/python-color-math.md',
  'packages/rust-color-math.md',
  'packages/go-color-math.md',
  'packages/php-color-math.md',
];

const guideFiles = [
  'color-math/concepts.md',
  'color-math/quickstart.md',
  'color-math/oklch-palettes.md',
  'qr/payload-schemas.md',
  'qr/totp-generation.md',
  'qr/canvas-decoding.md',
  'architecture/pdf-engine.md',
  'architecture/metadata-privacy.md',
  'architecture/audio-processing.md',
];

const optionalFiles = ['index.md', 'ecosystem.md'];

const llmsLines = [
  '# Sunasty Labs Documentation',
  '',
  '> Zero-dependency MIT libraries, TypeScript/ESM parsers, CLIs, multi-language color math ports, and client-side browser architecture powering sunasty.com.',
  '',
  'Canonical documentation index for Sunasty Labs open-source packages and architecture guides.',
  '',
  '## Packages',
  '',
];

for (const rel of packageFiles) {
  const full = join(docsDir, rel);
  if (!existsSync(full)) throw new Error(`Missing doc file: ${rel}`);
  const title = stripTitle(readFileSync(full, 'utf8')) || rel;
  llmsLines.push(`- [${title}](${toUrlPath(rel)})`);
}

llmsLines.push('', '## Architecture & Standards Guides', '');
for (const rel of guideFiles) {
  const full = join(docsDir, rel);
  if (!existsSync(full)) throw new Error(`Missing guide file: ${rel}`);
  const title = stripTitle(readFileSync(full, 'utf8')) || rel;
  llmsLines.push(`- [${title}](${toUrlPath(rel)})`);
}

llmsLines.push('', '## Optional', '');
for (const rel of optionalFiles) {
  const full = join(docsDir, rel);
  const title = stripTitle(readFileSync(full, 'utf8')) || rel;
  llmsLines.push(`- [${title}](${toUrlPath(rel)})`);
}
llmsLines.push(`- [Full Single-File Reference (llms-full.txt)](${BASE}/llms-full.txt)`);
llmsLines.push('- [Sunasty Labs GitHub Organization](https://github.com/sunasty-labs)');
llmsLines.push('- [Sunasty Labs Agent Skills (agentskills.io)](https://github.com/sunasty-labs/skills)');

writeFileSync(join(docsDir, 'llms.txt'), llmsLines.join('\n') + '\n', 'utf8');

function absolutizeRelativeMdLinks(md, sourceRel) {
  const sourceDir = dirname(sourceRel);
  return md.replace(/\]\(([^)\s]+)\)/g, (full, target) => {
    if (/^(?:https?:\/\/|mailto:|#|\/)/i.test(target)) return full;
    const [rawPath, hash] = target.split('#');
    if (!rawPath.endsWith('.md')) return full;
    const resolved = sourceDir === '.' ? rawPath : join(sourceDir, rawPath).replace(/\\/g, '/');
    const url = toUrlPath(resolved) + (hash ? `#${hash}` : '');
    return `](${url})`;
  });
}

// Build llms-full.txt cleanly from index.md + all packages + ecosystem.md (absolute canonical URL per section)
const fullSources = ['index.md', ...packageFiles, 'ecosystem.md'];
const fullParts = [
  '# Sunasty Labs Complete Package Reference',
  '',
  `> Source: ${BASE}/`,
  '',
];
for (const rel of fullSources) {
  const raw = readFileSync(join(docsDir, rel), 'utf8').replace(/\r\n/g, '\n').trim();
  const content = absolutizeRelativeMdLinks(raw, rel);
  fullParts.push(`Source: ${toUrlPath(rel)}`, '', content, '', '---', '');
}
writeFileSync(join(docsDir, 'llms-full.txt'), fullParts.join('\n'), 'utf8');
console.log('Generated docs/llms.txt and docs/llms-full.txt');
