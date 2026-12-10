import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Filter, HelpCircle, Timer, Archive, Layers, Star, X, ChevronRight } from 'lucide-react';
import SimplePage from '../../components/SimplePage';
import Caricature from '../../components/Caricature';
import { BIAS_PROBLEMS, BIAS_GROUPS, type BiasProblemId } from './biasData';
import { BIAS_ENTRIES, BIASES_IN_ORDER, BIAS_COUNT, MODELS_PATH, biasBySlug, isBias, libraryHref, resolveAnchor, type BiasEntry } from './library';
import { MODELS, modelBySlug } from './modelData';
import { Chip, StickyBar, ViewToggle, useUrlState, type View } from './libraryUi';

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
const START_SLUG = 'start-here';
const MUNGER_FILTER = "Munger's tendencies";
const MUNGER_SLUG = 'munger';
const PROBLEM_IDS = new Set<string>(BIAS_PROBLEMS.map(p => p.id));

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

const matchesQuery = (b: BiasEntry, q: string) => !q || b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)
  || b.example.toLowerCase().includes(q) || b.counter.toLowerCase().includes(q) || (b.munger?.toLowerCase().includes(q) ?? false);

/** One compact row: name and one line of description. */
const BiasRow: React.FC<{ b: BiasEntry; rank?: number }> = ({ b, rank }) => (
  <li>
    <Link to={libraryHref(b.slug)} className="group flex items-start gap-3 h-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-primary dark:hover:border-secondary transition-colors">
      {rank ? <span className="w-6 shrink-0 text-right font-mono text-sm text-slate-500 dark:text-slate-400 tabular-nums pt-0.5">{rank}.</span>
        : <span className="shrink-0 pt-0.5 text-secondary-dark dark:text-secondary" aria-hidden="true">{problemIcon(b.problem, 'w-4 h-4')}</span>}
      <span className="min-w-0">
        <span className="block font-semibold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-secondary">{b.name}</span>
        <span className="block text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{b.description}</span>
        {b.munger && <span className="block text-xs text-slate-500 dark:text-slate-400 mt-1">Munger's tendencies</span>}
      </span>
    </Link>
  </li>
);

/** A fuller card: description, how it shows up, and what to do about it. */
const BiasCard: React.FC<{ b: BiasEntry }> = ({ b }) => (
  <article className="flex flex-col p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all group">
    <div className="flex items-start gap-4 mb-4">
      <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-secondary-dark dark:text-secondary group-hover:bg-secondary group-hover:text-primary transition-colors">
        {problemIcon(b.problem)}
      </div>
      <div className="min-w-0">
        <h4 className="text-xl font-bold text-primary dark:text-white leading-tight">
          <Link to={libraryHref(b.slug)} className="hover:underline focus-visible:underline">{b.name}</Link>
        </h4>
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
    <Link to={libraryHref(b.slug)} className="mt-auto pt-4 text-sm font-semibold text-primary dark:text-secondary hover:underline" aria-label={`Read more about ${b.name}`}>Read more →</Link>
  </article>
);

const scrollToBrowse = () => document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

const CognitiveBiases: React.FC = () => {
  const [{ q: urlQ, filter, view: urlView }, set] = useUrlState(['q', 'filter', 'view'] as const);
  const [searchTerm, setSearchTerm] = useState('');
  const [closed, setClosed] = useState<Set<string>>(new Set());
  const navigate = useNavigate();

  useEffect(() => setSearchTerm(urlQ), [urlQ]);

  // Old links pointed at #slug on this page; each bias (or model) now has its own page.
  // Problem anchors such as #need-to-act-fast still scroll to their section.
  useEffect(() => {
    const raw = decodeURIComponent(window.location.hash.slice(1));
    if (!raw) return;
    const id = resolveAnchor(raw);
    if (isBias(id) || modelBySlug(id)) navigate(libraryHref(id), { replace: true });
  }, [navigate]);

  const counts = useMemo(() => {
    const c = new Map<string, number>();
    BIAS_ENTRIES.forEach(b => c.set(b.problem, (c.get(b.problem) ?? 0) + 1));
    return c;
  }, []);
  const mungerCount = BIAS_ENTRIES.filter(b => b.munger).length;

  const problem = PROBLEM_IDS.has(filter) ? filter as BiasProblemId : undefined;
  const view: View = urlView === 'cards' ? 'cards' : 'list';
  const q = searchTerm.trim().toLowerCase();
  const pool = filter === START_SLUG ? START_BIASES
    : filter === MUNGER_SLUG ? BIASES_IN_ORDER.filter(b => b.munger)
    : problem ? BIASES_IN_ORDER.filter(b => b.problem === problem)
    : BIASES_IN_ORDER;
  const filtered = pool.filter(b => matchesQuery(b, q));
  const matchingModels = q ? MODELS.filter(m => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)).length : 0;
  // Group by problem and root cause unless the reader is searching or using a flat list.
  const grouped = !q && filter !== START_SLUG && filter !== MUNGER_SLUG;
  const activeLabel = filter === START_SLUG ? START_FILTER : filter === MUNGER_SLUG ? MUNGER_FILTER : problem ? PROBLEM_TITLE.get(problem) : undefined;

  const pick = (value: string) => set({ filter: value });
  const onSearch = (v: string) => { setSearchTerm(v); set({ q: v.trim() }); };
  const visibleGroups = BIAS_GROUPS.filter(g => filtered.some(b => b.group === g.id)).map(g => g.id);
  const toggleGroup = (id: string, open: boolean) => setClosed(prev => {
    if (open === !prev.has(id)) return prev;
    const next = new Set(prev);
    if (open) next.delete(id); else next.add(id);
    return next;
  });

  const renderItems = (items: BiasEntry[], ranked = false) => view === 'cards'
    ? <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{items.map(b => <BiasCard key={b.slug} b={b} />)}</div>
    : <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">{items.map((b, i) => <BiasRow key={b.slug} b={b} rank={ranked ? i + 1 : undefined} />)}</ul>;

  return (
    <SimplePage reading={false}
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
          <button type="button" onClick={() => { set({ filter: START_SLUG, q: '' }); scrollToBrowse(); }}
            className="px-4 py-2 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 dark:bg-secondary dark:text-primary">
            Show just these {START_BIASES.length}
          </button>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-2">
          {START_BIASES.map((b, i) => (
            <li key={b.slug} className="flex gap-2 text-sm min-w-0">
              <span className="w-6 shrink-0 text-right font-mono text-slate-600 dark:text-slate-400 tabular-nums">{i + 1}.</span>
              <Link to={libraryHref(b.slug)} className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary hover:underline">{b.name}</Link>
            </li>
          ))}
        </ol>
      </section>

      {/* The four problems */}
      <section aria-labelledby="problems-title" className="mb-12">
        <h2 id="problems-title" className="text-lg font-bold text-primary dark:text-white mb-3">Four problems our minds are solving</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {BIAS_PROBLEMS.filter(p => p.id !== 'biases-combine').map(p => (
            <button key={p.id} type="button" onClick={() => { set({ filter: p.id, q: '' }); scrollToBrowse(); }}
              className="text-left rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 hover:border-primary dark:hover:border-secondary transition-colors">
              <span className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <span className="text-secondary-dark dark:text-secondary">{problemIcon(p.id)}</span> {p.title}
                <span className="ml-auto text-xs font-normal text-slate-500 dark:text-slate-400">{counts.get(p.id) ?? 0} biases</span>
              </span>
              <span className="block text-sm text-slate-600 dark:text-slate-400 mt-1">{p.blurb}</span>
            </button>
          ))}
        </div>
      </section>

      <div id="browse" className="mb-12 space-y-6 scroll-mt-24">
        <div>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-1">Browse all {BIAS_COUNT} biases</h2>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Browse by problem</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by problem">
            <Chip label="All" active={!activeLabel} onClick={() => pick('')} count={BIAS_COUNT} />
            <Chip label={START_FILTER} active={filter === START_SLUG} onClick={() => pick(START_SLUG)} count={START_BIASES.length} />
            {BIAS_PROBLEMS.map(p => <Chip key={p.id} label={p.title} active={problem === p.id} onClick={() => pick(p.id)} count={counts.get(p.id) ?? 0} />)}
            <Chip label={MUNGER_FILTER} active={filter === MUNGER_SLUG} onClick={() => pick(MUNGER_SLUG)} count={mungerCount} />
          </div>
        </div>

        <StickyBar>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[14rem]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" aria-hidden="true" />
              <input
                id="bias-search"
                type="search"
                aria-label="Search cognitive biases"
                placeholder="Search cognitive biases…"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-secondary outline-none transition-all"
                value={searchTerm}
                onChange={(e) => onSearch(e.target.value)}
              />
            </div>
            <ViewToggle view={view} onChange={v => set({ view: v === 'cards' ? 'cards' : '' })} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
              Showing {filtered.length} of {BIAS_COUNT} biases
              {activeLabel && <> in <button type="button" onClick={() => pick('')} className="inline-flex items-center gap-1 font-semibold text-primary dark:text-secondary hover:underline">{activeLabel} <X className="w-3.5 h-3.5" aria-label="Clear filter" /></button></>}
              {matchingModels > 0 && <> · <Link to={`${MODELS_PATH}?q=${encodeURIComponent(q)}`} className="font-semibold text-primary dark:text-secondary hover:underline">{matchingModels} matching {matchingModels === 1 ? 'model' : 'models'}</Link></>}
            </p>
            {grouped && visibleGroups.length > 1 && (
              <p className="text-sm flex gap-3">
                <button type="button" onClick={() => setClosed(new Set())} className="font-semibold text-primary dark:text-secondary hover:underline">Expand all</button>
                <button type="button" onClick={() => setClosed(new Set(visibleGroups))} className="font-semibold text-primary dark:text-secondary hover:underline">Collapse all</button>
              </p>
            )}
          </div>
        </StickyBar>

        {grouped ? (
          BIAS_PROBLEMS.filter(p => filtered.some(b => b.problem === p.id)).map(p => (
            <section key={p.id} id={p.id} aria-labelledby={`${p.id}-title`} className="scroll-mt-48 pt-2">
              <h3 id={`${p.id}-title`} className="text-2xl font-bold text-primary dark:text-white flex items-center gap-2">
                <span className="text-secondary-dark dark:text-secondary">{problemIcon(p.id, 'w-6 h-6')}</span> {p.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mt-1 mb-4">{p.blurb}</p>
              {BIAS_GROUPS.filter(g => g.problem === p.id).map(g => {
                const items = filtered.filter(b => b.group === g.id);
                if (!items.length) return null;
                return (
                  <details key={g.id} open={!closed.has(g.id)} onToggle={e => toggleGroup(g.id, (e.currentTarget as HTMLDetailsElement).open)} className="group/g mb-6">
                    <summary className="cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden flex items-center gap-2 py-2 text-base font-semibold text-slate-800 dark:text-slate-200 border-l-4 border-secondary pl-3 hover:text-primary dark:hover:text-secondary">
                      <ChevronRight className="w-4 h-4 shrink-0 transition-transform group-open/g:rotate-90" aria-hidden="true" />
                      <span>{g.title}</span>
                      <span className="ml-auto text-xs font-normal text-slate-500 dark:text-slate-400">{items.length}</span>
                    </summary>
                    <div className="mt-3">{renderItems(items)}</div>
                  </details>
                );
              })}
            </section>
          ))
        ) : renderItems(filtered, filter === START_SLUG && !q)}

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
