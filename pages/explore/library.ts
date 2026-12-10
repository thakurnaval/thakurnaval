/**
 * Shared helpers for the two thinking libraries: mental models (/explore/mental-models)
 * and cognitive biases (/explore/cognitive-biases). Every entry has a slug and its own page
 * at <library>/<slug>; libraryHref resolves any slug (or an old anchor) to the right page.
 * Older links used #slug on the list pages; the list pages forward those to the entry page.
 */
import { BIASES, BIAS_GROUPS, BIAS_PROBLEMS } from './biasData';
import { TOOLKITS } from './toolkitData';

export const MODELS_PATH = '/explore/mental-models';
export const BIASES_PATH = '/explore/cognitive-biases';

/** Stable slug for one entry, e.g. six-thinking-hats. */
export const slugOf = (name: string) => name.toLowerCase()
  .replace(/[’']/g, '')
  .replace(/\(.*?\)/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const GROUP_BY_ID = new Map(BIAS_GROUPS.map(g => [g.id, g]));

export const BIAS_ENTRIES = BIASES.map(b => {
  const group = GROUP_BY_ID.get(b.group);
  if (!group) throw new Error(`Bias "${b.name}" has unknown group "${b.group}"`);
  return { ...b, slug: slugOf(b.name), problem: group.problem };
});
export type BiasEntry = typeof BIAS_ENTRIES[number];

export const BIAS_COUNT = BIAS_ENTRIES.length;
export const biasBySlug = (slug: string) => BIAS_ENTRIES.find(b => b.slug === slug);
const BIAS_SLUGS = new Set(BIAS_ENTRIES.map(b => b.slug));

/** Anchors that were renamed or split, so old links still land on the right card. */
export const LEGACY_ANCHORS: Record<string, string> = {
  'falsification-confirmation-bias': 'falsification',
  'default-status': 'default-effect',
};

export const resolveAnchor = (anchor: string) => LEGACY_ANCHORS[anchor] ?? anchor;
export const isBias = (anchor: string) => BIAS_SLUGS.has(resolveAnchor(anchor));

/** Link to the page of a mental model or a bias, whichever library it belongs to. */
export const libraryHref = (anchor: string) => {
  const a = resolveAnchor(anchor);
  return `${BIAS_SLUGS.has(a) ? BIASES_PATH : MODELS_PATH}/${a}`;
};

/** A bias problem filter on the biases list, e.g. ?filter=need-to-act-fast. */
export const biasFilterHref = (filter: string) => `${BIASES_PATH}?filter=${filter}`;

/** A related-resources link to a library card, labelled "Mental model: …" or "Cognitive bias: …". */
export const libraryLink = (anchor: string, label: string) => ({
  label: `${isBias(anchor) ? 'Cognitive bias' : 'Mental model'}: ${label}`,
  to: libraryHref(anchor),
});

/** Biases in reading order: by problem, then by strategy group, then as written. */
const PROBLEM_ORDER = new Map(BIAS_PROBLEMS.map((p, i) => [p.id as string, i]));
const GROUP_ORDER = new Map(BIAS_GROUPS.map((g, i) => [g.id, i]));
export const BIASES_IN_ORDER = [...BIAS_ENTRIES].sort((x, y) =>
  (PROBLEM_ORDER.get(x.problem)! - PROBLEM_ORDER.get(y.problem)!) || (GROUP_ORDER.get(x.group)! - GROUP_ORDER.get(y.group)!));
export const biasGroupOf = (b: BiasEntry) => GROUP_BY_ID.get(b.group)!;
export const biasProblemOf = (b: BiasEntry) => BIAS_PROBLEMS.find(p => p.id === b.problem)!;

/** Toolkits, and the step within each, that use a model or bias. */
export const toolkitsUsing = (slug: string) => TOOLKITS.flatMap(t => {
  const steps = t.steps.filter(s => s.models.some(([a]) => resolveAnchor(a) === slug)).map(s => s.title);
  return steps.length ? [{ slug: t.slug, title: t.title, steps }] : [];
});
