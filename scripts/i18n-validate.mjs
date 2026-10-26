// Verifies that every statically resolvable `t('key')` call resolves to a real
// key in BOTH message bundles. Dynamic (template-literal) keys are reported
// separately because they cannot be checked without running the app.
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const EN = JSON.parse(fs.readFileSync("src/messages/en.json", "utf8"));
const AR = JSON.parse(fs.readFileSync("src/messages/ar.json", "utf8"));

const has = (obj, dotted) => {
  let node = obj;
  for (const part of dotted.split(".")) {
    if (node == null || typeof node !== "object") return false;
    node = node[part];
  }
  return node !== undefined;
};

const walk = (dir, out = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
      walk(full, out);
    } else if (/\.tsx?$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
};

const missing = [];
const ambiguous = [];
const dynamic = [];
let checked = 0;

for (const file of walk("src")) {
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  );

  // varName -> Set<namespace> (null means "whole bundle / unknown")
  const bindings = new Map();

  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer) {
      const init = node.initializer;
      if (ts.isCallExpression(init) && ts.isIdentifier(init.expression)) {
        const callee = init.expression.text;
        if (callee === "useTranslations" || callee === "getTranslations") {
          const arg = init.arguments[0];
          const ns =
            arg && (ts.isStringLiteral(arg) || ts.isNoSubstitutionTemplateLiteral(arg))
              ? arg.text
              : null;
          if (!bindings.has(node.name.text)) bindings.set(node.name.text, new Set());
          bindings.get(node.name.text).add(ns);
        }
      }
    }

    // t('key') / t.rich('key') / t.markup('key')
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) === false) {
      const expr = node.expression;
      const isTMember =
        ts.isPropertyAccessExpression(expr) &&
        ts.isIdentifier(expr.expression) &&
        ["rich", "markup", "raw"].includes(expr.name.text);
      if (isTMember) checkCall(expr.expression.text, node);
    }
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
      checkCall(node.expression.text, node);
    }

    ts.forEachChild(node, visit);
  };

  const checkCall = (varName, call) => {
    if (!bindings.has(varName)) return;
    const arg = call.arguments[0];
    if (!arg) return;
    const namespaces = bindings.get(varName);

    if (ts.isTemplateExpression(arg)) {
      dynamic.push(`${file}:${lineOf(call)} ${varName}(\`${arg.getText()}\`)`);
      return;
    }
    if (!ts.isStringLiteral(arg) && !ts.isNoSubstitutionTemplateLiteral(arg)) return;

    const key = arg.text;
    if (key === "") return;
    const candidates = [...namespaces];
    if (candidates.some((ns) => ns === null)) return; // namespace unknown

    let ok = false;
    for (const ns of candidates) {
      if (has(EN, `${ns}.${key}`) && has(AR, `${ns}.${key}`)) ok = true;
    }
    checked++;
    if (!ok) {
      const where = `${file}:${lineOf(call)}`;
      if (candidates.length > 1) ambiguous.push(`${where} ${candidates.join(" | ")} :: ${key}`);
      else missing.push(`${where} ${candidates[0]}.${key}`);
    }
  };

  const lineOf = (node) =>
    source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;

  visit(source);
}

console.log(`checked ${checked} static key lookups`);
console.log(`\n== missing in en and/or ar (${missing.length}) ==`);
missing.forEach((m) => console.log("  " + m));
console.log(`\n== ambiguous var, missing in every candidate namespace (${ambiguous.length}) ==`);
ambiguous.forEach((m) => console.log("  " + m));
console.log(`\n== dynamic keys, not statically checkable (${dynamic.length}) ==`);
dynamic.forEach((m) => console.log("  " + m));
