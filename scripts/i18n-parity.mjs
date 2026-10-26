import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const en = JSON.parse(fs.readFileSync(path.join(root, 'src/messages/en.json'), 'utf8'));
const ar = JSON.parse(fs.readFileSync(path.join(root, 'src/messages/ar.json'), 'utf8'));

function flatten(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, key, out);
    else out[key] = v;
  }
  return out;
}

const fe = flatten(en);
const fa = flatten(ar);
const ke = Object.keys(fe);
const ka = Object.keys(fa);

const onlyEn = ke.filter((k) => !(k in fa));
const onlyAr = ka.filter((k) => !(k in fe));

console.log('en leaf keys:', ke.length, '| ar leaf keys:', ka.length);
console.log('\n== only in en (' + onlyEn.length + ') ==');
onlyEn.forEach((k) => console.log('  ' + k));
console.log('\n== only in ar (' + onlyAr.length + ') ==');
onlyAr.forEach((k) => console.log('  ' + k));

// Untranslated = Arabic value identical to English value (likely forgot to translate)
const same = ke.filter((k) => k in fa && fe[k] === fa[k] && typeof fe[k] === 'string' && fe[k].trim().length > 2);
console.log('\n== identical en/ar values (' + same.length + ') ==');
same.slice(0, 80).forEach((k) => console.log('  ' + k + '  =>  ' + JSON.stringify(fe[k]).slice(0, 90)));

// Empty values
const empty = ke.filter((k) => typeof fe[k] === 'string' && !fe[k].trim());
console.log('\n== empty en values (' + empty.length + ') ==');
empty.forEach((k) => console.log('  ' + k));
