'use strict';

// Generates a private SQL import from an existing app JSON export.
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const filename = process.argv[2];
if (!filename) {
 console.error('Usage: node prepare-import.js <recipe-backup.json> [index=category,category ...] > private-import.sql');
 process.exit(1);
}
const recipes = JSON.parse(fs.readFileSync(filename, 'utf8'));
if (!Array.isArray(recipes) || recipes.some(r => !r || typeof r.name !== 'string' || !Array.isArray(r.ingredients) || !Array.isArray(r.steps))) {
 throw Error('Invalid recipe backup');
}
const quote = value => "'" + String(value).replaceAll("'", "''") + "'";
const allowed = new Set(['meat','fish','vegetarian','pasta','pizza','dessert']);
const categories = new Map();
for (const arg of process.argv.slice(3)) {
 const match = /^(\d+)=(.+)$/.exec(arg);
 if (!match || Number(match[1]) >= recipes.length || match[2].split(',').some(c=>!allowed.has(c))) throw Error('Invalid category assignment: '+arg);
 categories.set(Number(match[1]), [...new Set(match[2].split(','))]);
}
const rows = recipes.map((recipe, index) => {
 const {id,ownerUid,ownerName,...payload}=recipe;
 const hash=createHash('sha256').update(JSON.stringify(recipe)).digest('hex');
 if (categories.has(index)) payload.categories=categories.get(index);
 const key='import-'+hash.slice(0,32)+'-'+index;
 return '('+[quote(key),quote(JSON.stringify(payload))+'::jsonb',quote(ownerUid || ''),quote(ownerName || '')].join(',')+')';
});
console.log('begin;');
if(rows.length) console.log('insert into public.recipes (id,payload,legacy_owner_uid,owner_name) values\n'+rows.join(',\n')+'\non conflict (id) do nothing;');
console.log('commit;');
console.error('Prepared '+rows.length+' recipes. The output contains private recipe data; do not commit it.');
