import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import Section from '../../components/Section';
import SEO from '../../components/SEO';
import { modelBySlug } from './modelData';
import { MODELS_PATH, libraryHref } from './library';
import { SELECTOR_GROUPS, SELECTOR_TOOL_COUNT } from './toolSelectorData';

/** Common questions, each answered with a short chain of tools. */
const PATHS: { question: string; chain: string[] }[] = [
  { question: 'What goes wrong most often?', chain: ['check-sheet', 'pareto-chart', 'fishbone-diagram'] },
  { question: 'Did our change actually work?', chain: ['run-chart', 'control-chart'] },
  { question: 'Is this a real problem or just noise?', chain: ['control-chart', 'common-cause-vs-special-cause-variation'] },
  { question: 'Where does the time go in our process?', chain: ['flowchart', 'value-stream-mapping'] },
  { question: 'We have too many ideas. Which first?', chain: ['affinity-diagram', 'multivoting', 'weighted-decision-matrix'] },
  { question: 'This problem has too many tangled causes.', chain: ['affinity-diagram', 'interrelationship-digraph', 'tree-diagram'] },
  { question: 'How do we turn a goal into a plan?', chain: ['tree-diagram', 'matrix-diagram', 'critical-path-method', 'gantt-chart'] },
  { question: 'What could derail this plan?', chain: ['pre-mortem', 'process-decision-program-chart'] },
  { question: 'Why is this change meeting resistance?', chain: ['force-field-analysis'] },
  { question: 'Can we promise this target to customers?', chain: ['histogram', 'process-capability'] },
];

const nameOf = (slug: string) => modelBySlug(slug)?.name ?? slug;
const firstSentence = (s: string) => s.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? s;

/** /explore/tool-selector — which hands-on tool fits the job. */
const ToolSelector: React.FC = () => (
  <>
    <SEO
      title="Tool Selector: Pick the Right Quality and Team Tool | Naval Thakur"
      description={`Which tool fits the job? ${SELECTOR_TOOL_COUNT} hands-on tools for working with ideas, numbers and teams, from check sheets and control charts to affinity diagrams and team charters, each with a full how-to.`}
    />
    <div className="bg-primary text-white py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="eyebrow mb-6"><Compass size={14} /> Tool selector</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Pick the right tool for the job</h1>
        <p className="text-xl text-slate-200 max-w-3xl leading-relaxed">
          Start with what you are working with (ideas, numbers or a team), then find the tools marked for the job in front of you. Every tool links to a page with when to use it, the steps, how to read the result and what to watch out for.
        </p>
      </div>
    </div>

    <Section bg="white">
      <section aria-labelledby="paths-title" className="mb-14">
        <h2 id="paths-title" className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Start from your question</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-3xl">The tools work best in short chains, each feeding the next.</p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PATHS.map(p => (
            <li key={p.question} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-4">
              <p className="font-semibold text-slate-900 dark:text-white mb-2">{p.question}</p>
              <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">
                {p.chain.map((slug, i) => (
                  <React.Fragment key={slug}>
                    {i > 0 && <><ArrowRight size={14} className="text-slate-400" aria-hidden="true" /><span className="sr-only">then</span></>}
                    <Link to={libraryHref(slug)} className="font-medium text-primary dark:text-secondary hover:underline">{nameOf(slug)}</Link>
                  </React.Fragment>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {SELECTOR_GROUPS.map(g => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="mb-14">
          <h2 id={`${g.id}-title`} className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{g.title}</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-3xl">{g.intro}</p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-sm">
              <caption className="sr-only">{g.title}: tools and the jobs each one is used for</caption>
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th scope="col" className="text-left font-semibold text-slate-700 dark:text-slate-200 px-4 py-3">Tool</th>
                  {g.uses.map(u => (
                    <th key={u.id} scope="col" className="font-semibold text-slate-700 dark:text-slate-200 px-3 py-3 text-center min-w-[7rem]">
                      {u.label}
                      <span className="block font-normal text-xs text-slate-500 dark:text-slate-400">{u.hint}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {g.rows.map(r => {
                  const m = modelBySlug(r.slug);
                  return (
                    <tr key={r.slug} className="border-t border-slate-200 dark:border-slate-700">
                      <th scope="row" className="text-left font-normal px-4 py-3 align-top">
                        <Link to={libraryHref(r.slug)} className="font-semibold text-primary dark:text-secondary hover:underline">{m?.name}</Link>
                        <span className="block text-slate-500 dark:text-slate-400 max-w-md">{m && firstSentence(m.description)}</span>
                      </th>
                      {g.uses.map(u => (
                        <td key={u.id} className="px-3 py-3 text-center align-middle">
                          {r.uses.includes(u.id)
                            ? <><span aria-hidden="true" className="inline-block w-3 h-3 rounded-full bg-primary dark:bg-secondary" /><span className="sr-only">Yes</span></>
                            : <span className="sr-only">No</span>}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {g.toolkits && (
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              Put them to work: {g.toolkits.map((t, i) => (
                <React.Fragment key={t.to}>
                  {i > 0 && ' · '}
                  <Link to={t.to} className="font-semibold text-primary dark:text-secondary hover:underline">{t.label}</Link>
                </React.Fragment>
              ))}
            </p>
          )}
        </section>
      ))}

      <p className="text-sm text-slate-500 dark:text-slate-400">
        Looking for ways of thinking rather than hands-on tools? Browse the <Link to={MODELS_PATH} className="text-primary dark:text-secondary underline">mental models library</Link> or the <Link to="/explore/toolkits" className="text-primary dark:text-secondary underline">toolkits</Link>.
      </p>
    </Section>
  </>
);

export default ToolSelector;
