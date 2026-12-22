// Writes the current projects, jobs and awards into public/site/index.html, so the page is complete
// before any script runs. Run it after editing public/site/data or /admin:  node scripts/prerender-site.mjs
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const site = new URL('../public/site/', import.meta.url);
const read = (p) => readFileSync(new URL(p, site), 'utf8');
const box = { module: { exports: {} } };
vm.runInNewContext(read('v2/render.js'), box);
const R = box.module.exports;

const base = 'https://firestore.googleapis.com/v1/projects/portfolio-d090a/databases/(default)/documents/';
const unwrap = (v) => 'arrayValue' in v ? (v.arrayValue.values ?? []).map(unwrap) : Object.values(v)[0];
async function collection(name) {
  const res = await fetch(base + name);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  return ((await res.json()).documents ?? []).map((d) => ({
    ...Object.fromEntries(Object.entries(d.fields).map(([k, v]) => [k, unwrap(v)])), id: d.name.split('/').pop() }));
}
const [remote, awards, jobs, schools] = await Promise.all(['projects', 'achievements', 'experience', 'education'].map(collection));
const projects = R.mergeProjects(JSON.parse(read('data/featured-projects.json')), remote);
const parts = {
  projects: R.cards(projects), more: R.rows(projects), awards: R.awards(awards),
  experience: R.experience(R.mergeJobs(JSON.parse(read('data/experience.json')), jobs), schools),
};
let html = read('index.html');
for (const [name, body] of Object.entries(parts)) {
  const slot = new RegExp(`<!--${name}-->[\\s\\S]*?<!--/${name}-->`);
  if (!slot.test(html)) throw new Error(`no slot for ${name}`);
  html = html.replace(slot, () => `<!--${name}-->${body}<!--/${name}-->`);
}
// Stamp each script and stylesheet with its content, so a browser never mixes an old one with a new page.
html = html.replace(/(\/site\/)(v2\/[\w.]+\.(?:js|css))(?:\?v=\w+)?"/g, (_, root, file) =>
  `${root}${file}?v=${createHash('md5').update(read(file)).digest('hex').slice(0, 8)}"`);
writeFileSync(new URL('index.html', site), html);
console.log(`${projects.length} projects, ${jobs.length + 1} jobs, ${awards.length} awards`);
