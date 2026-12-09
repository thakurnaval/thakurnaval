import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Filter, HelpCircle, Timer, Archive, Layers, Star } from 'lucide-react';
import SimplePage from '../../components/SimplePage';
import Caricature from '../../components/Caricature';
import { BIAS_PROBLEMS, BIAS_GROUPS, type BiasProblemId } from './biasData';
import { BIAS_ENTRIES, BIAS_COUNT, MODELS_PATH, biasBySlug, isBias, libraryHref, resolveAnchor, type BiasEntry } from './library';
import { MODEL_DETAILS } from './modelDetails';
import { modelBySlug } from './MentalModels';

/** A starting shortlist: the biases that most often derail engineering and leadership decisions. */
const START_HERE = [
  'confirmation-bias', 'anchoring', 'planning-fallacy', 'sunk-cost-fallacy', 'availability-bias', 'hindsight-bias',
  'outcome-bias', 'fundamental-attribution-error', 'automation-bias', 'curse-of-knowledge', 'halo-effect', 'law-of-triviality',
];
const START_BIASES = START_HERE.map(slug => {
  const b = biasBySlug(slug);
  if (!b) throw new Error(`CognitiveBiases: start-here bias "${slug}" not found`);
  return b;
});

const START_FILTER = 'Start here';
const MUNGER_FILTER = "Munger's tendencies";
type Selected = 'All' | typeof START_FILTER | typeof MUNGER_FILTER | BiasProblemId;

const problemIcon = (id: BiasProblemId, cls = 'w-5 h-5') => {
  switch (id) {
    case 'too-much-information': return <Filter className={cls} />;
    case 'not-enough-meaning': return <HelpCircle className={cls} />;
    case 'need-to-act-fast': return <Timer className={cls} />;
    case 'what-to-remember': return <Archive className={cls} />;
    case 'biases-combine': return <Layers className={cls} />;
  }
};
const PROBLEM_TITLE = new Map(BIAS_PROBLEMS.map(p => [p.id, p.title]));

/** Name of a related anchor: a bias on this page or a model in the mental models library. */
const relatedName = (anchor: string) => {
  const a = resolveAnchor(anchor);
  return biasBySlug(a)?.name ?? modelBySlug(a)?.name;
};

const BiasCard: React.FC<{ b: BiasEntry; highlighted: boolean }> = ({ b, highlighted }) => {
  const d = MODEL_DETAILS[b.slug];
  const related = [...new Set([...(b.related ?? []), ...(d?.related ?? [])])].filter(r => relatedName(r) && resolveAnchor(r) !== b.slug);
  return (
    <article id={b.slug}
      className={`scroll-mt-24 p-6 rounded-2xl border bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all group ${highlighted
        ? 'border-secondary ring-2 ring-secondary'
        : 'border-slate-100 dark:border-slate-800'}`}>
      <div className="flex items-start gap-4 mb-4">
        <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-secondary-dark dark:text-secondary group-hover:bg-secondary group-hover:text-primary transition-colors">
          {problemIcon(b.problem)}
        </div>
        <div className="min-w-0">
          <h3 className="text-xl font-bold text-primary dark:text-white leading-tight">
            <a href={`#${b.slug}`} className="hover:underline focus-visible:underline">{b.name}</a>
          </h3>
          <div className="flex flex-wrap gap-x-2 text-xs font-semibold mt-1">
            <span className="text-secondary-dark dark:text-secondary">{PROBLEM_TITLE.get(b.problem)}</span>
            {b.munger && <span className="text-slate-500 dark:text-slate-400 uppercase tracking-wider">· Munger</span>}
          </div>
        </div>
      </div>
      <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">{b.description}</p>
      <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border-l-4 border-secondary">
        <p className="text-xs italic text-slate-500 dark:text-slate-400">
          <span className="font-bold not-italic text-secondary-dark dark:text-secondary mr-1">In practice:</span>
          {b.example}
        </p>
      </div>
      <div className="mt-3 p-3 rounded-lg bg-primary/5 dark:bg-secondary/10 border border-primary/10 dark:border-secondary/20">
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
          <span className="block text-xs font-bold uppercase tracking-wider text-primary dark:text-secondary mb-1">What to do about it</span>
          {b.counter}
        </p>
      </div>
      {b.munger && b.munger.toLowerCase() !== b.name.toLowerCase() && (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Munger calls this the <em>{b.munger}</em>.</p>
      )}
      {d && (
        <details className="mt-3 group/details" open={highlighted || undefined}>
          <summary className="cursor-pointer select-none text-sm font-semibold text-primary dark:text-secondary hover:underline focus-visible:underline list-none [&::-webkit-details-marker]:hidden flex items-center gap-1">
            <span className="inline-block transition-transform group-open/details:rotate-90" aria-hidden="true">›</span>
            More detail
          </summary>
          <div className="mt-3 space-y-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">When it shows up</h4>
              <p>{d.whenToUse}</p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">How to counter it</h4>
              <ol className="list-decimal pl-5 space-y-1">
                {d.howTo.map(step => <li key={step}>{step}</li>)}
              </ol>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Watch out for</h4>
              <p>{d.watchOut}</p>
            </div>
          </div>
        </details>
      )}
      {related.length > 0 && (
        <div className="mt-3 text-sm">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Related</h4>
          <p className="flex flex-wrap gap-x-3 gap-y-1">
            {related.map(r => isBias(r)
              ? <a key={r} href={`#${resolveAnchor(r)}`} className="text-primary dark:text-secondary hover:underline">{relatedName(r)}</a>
              : <Link key={r} to={libraryHref(r)} className="text-primary dark:text-secondary hover:underline">{relatedName(r)} <span className="text-xs text-slate-500 dark:text-slate-400">(model)</span></Link>)}
          </p>
        </div>
      )}
    </article>
  );
};

const CognitiveBiases: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selected, setSelected] = useState<Selected>('All');
  const [highlight, setHighlight] = useState<string | null>(null);
  const navigate = useNavigate();

  // Opening /explore/cognitive-biases#anchoring scrolls to and highlights that card;
  // a mental-model anchor is forwarded to the mental models page.
  useEffect(() => {
    const open = () => {
      const raw = decodeURIComponent(window.location.hash.slice(1));
      if (!raw) return;
      const id = resolveAnchor(raw);
      if (!isBias(id)) {
        if (modelBySlug(id)) navigate(libraryHref(id), { replace: true });
        return;
      }
      if (id !== raw) window.history.replaceState(null, '', `#${id}`);
      setSelected('All');
      setSearchTerm('');
      setHighlight(id);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, [navigate]);

  const counts = useMemo(() => {
    const c = new Map<string, number>();
    BIAS_ENTRIES.forEach(b => c.set(b.problem, (c.get(b.problem) ?? 0) + 1));
    return c;
  }, []);
  const mungerCount = BIAS_ENTRIES.filter(b => b.munger).length;

  const q = searchTerm.toLowerCase();
  const matches = (b: BiasEntry) => !q || b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)
    || b.example.toLowerCase().includes(q) || (b.munger?.toLowerCase().includes(q) ?? false);
  const pool = selected === START_FILTER ? START_BIASES
    : selected === MUNGER_FILTER ? BIAS_ENTRIES.filter(b => b.munger)
    : selected === 'All' ? BIAS_ENTRIES
    : BIAS_ENTRIES.filter(b => b.problem === selected);
  const filtered = pool.filter(matches);
  // Group by problem and strategy unless the reader is searching or using a flat list.
  const grouped = !q && selected !== START_FILTER && selected !== MUNGER_FILTER;

  const chip = (label: string, active: boolean, onClick: () => void, count: number) => (
    <button key={label} type="button" onClick={onClick} aria-pressed={active}
      className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${active
        ? 'bg-primary text-white border-primary dark:bg-secondary dark:text-primary dark:border-secondary'
        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-secondary'}`}>
      {label} <span className="font-normal">{count}</span>
    </button>
  );

  const grid = (items: BiasEntry[]) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map(b => <BiasCard key={b.slug} b={b} highlighted={highlight === b.slug} />)}
    </div>
  );

  return (
    <SimplePage
      title="Cognitive Biases for Engineering Leaders"
      illustration="naval-confused"
      subtitle="The predictable ways good engineers and leaders misjudge, organised by the problem our minds are trying to solve, with what each looks like in a team and what to do about it."
    >
      {/* Intro: how biases relate to mental models */}
      <section aria-labelledby="why-biases-title" className="mb-12">
        <h2 id="why-biases-title" className="sr-only">About this library</h2>
        <p>
          Our brains take shortcuts to cope with too much information, too little meaning, too little time and limited memory. Most of the time the shortcuts work. When they fail, they fail in the same ways for everyone, which means you can learn to spot them. Mental models are the tools you pick up; biases are the traps they help you avoid. See the <Link to={MODELS_PATH} className="text-primary dark:text-secondary font-semibold hover:underline">mental models library</Link> for the tools.
        </p>
      </section>

      {/* Start here: pinned shortlist */}
      <section aria-labelledby="start-title" className="mb-12 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div className="max-w-2xl">
            <h2 id="start-title" className="text-2xl font-bold text-primary dark:text-white flex items-center gap-2">
              <Star className="w-6 h-6 text-secondary-dark dark:text-secondary" /> Start here: {START_BIASES.length} biases to watch for
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              The ones that most often derail estimates, architecture choices, incident reviews and AI adoption.
            </p>
          </div>
          <button type="button" onClick={() => { setSelected(START_FILTER); setSearchTerm(''); document.getElementById('bias-search')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
            className="px-4 py-2 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 dark:bg-secondary dark:text-primary">
            Show just these {START_BIASES.length}
          </button>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-2">
          {START_BIASES.map((b, i) => (
            <li key={b.slug} className="flex gap-2 text-sm min-w-0">
              <span className="w-6 shrink-0 text-right font-mono text-slate-600 dark:text-slate-400 tabular-nums">{i + 1}.</span>
              <a href={`#${b.slug}`} className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary hover:underline">{b.name}</a>
            </li>
          ))}
        </ol>
      </section>

      {/* The four problems */}
      <section aria-labelledby="problems-title" className="mb-12">
        <h2 id="problems-title" className="text-lg font-bold text-primary dark:text-white mb-3">Four problems our minds are solving</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {BIAS_PROBLEMS.filter(p => p.id !== 'biases-combine').map(p => (
            <a key={p.id} href={`#${p.id}`} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 hover:border-primary dark:hover:border-secondary transition-colors">
              <span className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <span className="text-secondary-dark dark:text-secondary">{problemIcon(p.id)}</span> {p.title}
                <span className="ml-auto text-xs font-normal text-slate-500 dark:text-slate-400">{counts.get(p.id) ?? 0} biases</span>
              </span>
              <span className="block text-sm text-slate-600 dark:text-slate-400 mt-1">{p.blurb}</span>
            </a>
          ))}
        </div>
      </section>

      <div className="mb-12 space-y-6">
        {/* Search and filter */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            id="bias-search"
            type="search"
            aria-label="Search cognitive biases"
            placeholder="Search cognitive biases…"
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-secondary outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Browse by problem</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by problem">
            {chip('All', selected === 'All', () => setSelected('All'), BIAS_COUNT)}
            {chip(START_FILTER, selected === START_FILTER, () => setSelected(START_FILTER), START_BIASES.length)}
            {BIAS_PROBLEMS.map(p => chip(p.title, selected === p.id, () => setSelected(p.id), counts.get(p.id) ?? 0))}
            {chip(MUNGER_FILTER, selected === MUNGER_FILTER, () => setSelected(MUNGER_FILTER), mungerCount)}
          </div>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
          Showing {filtered.length} of {BIAS_COUNT} biases
        </p>

        {grouped ? (
          BIAS_PROBLEMS.filter(p => filtered.some(b => b.problem === p.id)).map(p => (
            <section key={p.id} id={p.id} aria-labelledby={`${p.id}-title`} className="scroll-mt-24 pt-4">
              <h2 id={`${p.id}-title`} className="text-2xl font-bold text-primary dark:text-white flex items-center gap-2">
                <span className="text-secondary-dark dark:text-secondary">{problemIcon(p.id, 'w-6 h-6')}</span> {p.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mt-1 mb-6">{p.blurb}</p>
              {BIAS_GROUPS.filter(g => g.problem === p.id).map(g => {
                const items = filtered.filter(b => b.group === g.id);
                if (!items.length) return null;
                return (
                  <div key={g.id} className="mb-10">
                    <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200 mb-4 border-l-4 border-secondary pl-3">{g.title}</h3>
                    {grid(items)}
                  </div>
                );
              })}
            </section>
          ))
        ) : grid(filtered)}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <Caricature name="naval-sad" className="w-40 mx-auto mb-4" />
            <p className="text-slate-500">No biases match. Try another word, or choose All.</p>
          </div>
        )}
      </div>

      <div className="mt-12 p-8 rounded-3xl bg-slate-900 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-4">Knowing isn't enough</h2>
          <p className="text-slate-300 max-w-2xl leading-relaxed">
            Reading about biases doesn't make you immune to them; it mostly makes you better at spotting them in other people. What works is building the counter into how the team works: independent estimates before discussion, pre-mortems before big bets, blameless reviews after incidents, decision records written at the time, and someone whose job in the meeting is to disagree.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400">
        The structure follows the <a href="https://commons.wikimedia.org/wiki/File:Cognitive_bias_codex_en.svg" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary dark:hover:text-secondary">Cognitive Bias Codex</a> (categorisation by Buster Benson, design by John Manoogian III, CC BY-SA 4.0), with tendencies from Charlie Munger's talk <em>The Psychology of Human Misjudgment</em>. Descriptions, examples and advice are written for this site.
      </p>
    </SimplePage>
  );
};

export default CognitiveBiases;
