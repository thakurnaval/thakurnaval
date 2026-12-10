import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, ArrowUp, BrainCircuit, Bot, User, ShieldCheck, Download, Crown, Gauge } from 'lucide-react';
import Section from '../../components/Section';
import SEO from '../../components/SEO';
import { useUrlState } from '../explore/libraryUi';
import {
  AGENTIC_PATH, AGENTIC_PLAYBOOK_PATH, AGENTIC_KIT_PATH, AUTONOMY, GATES, PHASES, INPUTS, STRATEGY, OUTCOMES, PROTOTYPING,
  BRAIN, AGENTOPS, FOUNDATIONS, LAYER_FIT, autonomyCode, type Autonomy, type Phase,
} from './agenticModel';
import { layerPath } from './cognitiveopsLayers';

const SITE = 'https://nthakur.com';

const card = 'rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 md:p-6';
const tagCls = 'inline-block px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider';

const AutonomyChip: React.FC<{ a: Autonomy }> = ({ a }) => (
  <span title={`${AUTONOMY[a].code} · ${AUTONOMY[a].name}`} className="inline-block px-2 py-0.5 rounded-full bg-primary/10 dark:bg-secondary/15 text-primary dark:text-secondary text-[11px] font-bold">
    {autonomyCode(a)}
  </span>
);
const GateChip: React.FC<{ code: string }> = ({ code }) => (
  <span className="inline-block px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200 text-[11px] font-bold">HITL · {code}</span>
);

/** Agent and people lines at the foot of each block. */
const Owners: React.FC<{ agents: string; roles: string }> = ({ agents, roles }) => (
  <div className="mt-auto pt-3 border-t border-slate-200 dark:border-slate-700 text-[13px] leading-snug space-y-1">
    <div className="flex gap-1.5"><Bot size={14} className="text-primary dark:text-secondary shrink-0 mt-0.5" aria-label="Agent" /><span>{agents}</span></div>
    <div className="flex gap-1.5"><User size={14} className="text-slate-500 dark:text-slate-400 shrink-0 mt-0.5" aria-label="People" /><span>{roles}</span></div>
  </div>
);

/** Labelled flows between two blocks: a column of arrows on wide screens, a row on narrow ones. */
const Gutter: React.FC<{ flows: [string, 'fwd' | 'back'][] }> = ({ flows }) => (
  <div className="flex xl:flex-col items-center justify-center gap-2 xl:gap-6 py-1 xl:py-0 xl:w-24" aria-hidden="true">
    {flows.map(([label, dir]) => (
      <div key={label} className="flex xl:flex-col items-center gap-1 text-[11px] leading-tight text-slate-500 dark:text-slate-400 text-center">
        <span className="xl:hidden">{dir === 'fwd' ? '↓' : '↑'}</span>
        <span className="hidden xl:inline">{dir === 'fwd' ? '→' : '←'}</span>
        <span>{label}</span>
      </div>
    ))}
  </div>
);

/** Vertical flows between rows, placed under the column they leave. */
const Strip: React.FC<{ cols: ({ label: string; up?: boolean; tone?: 'amber' | 'teal' }[])[] }> = ({ cols }) => (
  <div className="grid grid-cols-1 xl:grid-cols-3 gap-2 xl:gap-28 py-3" aria-hidden="true">
    {cols.map((col, i) => (
      <div key={i} className="flex flex-wrap justify-center gap-x-6 gap-y-1">
        {col.map(f => (
          <span key={f.label} className={`inline-flex items-center gap-1 text-[11px] font-medium ${f.tone === 'amber' ? 'text-amber-700 dark:text-amber-400' : f.tone === 'teal' ? 'text-secondary-dark dark:text-secondary' : 'text-slate-500 dark:text-slate-400'}`}>
            {f.up ? <ArrowUp size={13} /> : <ArrowDown size={13} />} {f.label}
          </span>
        ))}
      </div>
    ))}
  </div>
);

const PhaseDetail: React.FC<{ p: Phase; prev?: Phase }> = ({ p, prev }) => {
  const gate = GATES.find(g => g.code === p.gate);
  return (
    <div className="rounded-2xl border-2 border-primary/30 dark:border-secondary/40 bg-white dark:bg-slate-800 p-6 md:p-8" aria-live="polite">
      <div className="flex flex-wrap items-baseline gap-3 mb-1">
        <span className="text-sm font-black text-primary dark:text-secondary">{p.num}</span>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{p.name}</h3>
      </div>
      <p className="text-slate-600 dark:text-slate-300 mb-6">
        The <b className="text-primary dark:text-secondary">{p.agent}</b> does the work; the <b className="text-slate-900 dark:text-white">{p.role}</b> owns the outcome.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div className="space-y-4">
          <div><div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">Skills</div><ul className="space-y-1">{p.skills.map(s => <li key={s}>{s}</li>)}</ul></div>
          <div><div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">Receives</div>{prev ? `${prev.handoff}, from ${prev.name}` : 'Validated hypotheses and funded bets'}</div>
          <div><div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">Hands off</div><b>{p.handoff}</b></div>
        </div>
        <div className="space-y-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">Autonomy</div>
            <div className="flex items-center gap-2 mb-1"><span className="text-slate-500 dark:text-slate-400">Layer 3</span><AutonomyChip a={p.autonomy.layer3} /><ArrowRight size={13} className="text-slate-400" /><span className="text-slate-500 dark:text-slate-400">Layer 4</span><AutonomyChip a={p.autonomy.layer4} /></div>
            <p className="text-slate-600 dark:text-slate-400">At Layer 4 the agent: {AUTONOMY[p.autonomy.layer4].agent.toLowerCase()} The person: {AUTONOMY[p.autonomy.layer4].human.toLowerCase()}</p>
          </div>
          <div><div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">The person always owns</div>{p.owns}</div>
          <div><div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">Guardrail</div>{p.guardrail}</div>
        </div>
        <div className="space-y-4">
          {gate ? (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 p-4">
              <div className="font-bold text-rose-900 dark:text-rose-200 mb-2">{gate.code} · {gate.name} gate</div>
              <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">{gate.checks.map(c => <li key={c} className="flex gap-2"><ShieldCheck size={14} className="text-rose-700 dark:text-rose-300 shrink-0 mt-0.5" />{c}</li>)}</ul>
            </div>
          ) : null}
          <div><div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">Measure</div><span className="inline-flex items-center gap-1.5"><Gauge size={14} className="text-primary dark:text-secondary" />{p.metric}</span></div>
          {p.related ? <Link to={p.related.to} className="inline-flex items-center gap-1 font-semibold text-primary dark:text-secondary hover:underline">{p.related.label} <ArrowRight size={14} /></Link> : null}
        </div>
      </div>
    </div>
  );
};

const AgenticDevOps: React.FC = () => {
  const [state, setState] = useUrlState(['phase', 'layer'] as const);
  // Build is the default: it is where most teams meet agents first.
  const selected = PHASES.find(p => p.slug === state.phase) ?? PHASES[3];
  const prev = PHASES[PHASES.indexOf(selected) - 1];
  const layer: 3 | 4 = state.layer === '3' ? 3 : 4;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: 'Agentic DevOps: the operating model for CognitiveOps Layers 3 and 4', description: 'How agents and people share the work across strategy, prototyping, governance and the full SDLC, with one Project Brain, autonomy levels A0–A3 and human-in-the-loop gates.', author: { '@type': 'Person', name: 'Naval Thakur', url: `${SITE}/about` }, url: `${SITE}${AGENTIC_PATH}` },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'The CognitiveOps Model', item: `${SITE}/cognitiveops` },
        { '@type': 'ListItem', position: 3, name: 'Agentic DevOps', item: `${SITE}${AGENTIC_PATH}` },
      ] },
    ],
  };

  return (
    <>
      <SEO title="Agentic DevOps: an operating model for AI agents across the SDLC | Naval Thakur"
        description="How agents and people share the work across strategy, prototyping, governance and the full SDLC: one Project Brain, autonomy levels A0–A3 and four human-in-the-loop gates. Part of the CognitiveOps Model."
        structuredData={schema} />

      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300 mb-4">
            <Link to="/" className="hover:underline">Home</Link> <span aria-hidden="true">/</span>{' '}
            <Link to="/cognitiveops" className="hover:underline">The CognitiveOps Model</Link>
          </nav>
          <div className="eyebrow mb-5"><BrainCircuit size={14} /> Operating model · CognitiveOps Layers 3–4</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Agentic DevOps</h1>
          <p className="text-xl text-slate-100 max-w-3xl mb-8">
            One Project Brain connects strategy, prototyping, governance and the full SDLC. Agents do the work; people own the outcomes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to={AGENTIC_PLAYBOOK_PATH} className="btn btn-accent"><Download size={16} /> Get the free playbook</Link>
            <Link to="/cognitiveops/assessment" className="btn btn-outline-light">Find your CognitiveOps layer</Link>
          </div>
        </div>
      </div>

      {/* Where it fits */}
      <Section bg="white">
        <div className="article-body mb-8 max-w-4xl">
          <h2 className="!mt-0">Where it fits in CognitiveOps</h2>
          <p>The CognitiveOps Model tells you <em>where you are</em>: Manual, Automated, Intelligent or Cognitive. Agentic DevOps describes <em>how work runs</em> once AI agents carry a real share of it, which is what Layers 3 and 4 look like in practice. Agent autonomy is graded <b>A0 to A3</b>, separate from the layer numbers.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LAYER_FIT.map(l => (
            <Link key={l.layer} to={layerPath(l.layer)} className={`group rounded-2xl border p-5 transition-colors ${l.layer >= 3 ? 'border-primary/30 dark:border-secondary/40 bg-primary/5 dark:bg-secondary/10' : 'border-slate-200 dark:border-slate-700'} hover:border-primary dark:hover:border-secondary`}>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">Layer {l.layer}</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary dark:group-hover:text-secondary">{l.name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">{l.fit}</p>
              <div className="text-xs font-semibold text-primary dark:text-secondary">Agent autonomy: {l.autonomy}</div>
            </Link>
          ))}
        </div>
      </Section>

      {/* The map */}
      <Section bg="gray" id="model">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-2">The operating model</h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-3xl">Strategy sets direction, prototyping proves what is worth building, the SDLC delivers it and AgentOps keeps it safe. Everything reads from and writes to the Project Brain. Select a phase below to see who does what.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-xs text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5"><Bot size={14} className="text-primary dark:text-secondary" /> Agent</span>
            <span className="inline-flex items-center gap-1.5"><User size={14} /> People</span>
            <span className="inline-flex items-center gap-1.5"><AutonomyChip a={1} /> Agent autonomy (A0–A3)</span>
            <span className="inline-flex items-center gap-1.5"><GateChip code="G1" /> Human-in-the-loop gate</span>
          </div>
        </div>

        {/* Row 1: signals, strategy, outcomes */}
        <div className="flex flex-col xl:flex-row items-stretch gap-2 xl:gap-0">
          <div className={`${card} flex flex-col gap-3 xl:w-[19%]`}>
            <span className={`${tagCls} self-start bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200`}>{INPUTS.tag}</span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{INPUTS.title}</h3>
            <ul className="text-sm text-slate-600 dark:text-slate-300 list-disc pl-5 space-y-1">{INPUTS.items.map(i => <li key={i}>{i}</li>)}</ul>
            <Owners agents={INPUTS.agents} roles={INPUTS.roles} />
          </div>
          <Gutter flows={[['customer demand', 'fwd']]} />
          <div className={`${card} flex-1`}>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`${tagCls} bg-primary/10 dark:bg-secondary/15 text-primary dark:text-secondary`}>Strategy and portfolio</span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Strategy sets direction; the portfolio decides what gets built</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-stretch">
              {[STRATEGY.spm, null, STRATEGY.ppm].map((b, i) => b ? (
                <div key={b.id} className="rounded-xl bg-primary/5 dark:bg-slate-900/60 p-4 flex flex-col gap-2">
                  <div><span className="text-xl font-black text-primary dark:text-secondary mr-2">{b.tag}</span><span className="font-semibold text-slate-900 dark:text-white">{b.title}</span></div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{b.summary}</p>
                  <div className="flex flex-wrap gap-1.5">{b.items.map(t => <span key={t} className="px-2 py-1 rounded-md bg-white dark:bg-slate-800 border border-primary/15 dark:border-slate-600 text-xs">{t}</span>)}</div>
                  <Owners agents={b.agents} roles={b.roles} />
                </div>
              ) : <div key={i} className="hidden md:flex items-center text-primary dark:text-secondary" aria-hidden="true"><ArrowRight size={20} /></div>)}
            </div>
          </div>
          <Gutter flows={[['outcomes against OKRs', 'back']]} />
          <div className={`${card} flex flex-col gap-3 xl:w-[19%]`}>
            <span className={`${tagCls} self-start bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200`}>Outcomes</span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{OUTCOMES.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{OUTCOMES.summary}</p>
            <dl className="text-sm divide-y divide-slate-200 dark:divide-slate-700">{OUTCOMES.rows.map(([k, v]) => <div key={k} className="py-1.5"><dt className="inline font-semibold text-slate-900 dark:text-white">{k}: </dt><dd className="inline text-slate-600 dark:text-slate-300">{v}</dd></div>)}</dl>
            <Owners agents={OUTCOMES.agents} roles={OUTCOMES.roles} />
          </div>
        </div>

        <Strip cols={[[{ label: 'problems worth testing' }], [{ label: 'priorities and funding' }, { label: 'status and signals', up: true }], [{ label: 'outcome metrics', up: true }]]} />

        {/* Row 2: prototyping, Project Brain, AgentOps */}
        <div className="flex flex-col xl:flex-row items-stretch gap-2 xl:gap-0">
          <div className={`${card} flex flex-col gap-4 xl:flex-1`}>
            <span className={`${tagCls} self-start bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200`}>Prototyping</span>
            <div><h3 className="text-lg font-bold text-slate-900 dark:text-white">{PROTOTYPING.title}</h3><p className="text-sm text-slate-600 dark:text-slate-300">{PROTOTYPING.summary}</p></div>
            <ol className="space-y-2.5">
              {PROTOTYPING.steps.map(([t, d], i) => (
                <li key={t} className="flex gap-3 text-sm">
                  <span className={`shrink-0 w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center ${i === PROTOTYPING.steps.length - 1 ? 'bg-slate-900 dark:bg-slate-600' : 'bg-amber-700'}`}>{i + 1}</span>
                  <span><b className="text-slate-900 dark:text-white">{t}</b><br /><span className="text-slate-600 dark:text-slate-400">{d}</span></span>
                </li>
              ))}
            </ol>
            <Owners agents={PROTOTYPING.agents} roles={PROTOTYPING.roles} />
          </div>
          <Gutter flows={[['validated learnings', 'fwd'], ['context and constraints', 'back']]} />
          <div className="rounded-2xl bg-slate-900 dark:bg-slate-950 text-white p-5 md:p-6 ring-4 ring-primary/20 dark:ring-secondary/20 flex flex-col gap-4 xl:flex-1">
            <div className="flex items-center gap-3">
              <BrainCircuit size={40} className="text-secondary shrink-0" />
              <div><h3 className="text-2xl font-bold">{BRAIN.title}</h3><div className="text-[11px] font-semibold uppercase tracking-wider text-secondary">{BRAIN.tagline}</div></div>
            </div>
            <p className="text-sm text-slate-300">{BRAIN.summary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {BRAIN.stores.map(s => (
                <details key={s.name} className="group rounded-lg bg-slate-800 px-3 py-2 text-[13px]">
                  <summary className="cursor-pointer list-none"><b className="block text-white">{s.name}</b><span className="text-slate-300">{s.holds}</span></summary>
                  <div className="mt-2 pt-2 border-t border-slate-700 text-slate-300 space-y-1"><div><b className="text-slate-200">Written by:</b> {s.writers}</div><div><b className="text-slate-200">Read by:</b> {s.readers}</div></div>
                </details>
              ))}
            </div>
            <div className="mt-auto rounded-xl border border-secondary/50 px-4 py-3 text-[13px] text-slate-200"><b className="text-secondary">Orchestrator:</b> {BRAIN.orchestrator}</div>
          </div>
          <Gutter flows={[['agent actions and traces', 'fwd'], ['policies and approvals', 'back']]} />
          <div className={`${card} flex flex-col gap-4 xl:flex-1`}>
            <span className={`${tagCls} self-start bg-secondary/15 text-secondary-dark dark:text-secondary`}>Practice</span>
            <div><h3 className="text-lg font-bold text-slate-900 dark:text-white">{AGENTOPS.title}</h3><p className="text-sm text-slate-600 dark:text-slate-300">{AGENTOPS.summary}</p></div>
            <div className="rounded-xl bg-secondary/10 p-3">
              <b className="text-sm text-slate-900 dark:text-white">Autonomy levels</b>
              <div className="flex flex-wrap gap-1.5 mt-2">{AUTONOMY.map(a => <span key={a.code} className="px-2 py-1 rounded-full bg-white dark:bg-slate-900 text-xs"><b className="text-primary dark:text-secondary">{a.code}</b> {a.name}</span>)}</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {AGENTOPS.practices.map(([t, d]) => <div key={t} className="rounded-xl bg-secondary/10 p-3 text-[13px] text-slate-700 dark:text-slate-300"><b className="block text-sm text-slate-900 dark:text-white">{t}</b>{d}</div>)}
            </div>
            <Owners agents={AGENTOPS.agents} roles={AGENTOPS.roles} />
          </div>
        </div>

        <Strip cols={[[{ label: 'validated hypothesis', tone: 'amber' }], [{ label: 'specs and context' }, { label: 'telemetry and outcomes', up: true }], [{ label: 'gates and guardrails', tone: 'teal' }]]} />

        {/* Row 3: the SDLC */}
        <div className={card}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`${tagCls} bg-primary/10 dark:bg-secondary/15 text-primary dark:text-secondary`}>Full SDLC</span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Every phase: an agent does the work, a person owns the outcome, a handoff carries the context</h3>
            </div>
            <div className="flex items-center gap-2 text-sm" role="group" aria-label="Show autonomy at">
              <span className="text-slate-500 dark:text-slate-400">Autonomy at</span>
              {([3, 4] as const).map(l => (
                <button key={l} type="button" aria-pressed={layer === l} onClick={() => setState({ layer: l === 4 ? '' : '3' })}
                  className={`px-3 py-1 rounded-full border text-xs font-bold ${layer === l ? 'bg-primary text-white border-primary dark:bg-secondary dark:text-primary dark:border-secondary' : 'border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300'}`}>
                  Layer {l}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11 gap-2 mb-6" role="tablist" aria-label="SDLC phases">
            {PHASES.map(p => {
              const on = p.slug === selected.slug;
              const a = layer === 3 ? p.autonomy.layer3 : p.autonomy.layer4;
              return (
                <button key={p.slug} type="button" role="tab" aria-selected={on} onClick={() => setState({ phase: p.slug })}
                  className={`min-w-0 text-left rounded-xl border p-3 xl:p-2.5 flex flex-col gap-1.5 transition-colors ${on ? 'border-primary bg-primary/5 dark:border-secondary dark:bg-secondary/10 ring-1 ring-primary dark:ring-secondary' : 'border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-secondary'} ${p.slug === 'retire' ? 'border-dashed' : ''}`}>
                  <span className="text-[11px] font-black text-primary dark:text-secondary">{p.num}</span>
                  <span className="font-bold text-slate-900 dark:text-white leading-tight xl:text-sm hyphens-auto [overflow-wrap:anywhere]">{p.name}</span>
                  <span className="text-[12px] text-slate-600 dark:text-slate-300 leading-tight hyphens-auto [overflow-wrap:anywhere]">{p.agent}</span>
                  <span className="flex flex-wrap gap-1 mt-auto pt-1"><AutonomyChip a={a} />{p.gate ? <GateChip code={p.gate} /> : null}</span>
                </button>
              );
            })}
          </div>
          <PhaseDetail p={selected} prev={prev} />
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-4">Every handoff is written to the Project Brain, so the next agent, and the next person, starts with full context. Support and Learn close the loop back to signals, strategy and prototyping.</p>
        </div>

        <Strip cols={[[], [{ label: 'tools, models, access and people', up: true }], []]} />

        {/* Row 4: foundations */}
        <div className={card}>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`${tagCls} bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200`}>Foundations</span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">What every agent and every person stands on</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {FOUNDATIONS.map(([t, items]) => (
              <div key={t} className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 p-4">
                <b className="block text-slate-900 dark:text-white mb-2">{t}</b>
                <ul className="text-[13px] text-slate-600 dark:text-slate-300 space-y-1">{items.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Autonomy and gates */}
      <Section bg="white" id="autonomy">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-2">Autonomy levels, A0 to A3</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-5">Autonomy is set per task, not per agent. The same agent can act alone on a reversible fix and only draft on anything that touches customers.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead><tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700"><th className="py-2 pr-3">Level</th><th className="py-2 pr-3">Agent</th><th className="py-2 pr-3">Person</th><th className="py-2">Becomes normal at</th></tr></thead>
                <tbody>
                  {AUTONOMY.map(a => (
                    <tr key={a.code} className="border-b border-slate-100 dark:border-slate-800 align-top">
                      <td className="py-3 pr-3"><b className="text-primary dark:text-secondary">{a.code}</b><br /><span className="text-slate-900 dark:text-white font-semibold">{a.name}</span></td>
                      <td className="py-3 pr-3 text-slate-700 dark:text-slate-300">{a.agent}<br /><span className="text-xs text-slate-500 dark:text-slate-400">e.g. {a.example}</span></td>
                      <td className="py-3 pr-3 text-slate-700 dark:text-slate-300">{a.human}</td>
                      <td className="py-3 text-slate-700 dark:text-slate-300">{a.layer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-2">Four human-in-the-loop gates</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-5">Gates are where a named person decides. Everything between gates can be delegated as far as the evidence allows.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {GATES.map(g => (
                <div key={g.code} className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/60 dark:bg-rose-900/10 p-4">
                  <div className="font-bold text-slate-900 dark:text-white">{g.code} · {g.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">{g.when}</div>
                  <ul className="text-[13px] text-slate-700 dark:text-slate-300 space-y-1 list-disc pl-4">{g.checks.slice(0, 2).map(c => <li key={c}>{c}</li>)}</ul>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">The full gate checklists are in the playbook.</p>
          </div>
        </div>
      </Section>

      {/* Next steps */}
      <Section bg="gray">
        <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-6">Put it to work</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`${card} flex flex-col`}>
            <Download className="w-7 h-7 text-primary dark:text-secondary mb-3" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">The Agentic DevOps Playbook</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">Agent specs for all 11 phases, the Project Brain spec, an autonomy decision matrix, gate checklists, an AgentOps scorecard and a rollout plan by layer. Free, by email.</p>
            <Link to={AGENTIC_PLAYBOOK_PATH} className="btn btn-primary mt-auto self-start">Get the playbook</Link>
          </div>
          <div className={`${card} flex flex-col`}>
            <Crown className="w-7 h-7 text-primary dark:text-secondary mb-3" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Implementation kit</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">Templates you can adopt as they are: agent registry, policy-as-code starters, eval suites, a Project Brain schema and a 90-day plan. In development.</p>
            <Link to={AGENTIC_KIT_PATH} className="btn btn-outline mt-auto self-start">Register interest</Link>
          </div>
          <div className={`${card} flex flex-col`}>
            <Gauge className="w-7 h-7 text-primary dark:text-secondary mb-3" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Are you ready for agents?</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">Agents amplify whatever process you have. The CognitiveOps assessment shows your layer and what to fix first.</p>
            <Link to="/cognitiveops/assessment" className="btn btn-outline mt-auto self-start">Take the assessment</Link>
          </div>
        </div>
      </Section>
    </>
  );
};

export default AgenticDevOps;
