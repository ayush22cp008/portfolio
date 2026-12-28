/** Conservative catalog shortcuts: ambiguous or multi-part questions use RAG. */
export type CatalogIntent = { kind: 'list'; category: 'all' | 'ai' | 'full-stack' } | { kind: 'stack'; slug: string } | { kind: 'rag' };

const aliases: Record<string, string> = {
  'ncert ai tutor': 'ncert-ai-tutor', 'ncert tutor': 'ncert-ai-tutor', ncert: 'ncert-ai-tutor',
  zeni: 'zeni', 'zeni thinking partner': 'zeni', 'zeni ai thinking partner': 'zeni',
  tableflow: 'tableflow', deliveryproof: 'deliveryproof', mechvision: 'mechanical-part-detection',
  'mechanical part detection': 'mechanical-part-detection',
};

export function classifyCatalogIntent(question: string): CatalogIntent {
  const q = question.toLowerCase().trim().replace(/[?.!]+$/, '').replace(/\s+/g, ' ');
  if (/\b(get_project_details|fetch_github_stats)\b/.test(q)) return { kind: 'rag' };
  const list = /^(?:please )?(?:(?:list|show(?: me)?|tell me about) (?:all |the )?(?:ayush(?:'s)? |your )?|(?:what|which) (?:are )?(?:ayush(?:'s)? |your )?)(?:(ai\/ml|ai and ml|machine learning|ai|ml|genai|full[- ]stack) )?projects(?: (?:has ayush|have you|did ayush|did you) (?:built|build|made|make|developed|develop|worked on))?$/.exec(q);
  if (list) return { kind: 'list', category: !list[1] ? 'all' : /^full/.test(list[1]) ? 'full-stack' : 'ai' };
  const stack = /^(?:(?:what (?:is|was) (?:the )?|(?:show|list)(?: me)? (?:the )?)?(?:technology stack|tech stack|stack|technologies) (?:of|for|in) (?:the )?(.+?)(?: project)?|what (?:technology stack|tech stack|technologies|stack) (?:did ayush|did you) use (?:in|for) (?:the )?(.+?)(?: project)?)$/.exec(q);
  const alias = stack && (stack[1] ?? stack[2]);
  const slug = alias && Object.hasOwn(aliases, alias) ? aliases[alias] : null;
  return slug ? { kind: 'stack', slug } : { kind: 'rag' };
}
