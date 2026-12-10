/**
 * The CognitiveOps Brief: archive of sent issues.
 *
 * Each issue is written once, as the plain-text email in content/newsletter/issue-NN.md,
 * and the web page is built from that same file. Lines that only make sense in an email
 * (the greeting, the sign-off, "reply and tell me", the unsubscribe footer) and the
 * "*Your example: ...*" drafting note are left out of the web version.
 */
import issue01 from '../../content/newsletter/issue-01.md?raw';
import issue02 from '../../content/newsletter/issue-02.md?raw';
import issue03 from '../../content/newsletter/issue-03.md?raw';
import issue04 from '../../content/newsletter/issue-04.md?raw';
import issue05 from '../../content/newsletter/issue-05.md?raw';
import issue06 from '../../content/newsletter/issue-06.md?raw';

export const NEWSLETTER_PATH = '/newsletter';

export type Block =
  | { kind: 'h2'; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'ul' | 'ol'; items: string[] };

export interface NewsletterIssue {
  number: number;
  slug: string;
  tag: string;
  date: string;
  title: string;
  preview: string;
  blocks: Block[];
}

const EMAIL_ONLY = [
  /^Hi,?$/,
  /^Naval$/,
  /^\*Your example\b/,
  /\breply\b/i,
  /love to hear/i,
];

/** Splits an issue file into its subject, preview and web blocks. */
export function parseIssue(raw: string): { title: string; preview: string; blocks: Block[] } {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const title = (lines.find(l => l.startsWith('Subject:')) ?? '').replace('Subject:', '').trim();
  const preview = (lines.find(l => l.startsWith('Preview:')) ?? '').replace('Preview:', '').trim();
  const rules = lines.map((l, i) => (l.trim() === '---' ? i : -1)).filter(i => i >= 0);
  const body = lines.slice(rules[0] + 1, rules.length > 1 ? rules[rules.length - 1] : undefined).join('\n');

  const blocks: Block[] = [];
  for (const chunk of body.split(/\n\s*\n/)) {
    const text = chunk.trim();
    if (!text || EMAIL_ONLY.some(re => re.test(text))) continue;
    const rows = text.split('\n').map(r => r.trim());
    if (rows.every(r => r.startsWith('- '))) {
      blocks.push({ kind: 'ul', items: rows.map(r => r.slice(2)) });
    } else if (rows.every(r => /^\d+\.\s/.test(r))) {
      blocks.push({ kind: 'ol', items: rows.map(r => r.replace(/^\d+\.\s+/, '')) });
    } else if (rows.length === 1 && /^\*\*[^*]+\*\*$/.test(text)) {
      blocks.push({ kind: 'h2', text: text.slice(2, -2) });
    } else {
      blocks.push({ kind: 'p', text: rows.join(' ') });
    }
  }
  return { title, preview, blocks };
}

const SOURCES: { slug: string; tag: string; date: string; raw: string }[] = [
  { slug: 'devops-to-cognitiveops', tag: 'CognitiveOps', date: '2026-12-10', raw: issue01 },
  { slug: 'finops-after-the-first-savings-win', tag: 'FinOps', date: '2026-12-10', raw: issue02 },
  { slug: 'measuring-devops-maturity-without-gaming-metrics', tag: 'DevOps', date: '2026-12-10', raw: issue03 },
  { slug: 'hidden-cost-of-good-enough-architecture', tag: 'Architecture', date: '2026-12-10', raw: issue04 },
  { slug: 'genai-in-operations-mistakes', tag: 'GenAI', date: '2026-12-10', raw: issue05 },
  { slug: 'roi-of-well-architected-reviews', tag: 'Architecture', date: '2026-12-10', raw: issue06 },
];

export const NEWSLETTER_ISSUES: NewsletterIssue[] = SOURCES.map((s, i) => ({
  number: i + 1,
  slug: s.slug,
  tag: s.tag,
  date: s.date,
  ...parseIssue(s.raw),
}));

export const issuePath = (slug: string) => `${NEWSLETTER_PATH}/${slug}`;
export const issueBySlug = (slug?: string) => NEWSLETTER_ISSUES.find(i => i.slug === slug);
