/**
 * Scans every .tsx/.ts file under src/ for hardcoded user-facing copy.
 *
 * Flags:
 *  - JsxText nodes that read like prose
 *  - string literals in placeholder / title / alt / aria-label / aria-description
 *  - bare string literals in JSX expressions (conditional / binary / paren)
 *
 * Filters out CSS utility soup, URLs, ids, dot-notation keys, numbers, etc.
 *
 * Usage: node scripts/i18n-scan.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const ROOT = path.resolve('src');

const SKIP_DIRS = new Set(['node_modules', '.next', '.git']);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(tsx|ts)$/.test(entry.name) && !entry.name.endsWith('.d.ts')) out.push(full);
  }
  return out;
}

const CSS_HINTS = [
  'flex', 'grid', 'block', 'inline', 'hidden', 'absolute', 'relative', 'fixed',
  'sticky', 'px-', 'py-', 'pt-', 'pb-', 'pl-', 'pr-', 'mx-', 'my-', 'mt-',
  'mb-', 'ml-', 'mr-', 'gap-', 'text-', 'bg-', 'border', 'rounded', 'shadow',
  'w-', 'h-', 'min-', 'max-', 'items-', 'justify-', 'font-', 'leading-',
  'tracking-', 'overflow-', 'z-', 'opacity-', 'transition', 'duration-',
  'hover:', 'focus:', 'md:', 'lg:', 'sm:', 'xl:', 'dark:', 'group', 'sr-only',
  'container', 'space-', 'col-', 'row-', 'order-', 'object-', 'cursor-',
  'pointer-', 'select-', 'whitespace-', 'truncate', 'uppercase', 'lowercase',
  'antialiased', 'backdrop-', 'ring-', 'outline-', 'fill-', 'stroke-',
  'top-', 'bottom-', 'left-', 'right-', 'origin-', 'inset-', 'translate-',
];

function isCopy(value) {
  const s = value.trim();
  if (s.length < 3) return false;
  if (/^(https?:|mailto:|tel:|\/|#|\.\/)/.test(s)) return false;
  if (/^[\d\s.,%+\-–—:/]+$/.test(s)) return false;
  if (/^[a-z0-9]+(-[a-z0-9]+)+$/.test(s)) return false;        // kebab ids
  if (/^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)+$/.test(s)) return false; // dotted keys
  if (/^[a-z][a-zA-Z0-9]*$/.test(s)) return false;             // single lowercase word
  if (/^[A-Z][A-Za-z0-9]*$/.test(s)) return false;             // single PascalCase token
  if (!/\s/.test(s) && !/[.!?]$/.test(s)) return false;        // single token w/o space
  if (!/[A-Za-z\u0600-\u06FF]/.test(s)) return false;
  const lower = s.toLowerCase();
  const cssHits = CSS_HINTS.filter((h) => lower.includes(h)).length;
  if (cssHits >= 3) return false;
  if (/^[\w\-:/[\].]+$/.test(s) && cssHits >= 1) return false;
  return true;
}

const ATTRS = new Set(['placeholder', 'title', 'alt', 'aria-label', 'aria-description', 'aria-placeholder', 'label']);

const findings = [];

function scanFile(file) {
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );

  const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');

  const push = (node, text, kind) => {
    const { line } = source.getLineAndCharacterOfPosition(node.getStart(source));
    findings.push({ file: rel, line: line + 1, kind, text: text.trim() });
  };

  function visit(node) {
    // 1. JSX text
    if (ts.isJsxText(node)) {
      const text = node.text.replace(/\s+/g, ' ').trim();
      if (text && isCopy(text)) push(node, text, 'jsx-text');
    }

    // 2. string-literal attributes
    if (ts.isJsxAttribute(node) && node.initializer && ts.isStringLiteral(node.initializer)) {
      const name = node.name.getText(source);
      if (ATTRS.has(name) && isCopy(node.initializer.text)) {
        push(node.initializer, node.initializer.text, `attr:${name}`);
      }
    }

    // 3. bare string literals inside JSX expressions
    if (ts.isJsxExpression(node) && node.expression) {
      const e = node.expression;
      if (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e)) {
        if (isCopy(e.text)) push(e, e.text, 'jsx-expr');
      } else if (ts.isConditionalExpression(e)) {
        for (const branch of [e.whenTrue, e.whenFalse]) {
          if (ts.isStringLiteral(branch) && isCopy(branch.text)) push(branch, branch.text, 'jsx-ternary');
        }
      } else if (ts.isBinaryExpression(e)) {
        const collect = (n) => {
          if (ts.isStringLiteral(n) && isCopy(n.text)) push(n, n.text, 'jsx-binary');
          else if (ts.isBinaryExpression(n)) { collect(n.left); collect(n.right); }
          else if (ts.isParenthesizedExpression(n)) collect(n.expression);
        };
        collect(e);
      } else if (ts.isParenthesizedExpression(e) && ts.isStringLiteral(e.expression)) {
        if (isCopy(e.expression.text)) push(e.expression, e.expression.text, 'jsx-expr');
      }
    }

    ts.forEachChild(node, visit);
  }

  visit(source);
}

for (const file of walk(ROOT)) scanFile(file);

// group by file
const byFile = new Map();
for (const f of findings) {
  if (!byFile.has(f.file)) byFile.set(f.file, []);
  byFile.get(f.file).push(f);
}

const sorted = [...byFile.entries()].sort((a, b) => b[1].length - a[1].length);
for (const [file, items] of sorted) {
  console.log(`\n${file}  (${items.length})`);
  for (const item of items) console.log(`  ${String(item.line).padStart(4)}  [${item.kind}]  ${item.text}`);
}
console.log(`\n=== ${findings.length} findings across ${byFile.size} files ===`);
