/**
 * The tool selector: which hands-on tool fits the job. Tools are grouped by what you are
 * working with (ideas, numbers or a team), and marked against the jobs each one does.
 * Every row is a slug in the mental models library, so each links to its own page.
 */
import { modelBySlug } from './modelData';

export const TOOL_SELECTOR_PATH = '/explore/tool-selector';

export interface SelectorUse { id: string; label: string; hint: string }
export interface SelectorRow { slug: string; uses: string[] }
export interface SelectorGroup {
  id: string;
  title: string;
  intro: string;
  uses: SelectorUse[];
  rows: SelectorRow[];
  /** Toolkits that put this group of tools to work. */
  toolkits?: { label: string; to: string }[];
}

export const SELECTOR_GROUPS: SelectorGroup[] = [
  {
    id: 'ideas',
    title: 'Working with ideas',
    intro: 'When the material is opinions, experience and suggestions: generating options, finding causes, choosing between them, and planning the work.',
    uses: [
      { id: 'generate', label: 'Generate and group', hint: 'Get many ideas out, then find their structure' },
      { id: 'causes', label: 'Find causes', hint: 'Get from symptoms to the causes behind them' },
      { id: 'decide', label: 'Decide', hint: 'Narrow the options and agree priorities' },
      { id: 'plan', label: 'Plan and implement', hint: 'Turn a decision into tasks, owners, dates and contingencies' },
    ],
    rows: [
      { slug: 'brainstorming', uses: ['generate'] },
      { slug: 'affinity-diagram', uses: ['generate'] },
      { slug: 'mind-mapping', uses: ['generate'] },
      { slug: 'fishbone-diagram', uses: ['generate', 'causes'] },
      { slug: '5-whys', uses: ['causes'] },
      { slug: 'interrelationship-digraph', uses: ['causes', 'decide'] },
      { slug: 'flowchart', uses: ['causes', 'plan'] },
      { slug: 'force-field-analysis', uses: ['generate', 'decide'] },
      { slug: 'six-thinking-hats', uses: ['generate', 'decide'] },
      { slug: 'nominal-group-technique', uses: ['decide'] },
      { slug: 'multivoting', uses: ['decide'] },
      { slug: 'weighted-decision-matrix', uses: ['decide'] },
      { slug: 'radar-chart', uses: ['decide'] },
      { slug: 'tree-diagram', uses: ['generate', 'plan'] },
      { slug: 'matrix-diagram', uses: ['plan'] },
      { slug: 'critical-path-method', uses: ['plan'] },
      { slug: 'gantt-chart', uses: ['plan'] },
      { slug: 'process-decision-program-chart', uses: ['plan'] },
      { slug: 'pre-mortem', uses: ['plan'] },
    ],
    toolkits: [
      { label: 'Architecture Decisions Toolkit', to: '/explore/toolkits/architecture-decisions' },
      { label: 'Incident Review Toolkit', to: '/explore/toolkits/incident-review' },
    ],
  },
  {
    id: 'numbers',
    title: 'Working with numbers',
    intro: 'When the material is data. Counted data (incidents, defects, pass or fail) and measured data (time, latency, cost) need different charts, and only time-ordered charts can show change.',
    uses: [
      { id: 'counts', label: 'Counting', hint: 'Attribute data: how many, how often, what share' },
      { id: 'measures', label: 'Measuring', hint: 'Variable data: how long, how much, how big' },
      { id: 'time', label: 'Over time', hint: 'Trends, shifts and whether a change worked' },
    ],
    rows: [
      { slug: 'attribute-vs-variable-data', uses: ['counts', 'measures'] },
      { slug: 'check-sheet', uses: ['counts'] },
      { slug: 'pareto-chart', uses: ['counts'] },
      { slug: 'histogram', uses: ['measures'] },
      { slug: 'scatter-diagram', uses: ['measures'] },
      { slug: 'run-chart', uses: ['counts', 'measures', 'time'] },
      { slug: 'control-chart', uses: ['counts', 'measures', 'time'] },
      { slug: 'common-cause-vs-special-cause-variation', uses: ['time'] },
      { slug: 'process-capability', uses: ['counts', 'measures'] },
    ],
    toolkits: [
      { label: 'FinOps Cost Review Toolkit', to: '/explore/toolkits/finops-cost-review' },
    ],
  },
  {
    id: 'teams',
    title: 'Working in teams',
    intro: 'The methods that hold the tools together: how a team starts, how it improves its work step by step, and how it closes properly.',
    uses: [
      { id: 'start', label: 'Start', hint: 'Purpose, ownership, ground rules and measures' },
      { id: 'improve', label: 'Improve', hint: 'A shared, repeatable improvement method' },
      { id: 'close', label: 'Close', hint: 'Hand over, learn and recognise the work' },
    ],
    rows: [
      { slug: 'team-charter', uses: ['start'] },
      { slug: 'team-lifecycle', uses: ['start', 'improve', 'close'] },
      { slug: 'directly-responsible-individual', uses: ['start'] },
      { slug: 'pdca', uses: ['improve'] },
      { slug: 'a3-problem-solving', uses: ['improve'] },
      { slug: 'dmaic', uses: ['improve'] },
      { slug: 'blameless-post-mortem', uses: ['improve', 'close'] },
    ],
    toolkits: [
      { label: 'Better Reviews and Meetings Toolkit', to: '/explore/toolkits/reviews-and-meetings' },
      { label: 'Team Health Check Toolkit', to: '/explore/toolkits/team-health-check' },
    ],
  },
];

for (const g of SELECTOR_GROUPS) {
  const useIds = new Set(g.uses.map(u => u.id));
  for (const r of g.rows) {
    if (!modelBySlug(r.slug)) throw new Error(`toolSelectorData: "${r.slug}" is not in the mental models library`);
    for (const u of r.uses) if (!useIds.has(u)) throw new Error(`toolSelectorData: "${r.slug}" has unknown use "${u}"`);
  }
}

/** Every distinct tool in the selector. */
export const SELECTOR_TOOL_COUNT = new Set(SELECTOR_GROUPS.flatMap(g => g.rows.map(r => r.slug))).size;

/** Where one tool appears in the selector: its group and the jobs it is marked for. */
export const selectorRowsFor = (slug: string) => SELECTOR_GROUPS.flatMap(g => {
  const row = g.rows.find(r => r.slug === slug);
  return row ? [{ group: g.title, uses: g.uses.filter(u => row.uses.includes(u.id)).map(u => u.label) }] : [];
});
