// Offline portfolio consistency check: node scripts/test-portfolio-refresh.mjs (Node 22.18+).
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { projects, skillGroups, foundationalKnowledge, profile } from '../lib/data.ts';
import * as corpus from '../corpus/profile/data.ts';

assert.deepEqual(projects, corpus.projects);
assert.deepEqual(skillGroups, corpus.skillGroups);
assert.deepEqual(foundationalKnowledge, corpus.foundationalKnowledge);
assert.equal(profile.tagline, corpus.profile.tagline);
assert.deepEqual(projects.map(p => p.slug), ['ncert-ai-tutor', 'zeni', 'tableflow', 'deliveryproof', 'mechanical-part-detection']);
for (const project of projects.filter(p => p.featured)) {
  assert.ok(existsSync(`app/projects/${project.slug}/page.tsx`), `Missing route: ${project.slug}`);
  assert.ok(project.liveUrl?.startsWith('https://'), `Missing live link: ${project.slug}`);
  assert.ok(project.repoUrl.startsWith('https://github.com/'));
}
for (const concept of foundationalKnowledge) {
  assert.ok(!skillGroups.flatMap(g => g.items).includes(concept));
  assert.ok(!projects.some(p => p.stack.includes(concept)));
}
assert.ok(!('email' in corpus.profile) && !('phone' in corpus.profile));
assert.equal(profile.resumePath, '/resume.pdf');
assert.equal(profile.resumeFilename, 'Ayush_Halpati_Applied_AI_Resume.pdf');
const pdf = readFileSync(`public${profile.resumePath}`);
assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
assert.equal(createHash('sha256').update(pdf).digest('hex'), 'b7ae9e50cb5306b754ac721a4ef04c0d50805eef72879daa5b6cf43844add34e');
for (const entry of JSON.parse(readFileSync('corpus/manifest.json', 'utf8')).filter(e => ['corpus/profile/data.ts','corpus/zeni/README.md','corpus/ncert-ai-tutor/README.md'].includes(e.local_path))) {
  const bytes = readFileSync(entry.local_path);
  assert.equal(bytes.length, entry.size_bytes);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), entry.content_hash);
}
console.log('Portfolio refresh checks passed: catalog, featured routes, skills, resume and changed corpus manifest.');
