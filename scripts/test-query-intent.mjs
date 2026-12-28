import assert from 'node:assert/strict';
import { classifyCatalogIntent as classify } from '../lib/rag/query-intent.ts';
for (const question of ['What was the hardest bug in the TableFlow project?', 'How does ZENI integrate local and cloud LLMs?', 'How does NCERT AI Tutor retrieve relevant textbook content?', 'How does TableFlow use Gemini and PostgreSQL?', 'Which AI skills has Ayush implemented and which are foundational?', 'Compare AI projects and explain their trade-offs', 'Why did Ayush choose the tech stack for TableFlow?', 'What is the stack for TableFlow and ZENI?', 'get_project_details for TableFlow project', 'List projects and explain every bug']) {
  assert.deepEqual(classify(question), {kind:'rag'}, question);
}
for (const [q, category] of [['List projects','all'],['What projects has Ayush built?','all'],['Show me your AI projects','ai'],['Which full-stack projects did you build?','full-stack']]) assert.deepEqual(classify(q), {kind:'list',category},q);
assert.deepEqual(classify('What stack did Ayush use in TableFlow?'), {kind:'stack',slug:'tableflow'});
assert.deepEqual(classify('What is the tech stack for NCERT AI Tutor?'), {kind:'stack',slug:'ncert-ai-tutor'});
console.log('Catalog routing regression checks passed.');
