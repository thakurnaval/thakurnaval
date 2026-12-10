import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle, Gauge, BrainCircuit, Terminal, ShieldCheck, TrendingUp, Sparkles } from 'lucide-react';
import Section from '../../components/Section';
import SEO from '../../components/SEO';
import NotFound from '../NotFound';
import { DIMENSIONS, LAYERS, layerBySlug, layerPath } from './cognitiveopsLayers';
import { COGNITIVEOPS_PLANS } from './cognitiveopsPlans';
import { AGENTIC_PATH, LAYER_FIT } from './agenticModel';

const SITE = 'https://nthakur.com';
const PILLAR_ICONS: Record<string, React.ElementType> = { DevOps: Terminal, SecOps: ShieldCheck, FinOps: TrendingUp, GenAI: Sparkles };

const CognitiveOpsLayer: React.FC = () => {
  const { slug = '' } = useParams();
  const layer = layerBySlug(slug);
  if (!layer) return <NotFound />;

  const url = `${SITE}${layerPath(layer.level)}`;
  const prev = LAYERS[layer.level - 2];
  const next = LAYERS[layer.level];
  const fit = LAYER_FIT[layer.level - 1];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: `${layer.title} — the CognitiveOps Model`, description: layer.tagline, author: { '@type': 'Person', name: 'Naval Thakur', url: `${SITE}/about` }, url },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'The CognitiveOps Model', item: `${SITE}/cognitiveops` },
        { '@type': 'ListItem', position: 3, name: layer.title, item: url },
      ] },
    ],
  };

  return (
    <>
      <SEO title={`${layer.title} | The CognitiveOps Model | Naval Thakur`} description={`${layer.tagline} What Layer ${layer.level} looks like across people, process, delivery, security, cost, data and governance, and how to move up.`} type="article" structuredData={schema} />

      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300 mb-4">
            <Link to="/" className="hover:underline">Home</Link> <span aria-hidden="true">/</span>{' '}
            <Link to="/cognitiveops" className="hover:underline">The CognitiveOps Model</Link>
          </nav>
          <div className="eyebrow mb-5">Layer {layer.level} of 4</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{layer.title}</h1>
          <p className="text-xl text-slate-100 max-w-3xl mb-8">{layer.tagline}</p>
          <nav aria-label="CognitiveOps layers" className="flex flex-wrap gap-2">
            {LAYERS.map(l => (
              <Link key={l.slug} to={layerPath(l.level)} aria-current={l.level === layer.level ? 'page' : undefined}
                className={`px-4 py-2 rounded-xl text-sm font-bold border transition-colors ${l.level === layer.level ? 'bg-secondary text-primary border-secondary' : 'border-white/30 text-white hover:bg-white/10'}`}>
                {l.level} · {l.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <Section bg="white">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 article-body">
            {layer.summary.map(p => <p key={p.slice(0, 30)}>{p}</p>)}
          </div>
          <aside className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-6 self-start">
            <h2 className="font-bold text-slate-900 dark:text-white mb-3">You're probably at Layer {layer.level} if…</h2>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {layer.signals.map(s => <li key={s} className="flex gap-2"><CheckCircle2 size={16} className="text-secondary-dark dark:text-secondary shrink-0 mt-0.5" />{s}</li>)}
            </ul>
            <Link to="/cognitiveops/assessment" className="btn btn-primary w-full mt-5">Check with the assessment</Link>
          </aside>
        </div>
      </Section>

      <Section bg="gray">
        <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-6">Across seven dimensions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {DIMENSIONS.map(d => (
            <div key={d.key} className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5">
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">{d.name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">{layer.dimensions[d.key]}</p>
            </div>
          ))}
          <Link to="/cognitiveops#compare" className="rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 p-5 flex items-center justify-center text-sm font-semibold text-primary dark:text-secondary hover:border-primary dark:hover:border-secondary">
            Compare all four layers <ArrowRight size={14} className="ml-1" />
          </Link>
        </div>
      </Section>

      <Section bg="white">
        <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-2">Pillar by pillar</h2>
        <p className="text-slate-600 dark:text-slate-300 mb-6">The four pillars rarely sit at the same layer. Your weakest one sets the pace for the rest.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(COGNITIVEOPS_PLANS).map(([pillar, plans]) => {
            const plan = plans[layer.level];
            const Icon = PILLAR_ICONS[pillar] ?? BrainCircuit;
            return (
              <div key={pillar} className="rounded-xl border border-slate-200 dark:border-slate-700 p-5">
                <h3 className="font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2"><Icon size={18} className="text-primary dark:text-secondary" /> {pillar}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{plan.now}</p>
                <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-1.5 list-disc pl-5 mb-3">{plan.actions.map(a => <li key={a}>{a}</li>)}</ul>
                <p className="text-xs text-slate-500 dark:text-slate-400"><b>{layer.level < 4 ? 'You have moved up when' : 'Stretch goal'}:</b> {plan.next}</p>
                {plan.resource ? <Link to={plan.resource.to} className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-primary dark:text-secondary hover:underline">{plan.resource.label} <ArrowRight size={13} /></Link> : null}
              </div>
            );
          })}
        </div>
      </Section>

      <Section bg="gray">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-4">Common anti-patterns</h2>
            <div className="space-y-3">
              {layer.antiPatterns.map(([t, d]) => (
                <div key={t} className="rounded-xl bg-white dark:bg-slate-800 border-l-4 border-amber-400 dark:border-amber-600 p-4">
                  <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2"><AlertTriangle size={16} className="text-amber-600 dark:text-amber-400" /> {t}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{d}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-4">What to measure</h2>
            <table className="w-full text-sm bg-white dark:bg-slate-800 rounded-xl overflow-hidden">
              <thead><tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700"><th className="p-3">Metric</th><th className="p-3">Typical at Layer {layer.level}</th></tr></thead>
              <tbody>{layer.metrics.map(([m, v]) => <tr key={m} className="border-b border-slate-100 dark:border-slate-700 last:border-0"><td className="p-3 text-slate-900 dark:text-white"><Gauge size={14} className="inline mr-1.5 text-primary dark:text-secondary" />{m}</td><td className="p-3 text-slate-600 dark:text-slate-300">{v}</td></tr>)}</tbody>
            </table>
            <div className="mt-6 rounded-xl bg-primary text-white p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-secondary mb-1">AI agents at Layer {layer.level} · autonomy {fit.autonomy}</div>
              <p className="text-sm text-slate-100 mb-3">{fit.fit}</p>
              <Link to={AGENTIC_PATH} className="inline-flex items-center gap-1 text-sm font-bold text-secondary hover:underline">See the Agentic DevOps model <ArrowRight size={14} /></Link>
            </div>
          </div>
        </div>
      </Section>

      <Section bg="white">
        <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-1">{layer.next.heading}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">{layer.next.horizon}</p>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {layer.next.steps.map((s, i) => (
            <li key={s} className="flex gap-3 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
              <span className="shrink-0 w-7 h-7 rounded-full bg-primary text-white dark:bg-secondary dark:text-primary text-sm font-bold flex items-center justify-center">{i + 1}</span>
              <span className="text-slate-700 dark:text-slate-300">{s}</span>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link to="/cognitiveops/playbook" className="btn btn-primary">Get the CognitiveOps Playbook</Link>
          <Link to="/cognitiveops/assessment" className="btn btn-outline">Take the assessment</Link>
        </div>
        <nav aria-label="Previous and next layer" className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-700 flex justify-between gap-4 text-sm">
          {prev ? <Link to={layerPath(prev.level)} className="inline-flex items-center gap-1 font-semibold text-primary dark:text-secondary hover:underline"><ArrowLeft size={14} /> Layer {prev.level}: {prev.name}</Link> : <span />}
          {next ? <Link to={layerPath(next.level)} className="inline-flex items-center gap-1 font-semibold text-primary dark:text-secondary hover:underline">Layer {next.level}: {next.name} <ArrowRight size={14} /></Link> : <Link to={AGENTIC_PATH} className="inline-flex items-center gap-1 font-semibold text-primary dark:text-secondary hover:underline">Agentic DevOps <ArrowRight size={14} /></Link>}
        </nav>
      </Section>
    </>
  );
};

export default CognitiveOpsLayer;
