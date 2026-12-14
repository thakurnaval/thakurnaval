import React, { useEffect, useMemo, useState } from 'react';
import SimplePage from '../../components/SimplePage';
import Caricature from '../../components/Caricature';
import { Search, Brain, Zap, Target, Layers, Shield, Users, BarChart, Workflow, Compass, Wrench, Lightbulb, Star, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { TOOLKITS } from './toolkitData';
import { TOOL_SELECTOR_PATH } from './toolSelectorData';
import { isBias, libraryHref, resolveAnchor, BIAS_COUNT, BIAS_ENTRIES, BIASES_PATH } from './library';
import { MODELS, MODELS_AZ, TOP_MODELS, SITUATIONS, situationBySlug, situationSlug, modelBySlug, type Model, type Situation } from './modelData';
import { AzBar, Chip, StickyBar, ViewToggle, letterId, letterOf, useUrlState, type View } from './libraryUi';

// The data lives in modelData.ts; these re-exports keep older imports working.
export { MODEL_COUNT, modelBySlug } from './modelData';

const situationIcon = (s: Situation, cls = 'w-5 h-5') => {
  switch (s) {
    case 'Diagnose a problem': return <Wrench className={cls} />;
    case 'Make a decision': return <Target className={cls} />;
    case 'Plan and prioritise': return <BarChart className={cls} />;
    case 'Improve flow and delivery': return <Workflow className={cls} />;
    case 'Lead and influence people': return <Users className={cls} />;
    case 'Think strategically': return <Zap className={cls} />;
    case 'Understand systems and risk': return <Layers className={cls} />;
    case 'Understand people': return <Shield className={cls} />;
    case 'Think clearly': return <Brain className={cls} />;
    case 'Generate ideas': return <Lightbulb className={cls} />;
    case 'Grow yourself': return <Compass className={cls} />;
  }
};

const TOP_FILTER = "Practitioner's 25";
const TOP_SLUG = 'top-25';

const matchesQuery = (m: Model, q: string) => !q || m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)
  || m.category.toLowerCase().includes(q) || (m.example?.toLowerCase().includes(q) ?? false) || (m.top?.howIUse.toLowerCase().includes(q) ?? false);

/** One compact row: name, one line of description, situation. */
const ModelRow: React.FC<{ m: Model; rank?: number }> = ({ m, rank }) => (
  <li>
    <Link to={libraryHref(m.slug)} className="group flex items-start gap-3 h-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-primary dark:hover:border-secondary transition-colors">
      {rank ? <span className="w-6 shrink-0 text-right font-mono text-sm text-slate-500 dark:text-slate-400 tabular-nums pt-0.5">{rank}.</span>
        : <span className="shrink-0 pt-0.5 text-secondary-dark dark:text-secondary" aria-hidden="true">{situationIcon(m.situation, 'w-4 h-4')}</span>}
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-secondary">
          {m.name}
          {m.top && !rank && <Star className="w-3.5 h-3.5 shrink-0 text-amber-500 fill-current" aria-label="In the Practitioner's 25" />}
        </span>
        <span className="block text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{m.description}</span>
        <span className="block text-xs text-slate-500 dark:text-slate-400 mt-1">{m.situation} · {m.category}</span>
      </span>
    </Link>
  </li>
);

/** A fuller card: description, example and Naval's note, linking to the model's page. */
const ModelCard: React.FC<{ m: Model }> = ({ m }) => (
  <article className="flex flex-col p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all group">
    <div className="flex items-start gap-4 mb-4">
      <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-secondary-dark dark:text-secondary group-hover:bg-secondary group-hover:text-primary transition-colors">
        {situationIcon(m.situation)}
      </div>
      <div className="min-w-0">
        <h3 className="text-xl font-bold text-primary dark:text-white leading-tight">
          <Link to={libraryHref(m.slug)} className="hover:underline focus-visible:underline">{m.name}</Link>
        </h3>
        <div className="flex flex-wrap gap-x-2 text-xs font-semibold mt-1">
          {m.top ? <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300"><Star className="w-3 h-3 fill-current" /> #{m.top.rank} of 25</span> : null}
          <span className="text-secondary-dark dark:text-secondary">{m.situation}</span>
          <span className="text-slate-500 dark:text-slate-400 uppercase tracking-wider">· {m.category}</span>
        </div>
      </div>
    </div>
    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">{m.description}</p>
    {m.example && (
      <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border-l-4 border-secondary">
        <p className="text-xs italic text-slate-500 dark:text-slate-400">
          <span className="font-bold not-italic text-secondary-dark dark:text-secondary mr-1">Example:</span>
          {m.example}
        </p>
      </div>
    )}
    {m.top && (
      <div className="mt-3 p-3 rounded-lg bg-primary/5 dark:bg-secondary/10 border border-primary/10 dark:border-secondary/20">
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
          <span className="block text-xs font-bold uppercase tracking-wider text-primary dark:text-secondary mb-1">How I use it</span>
          {m.top.howIUse}
        </p>
      </div>
    )}
    <Link to={libraryHref(m.slug)} className="mt-auto pt-4 text-sm font-semibold text-primary dark:text-secondary hover:underline" aria-label={`Read more about ${m.name}`}>Read more →</Link>
  </article>
);

const MentalModels: React.FC = () => {
  const [{ q: urlQ, situation: urlSituation, view: urlView }, set] = useUrlState(['q', 'situation', 'view'] as const);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // Keep the search box in step with the URL (on first load, back/forward, and filter links).
  useEffect(() => setSearchTerm(urlQ), [urlQ]);

  // Old links pointed at #slug on this page; each model (or moved bias) now has its own page.
  useEffect(() => {
    const raw = decodeURIComponent(window.location.hash.slice(1));
    if (!raw) return;
    const id = resolveAnchor(raw);
    if (isBias(id) || modelBySlug(id)) navigate(libraryHref(id), { replace: true });
  }, [navigate]);

  const situation: Situation | undefined = situationBySlug(urlSituation);
  const topOnly = urlSituation === TOP_SLUG;
  const view: View = urlView === 'cards' ? 'cards' : 'list';
  const q = searchTerm.trim().toLowerCase();

  const counts = useMemo(() => {
    const c = new Map<string, number>();
    MODELS.forEach(m => c.set(m.situation, (c.get(m.situation) ?? 0) + 1));
    return c;
  }, []);

  const filtered = (topOnly ? TOP_MODELS : MODELS_AZ).filter(m => (topOnly || !situation || m.situation === situation) && matchesQuery(m, q));
  const matchingBiases = q ? BIAS_ENTRIES.filter(b => b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)).length : 0;

  // A–Z sections, except for the Practitioner's 25, which keeps Naval's order.
  const sections = useMemo(() => {
    if (topOnly) return [{ letter: '', items: filtered }];
    const by = new Map<string, Model[]>();
    filtered.forEach(m => { const l = letterOf(m.name); by.set(l, [...(by.get(l) ?? []), m]); });
    return [...by].sort(([a], [b]) => (a === '#' ? -1 : b === '#' ? 1 : a.localeCompare(b))).map(([letter, items]) => ({ letter, items }));
  }, [filtered, topOnly]);
  const present = new Set(sections.map(s => s.letter));

  const activeLabel = topOnly ? TOP_FILTER : situation;
  const pick = (value: string) => set({ situation: value });
  const onSearch = (v: string) => { setSearchTerm(v); set({ q: v.trim() }); };

  const renderItems = (items: Model[]) => view === 'cards'
    ? <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{items.map(m => <ModelCard key={m.slug} m={m} />)}</div>
    : <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">{items.map(m => <ModelRow key={m.slug} m={m} rank={topOnly ? m.top?.rank : undefined} />)}</ul>;

  return (
    <SimplePage reading={false}
      title="Mental Models for Engineering Leaders"
      illustration="naval-idea"
      subtitle="A library of frameworks for thinking, deciding and solving problems, organised by the situation you are in."
    >
      {/* The Practitioner's 25: pinned shortlist */}
      <section aria-labelledby="top25-title" className="mb-12 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div className="max-w-2xl">
            <h2 id="top25-title" className="text-2xl font-bold text-primary dark:text-white flex items-center gap-2">
              <Star className="w-6 h-6 text-secondary-dark dark:text-secondary" /> The Practitioner's 25
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              The models I reach for most in DevOps, SRE and AI work, each with a note on how I use it. A good place to start.
            </p>
          </div>
          <button type="button" onClick={() => { set({ situation: TOP_SLUG, q: '', view: 'cards' }); document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
            className="px-4 py-2 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 dark:bg-secondary dark:text-primary">
            Show these 25 with notes
          </button>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-6 gap-y-2">
          {TOP_MODELS.map(m => (
            <li key={m.slug} className="flex gap-2 text-sm min-w-0">
              <span className="w-6 shrink-0 text-right font-mono text-slate-600 dark:text-slate-400 tabular-nums">{m.top!.rank}.</span>
              <Link to={libraryHref(m.slug)} className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary hover:underline">{m.name}</Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Toolkits: models combined into methods */}
      <section aria-labelledby="toolkits-title" className="mb-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h2 id="toolkits-title" className="text-lg font-bold text-primary dark:text-white">Put them to work: toolkits</h2>
          <Link to="/explore/toolkits" className="text-sm font-semibold text-primary dark:text-secondary hover:underline">All toolkits →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TOOLKITS.map(t => (
            <Link key={t.slug} to={`/explore/toolkits/${t.slug}`} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 hover:border-primary dark:hover:border-secondary transition-colors">
              <span className="block font-semibold text-slate-900 dark:text-white">{t.title.replace(' Toolkit', '')}</span>
              <span className="block text-xs text-slate-500 dark:text-slate-400 mt-1">{t.tagline}</span>
            </Link>
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Need a hands-on tool, such as a check sheet, control chart or affinity diagram? <Link to={TOOL_SELECTOR_PATH} className="font-semibold text-primary dark:text-secondary hover:underline">Use the tool selector →</Link>
        </p>
      </section>

      {/* Pointer to the companion biases library */}
      <section aria-labelledby="biases-pointer-title" className="mb-12 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="max-w-2xl">
          <h2 id="biases-pointer-title" className="text-lg font-bold text-primary dark:text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-secondary-dark dark:text-secondary" /> Looking for biases?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Mental models are tools you pick up. Cognitive biases are the traps they help you avoid, such as anchoring, sunk cost and confirmation bias. All {BIAS_COUNT} have their own library, each with what it looks like in a team and what to do about it.
          </p>
        </div>
        <Link to={BIASES_PATH} className="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 dark:bg-secondary dark:text-primary">
          Cognitive Biases →
        </Link>
      </section>

      <div id="browse" className="mb-12 space-y-6 scroll-mt-24">
        <div>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-1">Browse all {MODELS.length} models</h2>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">What are you trying to do?</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by situation">
            <Chip label="All" active={!activeLabel} onClick={() => pick('')} count={MODELS.length} />
            <Chip label={TOP_FILTER} active={topOnly} onClick={() => pick(TOP_SLUG)} count={TOP_MODELS.length} />
            {SITUATIONS.map(s => <Chip key={s} label={s} active={situation === s} onClick={() => pick(situationSlug(s))} count={counts.get(s) ?? 0} />)}
          </div>
        </div>

        <StickyBar>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[14rem]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" aria-hidden="true" />
              <input
                id="model-search"
                type="search"
                aria-label="Search mental models"
                placeholder="Search mental models…"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-secondary outline-none transition-all"
                value={searchTerm}
                onChange={(e) => onSearch(e.target.value)}
              />
            </div>
            <ViewToggle view={view} onChange={v => set({ view: v === 'cards' ? 'cards' : '' })} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
              Showing {filtered.length} of {MODELS.length} models
              {activeLabel && <> in <button type="button" onClick={() => pick('')} className="inline-flex items-center gap-1 font-semibold text-primary dark:text-secondary hover:underline">{activeLabel} <X className="w-3.5 h-3.5" aria-label="Clear filter" /></button></>}
              {matchingBiases > 0 && <> · <Link to={`${BIASES_PATH}?q=${encodeURIComponent(q)}`} className="font-semibold text-primary dark:text-secondary hover:underline">{matchingBiases} matching {matchingBiases === 1 ? 'bias' : 'biases'}</Link></>}
            </p>
            {!topOnly && filtered.length > 0 && <AzBar present={present} />}
          </div>
        </StickyBar>

        {sections.map(({ letter, items }) => (
          <section key={letter || 'top'} id={letter ? letterId(letter) : undefined} aria-label={letter ? `Models starting with ${letter === '#' ? 'a number' : letter}` : TOP_FILTER} className="scroll-mt-48">
            {letter && <h3 className="text-lg font-bold text-primary dark:text-white mb-3 border-b border-slate-200 dark:border-slate-700 pb-1">{letter}</h3>}
            {renderItems(items)}
          </section>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <Caricature name="naval-confused" className="w-40 mx-auto mb-4" />
            <p className="text-slate-500">No mental models match. Try another word, or choose All.</p>
          </div>
        )}
      </div>

      <div className="mt-12 p-8 rounded-3xl bg-slate-900 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-4">Why Mental Models?</h2>
          <p className="text-slate-300 max-w-2xl leading-relaxed">
            Mental models are chunks of knowledge from various disciplines that help us understand how the world works.
            By building a "latticework" of these models, we can make better decisions, solve complex problems, and
            avoid common cognitive traps. As Charlie Munger said, "You've got to have models in your head... and you've
            got to array your experience both vicarious and direct on this latticework of models."
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
      </div>
    </SimplePage>
  );
};

export default MentalModels;
