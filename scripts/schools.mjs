/**
 * Shared "Schools" taxonomy for papers.
 *
 * VALID_SCHOOLS must match the SCHOOLS enum in src/content/config.ts.
 *
 * inferSchools() guesses Schools from a paper's title/abstract. It is used
 *   - by fetch-arxiv.mjs to pre-fill the Notion "Schools" column on import, and
 *   - by sync-papers-from-notion.mjs as a fallback when an *approved* row
 *     still has an empty "Schools" column (previously such rows were skipped
 *     silently and never appeared on the site).
 */

export const VALID_SCHOOLS = [
  'Symbol Emergence',
  'Active Inference',
  'MHNG',
  'Emergent Communication',
  'Predictive Coding',
  'CPC-MS',
  'World Model',
  'Multi-agent',
];

const RULES = [
  ['Symbol Emergence', /symbol emergence|記号創発|emergent symbol/i],
  ['Active Inference', /active inference|free[- ]energy principle/i],
  ['MHNG', /metropolis[- ]hastings naming game|\bMHNG\b|naming game/i],
  ['Emergent Communication', /emergent (communication|language)|language emergence/i],
  ['Predictive Coding', /predictive coding|predictive processing/i],
  ['CPC-MS', /collective predictive coding|\bCPC[- ]MS\b|CPC hypothesis/i],
  ['World Model', /world[- ]model(s|ing)?\b/i],
  ['Multi-agent', /multi[- ]?agent|\bMARL\b|decentralized agents/i],
];

/** Return the Schools whose keywords appear in any of the given texts. */
export function inferSchools(...texts) {
  const hay = texts.filter(Boolean).join('\n');
  return RULES.filter(([, re]) => re.test(hay)).map(([name]) => name);
}
