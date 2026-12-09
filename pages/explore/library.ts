/**
 * Shared helpers for the two thinking libraries: mental models (/explore/mental-models)
 * and cognitive biases (/explore/cognitive-biases). Both use the same anchor scheme, so a
 * link to any anchor can be resolved to the right page with libraryHref.
 */
import { BIASES, BIAS_GROUPS } from './biasData';

export const MODELS_PATH = '/explore/mental-models';
export const BIASES_PATH = '/explore/cognitive-biases';

/** Stable anchor id for one entry, e.g. #six-thinking-hats. */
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

/** Full link to a mental model or bias card, on whichever page it lives. */
export const libraryHref = (anchor: string) => {
  const a = resolveAnchor(anchor);
  return `${BIAS_SLUGS.has(a) ? BIASES_PATH : MODELS_PATH}#${a}`;
};

/** A related-resources link to a library card, labelled "Mental model: …" or "Cognitive bias: …". */
export const libraryLink = (anchor: string, label: string) => ({
  label: `${isBias(anchor) ? 'Cognitive bias' : 'Mental model'}: ${label}`,
  to: libraryHref(anchor),
});
