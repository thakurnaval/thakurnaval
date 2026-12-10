import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import Section from '../../components/Section';
import SEO from '../../components/SEO';
import { GatedGuideHero, esc, openPrintable, printStyles } from '../../components/GatedGuide';
import { AGENTIC_PATH, AGENTIC_PLAYBOOK_PATH, AGENTIC_KIT_PATH, AUTONOMY, GATES, PHASES, BRAIN, AGENTOPS, FOUNDATIONS, LAYER_FIT, autonomyCode } from './agenticModel';

const PAGE_URL = `https://nthakur.com${AGENTIC_PLAYBOOK_PATH}`;

/** Decide the highest autonomy a task may run at. Every condition for a level must hold. */
const DECISION_MATRIX: [string, string, string, string, string][] = [
  ['Question', 'A0 Suggest', 'A1 Draft', 'A2 Act, then report', 'A3 Autonomous'],
  ['Can the action be fully reversed?', 'Any', 'Any', 'Yes, within minutes', 'Yes, automatically'],
  ['Blast radius if it goes wrong', 'Any', 'Any', 'One team or service', 'One component, no customers'],
  ['Eval pass rate on golden tasks', 'Any', '70% or more', '85% or more', '95% or more over 50+ runs'],
  ['Regulated data or customer-facing?', 'Any', 'Any', 'Internal only', 'No'],
  ['Novelty of the situation', 'Any', 'Any', 'Seen before', 'Matches a known, documented pattern'],
];

const DEMOTION = [
  'Eval pass rate falls below the level\'s threshold for two consecutive runs.',
  'An agent action causes an incident or a customer-visible error.',
  'A reviewer reverses more than 10% of the agent\'s actions in a week.',
  'The agent\'s skill, model or tools change: it restarts one level lower until evals pass again.',
];

const SCORECARD: [string, string, string][] = [
  ['Autonomy rate', 'Share of tasks completed with no human edits, by task type', 'Rising where evals allow'],
  ['First-pass acceptance', 'Agent output accepted at the gate without changes', '70% or more at Layer 3'],
  ['Rework rate', 'Agent changes reverted or fixed within 30 days', 'Below your human baseline'],
  ['Eval pass rate', 'Golden-task results per skill version', 'Gates every release of a skill'],
  ['Escalation rate', 'Tasks handed to a person on low confidence', 'Stable; spikes mean drift'],
  ['Cost per change', 'Model, tool and review cost per merged change', 'Falling quarter on quarter'],
  ['Agent-caused incidents', 'Incidents where an agent action was a contributing cause', 'Zero for A3 tasks'],
  ['Time to kill switch', 'From detection to all agent actions stopped', 'Under five minutes, tested monthly'],
];

const BRAIN_RULES = [
  ['Structured, not chat logs', 'Store records with a type, owner, source and date. Agents retrieve facts, not transcripts.'],
  ['Provenance on everything', 'Every record says which agent or person wrote it and from what evidence.'],
  ['Scoped access', 'Agents read only the stores their registry entry allows; writes go through the Orchestrator.'],
  ['Freshness targets', 'Each store has a maximum age. Stale context is flagged before an agent uses it.'],
  ['Decisions are append-only', 'ADRs, approvals and lessons are never edited in place; new records supersede old ones.'],
];

const FAILURE_MODES: [string, string][] = [
  ['Tools before operating model', 'Teams buy coding agents and bolt them onto an unchanged process. Throughput rises in one phase and queues form in the next.'],
  ['No shared memory', 'Each agent starts from zero. Handoffs lose context, output quality looks random, and people stop trusting it.'],
  ['Approval theatre', 'Gates exist on paper, but reviewers approve summaries they have not checked. Track what reviewers catch; if it is nothing, the gate is decorative.'],
  ['Autonomy by enthusiasm', 'Levels rise because a demo went well, not because evals passed. Make autonomy a recorded decision with evidence.'],
  ['Measuring activity', 'Counting agent tasks or lines generated rewards noise. Measure outcomes on the value scorecard.'],
];

function openPlaybook(email: string) {
  void email;
  const footer = (n: number) => `<div class="footer"><span>Agentic DevOps Playbook · nthakur.com · © Naval Thakur 2026</span><span>Page ${n}</span></div>`;
  const li = (xs: string[]) => `<ul>${xs.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const phaseRows = (ps: typeof PHASES) => ps.map(p => `<tr><td class="k">${esc(p.num)} ${esc(p.name)}</td><td><b>${esc(p.agent)}</b><br>Owner: ${esc(p.role)}<br><span style="color:#64748b">${esc(p.skills.join(' · '))}</span></td><td>${esc(autonomyCode(p.autonomy.layer3))} → ${esc(autonomyCode(p.autonomy.layer4))}${p.gate ? `<br><b>${esc(p.gate)}</b>` : ''}</td><td>${esc(p.handoff)}</td><td>${esc(p.guardrail)}<br><span style="color:#64748b">Measure: ${esc(p.metric)}</span></td></tr>`).join('');
  const phaseTable = (ps: typeof PHASES) => `<table><tr><th>Phase</th><th>Agent and owner</th><th>Autonomy L3 → L4</th><th>Hands off</th><th>Guardrail and measure</th></tr>${phaseRows(ps)}</table>`;

  openPrintable(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Agentic DevOps Playbook — Naval Thakur</title><style>${printStyles('#271789', '#1e1b4b')}</style></head><body>
<div class="cover"><div class="tag">Playbook · CognitiveOps Layers 3–4</div><h1>The Agentic DevOps<br>Playbook</h1><p>An operating model for AI agents across strategy, prototyping, governance and the full SDLC. Agents do the work; people own the outcomes.</p><div class="rule"></div><div class="by">By Naval Thakur · nthakur.com</div></div>

<div class="page"><h2>1. Why you need an operating model</h2>
<p>Most organisations meet AI agents one tool at a time: a coding assistant here, an incident summariser there. Each helps locally, and none changes how work flows. Queues move to the next phase, context is lost at every handoff, and nobody can say how much autonomy any agent actually has.</p>
<p>Agentic DevOps is the operating model for <b>Layers 3 and 4 of the CognitiveOps Model</b>. CognitiveOps tells you where you are; this playbook describes how work runs once agents carry a real share of it.</p>
<h3>Five principles</h3>${li(['Agents do the work; a named person owns every outcome.', 'Every handoff is written to one shared Project Brain, so the next agent and the next person start with full context.', 'Autonomy is granted per task, from evidence, and can be taken away automatically.', 'People decide at four gates where risk or irreversibility demands it, and nowhere else by default.', 'Agents are measured on outcomes, not activity.'])}
<h3>Where you should start</h3><table><tr><th>Layer</th><th>What to do</th><th>Agent autonomy</th></tr>${LAYER_FIT.map(l => `<tr><td class="k">${l.layer} · ${esc(l.name)}</td><td>${esc(l.fit)}</td><td>${esc(l.autonomy)}</td></tr>`).join('')}</table>${footer(2)}</div>

<div class="page"><h2>2. The model on one page</h2>
<table><tr><th>Block</th><th>Purpose</th><th>Key agents</th></tr>
<tr><td class="k">Customer and market signals</td><td>Feedback, tickets, usage, market intel, incidents and regulation feed demand.</td><td>Signal Agent</td></tr>
<tr><td class="k">Strategy and portfolio</td><td>SPM turns strategy into bets tied to goals; PPM turns funded bets into governed work.</td><td>Strategy Agent, Portfolio Agent</td></tr>
<tr><td class="k">Prototyping</td><td>Frame, hypothesise, experiment, build throwaway prototypes, test, decide, hand off.</td><td>Prototyper Agent, Research Synthesis Agent</td></tr>
<tr><td class="k">Project Brain</td><td>Shared memory, context and orchestration for every agent and person.</td><td>Orchestrator</td></tr>
<tr><td class="k">AgentOps and governance</td><td>Autonomy levels, guardrails, gates, escalation, evals, observability, improvement.</td><td>Governance, Eval and FinOps Agents</td></tr>
<tr><td class="k">Full SDLC</td><td>Eleven phases from Plan to Retire, each with an agent, an owner and a handoff.</td><td>Eleven phase agents</td></tr>
<tr><td class="k">Value scorecard</td><td>Business, customer, delivery and agent outcomes against OKRs.</td><td>Insights Agent</td></tr>
<tr><td class="k">Foundations</td><td>Platform, agent registry, trust and compliance, people and ways of working.</td><td>—</td></tr></table>
<h3>Foundations checklist</h3><table>${FOUNDATIONS.map(([t, xs]) => `<tr><td class="k">${esc(t)}</td><td>${esc(xs.join('; '))}</td></tr>`).join('')}</table>${footer(3)}</div>

<div class="page"><h2>3. Autonomy levels and how to set them</h2>
<table><tr><th>Level</th><th>Agent</th><th>Person</th><th>Example</th></tr>${AUTONOMY.map(a => `<tr><td class="k">${esc(a.code)} ${esc(a.name)}</td><td>${esc(a.agent)}</td><td>${esc(a.human)}</td><td>${esc(a.example)}</td></tr>`).join('')}</table>
<h3>Decision matrix</h3><p>Set the highest level for which <b>every</b> condition holds. Record the decision, the evidence and the owner in the agent registry.</p>
<table>${DECISION_MATRIX.map((r, i) => `<tr>${r.map((c, j) => i === 0 ? `<th>${esc(c)}</th>` : j === 0 ? `<td class="k">${esc(c)}</td>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>
<h3>Automatic demotion</h3>${li(DEMOTION)}${footer(4)}</div>

<div class="page"><h2>4. The four human-in-the-loop gates</h2>
<p>At each gate a named person decides, using evidence the agent must attach. If the evidence is missing, the gate fails; reviewers should never reconstruct it themselves.</p>
${GATES.map(g => `<div class="box"><b>${esc(g.code)} · ${esc(g.name)}</b> <span style="color:#64748b">(${esc(g.when)})</span>${li(g.checks)}</div>`).join('')}
<h3>Making gates real</h3>${li(['Review the plan and a sample of the work, not only the summary.', 'Log what each reviewer catches. A gate that never catches anything is either unnecessary or not being done.', 'Time-box gates. A gate that takes days pushes teams to bypass it.'])}${footer(5)}</div>

<div class="page"><h2>5. Agent specifications: Plan to Secure</h2>${phaseTable(PHASES.slice(0, 6))}${footer(6)}</div>
<div class="page"><h2>5. Agent specifications: Release to Retire</h2>${phaseTable(PHASES.slice(6))}
<div class="box"><b>Every agent's registry entry records:</b> purpose, owner, skills and versions, allowed tools, Project Brain stores it may read and write, autonomy per task type, the gate it feeds, eval suite, token budget and kill switch.</div>${footer(7)}</div>

<div class="page"><h2>6. The Project Brain</h2><p>${esc(BRAIN.summary)} <b>Orchestrator:</b> ${esc(BRAIN.orchestrator)}</p>
<table><tr><th>Store</th><th>Holds</th><th>Written by</th><th>Read by</th></tr>${BRAIN.stores.map(s => `<tr><td class="k">${esc(s.name)}</td><td>${esc(s.holds)}</td><td>${esc(s.writers)}</td><td>${esc(s.readers)}</td></tr>`).join('')}</table>
<h3>Design rules</h3><table>${BRAIN_RULES.map(([t, d]) => `<tr><td class="k">${esc(t)}</td><td>${esc(d)}</td></tr>`).join('')}</table>${footer(8)}</div>

<div class="page"><h2>7. AgentOps and the scorecard</h2>
<table>${AGENTOPS.practices.map(([t, d]) => `<tr><td class="k">${esc(t)}</td><td>${esc(d)}</td></tr>`).join('')}</table>
<h3>AgentOps scorecard</h3><table><tr><th>Metric</th><th>Definition</th><th>Target</th></tr>${SCORECARD.map(([m, d, t]) => `<tr><td class="k">${esc(m)}</td><td>${esc(d)}</td><td>${esc(t)}</td></tr>`).join('')}</table>${footer(9)}</div>

<div class="page"><h2>8. Rollout by layer</h2>
<h3>From Layer 2 to Layer 3 (first 90 days)</h3>
<div class="box"><b>Days 1–30 · Foundations.</b>${li(['Name an AgentOps lead and an executive owner.', 'Stand up the Project Brain from existing systems: backlog, code graph, telemetry, incident history.', 'Create the agent registry; register the AI tools already in use.', 'Pick two phases to start, usually Build and Review & test.'])}</div>
<div class="box"><b>Days 31–60 · First agents at A0–A1.</b>${li(['Coding and Test Agents draft pull requests and tests; G2 merge gate enforced.', 'Write golden-task evals for each skill from 30–50 real past tasks.', 'Trace every agent action and its cost.'])}</div>
<div class="box"><b>Days 61–90 · Measure and extend.</b>${li(['Report first-pass acceptance and rework against the human baseline.', 'Add Requirements, Security and Operate agents at A1.', 'Use the decision matrix to move the first reversible tasks to A2.'])}</div>
<h3>From Layer 3 to Layer 4</h3>${li(['Raise autonomy task by task as evals pass; never by agent or by team.', 'Give the SRE Agent a short, approved list of reversible production actions behind G4.', 'Let production signals create work agents pick up, closing the loop.', 'Move people into agent supervisor and skill engineer roles with clear RACI.', 'Review agent permissions quarterly, like privileged human access.'])}${footer(10)}</div>

<div class="page"><h2>9. Five failure modes</h2>
<table>${FAILURE_MODES.map(([t, d]) => `<tr><td class="k">${esc(t)}</td><td>${esc(d)}</td></tr>`).join('')}</table>
<div class="cta"><div style="font-size:9.5px;letter-spacing:2px;text-transform:uppercase;color:#5eead4;font-weight:700">Next step</div><div style="font-size:13px;font-weight:700;margin:6px 0">Find your CognitiveOps layer before you scale agents</div><div style="font-size:11px;color:#e2e8f0">Free assessment: nthakur.com/cognitiveops/assessment · Interactive model: nthakur.com${AGENTIC_PATH}</div></div>${footer(11)}</div>
</body></html>`);
}

const CHAPTERS: [string, string][] = [
  ['Why you need an operating model', 'Where Agentic DevOps sits in CognitiveOps, five principles and where to start for your layer.'],
  ['The model on one page', 'Signals, strategy, prototyping, Project Brain, AgentOps, the SDLC, the value scorecard and foundations.'],
  ['Autonomy levels and how to set them', 'A0–A3 with a decision matrix and automatic demotion rules.'],
  ['The four gates', 'Full checklists for design, merge, release and production change, and how to keep them honest.'],
  ['Agent specifications', 'All 11 phases: agent, owner, skills, autonomy at Layers 3 and 4, handoff, guardrail and measure.'],
  ['The Project Brain', 'Ten stores, who writes and reads each one, and five design rules.'],
  ['AgentOps and the scorecard', 'Eight metrics that show whether agents are helping.'],
  ['Rollout by layer', 'A 90-day plan from Layer 2 to 3, and the moves from Layer 3 to 4.'],
  ['Five failure modes', 'What stalls agentic transformations, and what to do instead.'],
];

const AgenticDevOpsPlaybook: React.FC = () => (
  <>
    <SEO title="Agentic DevOps Playbook — Free PDF | Naval Thakur"
      description="An operating model for AI agents across the SDLC: autonomy decision matrix, gate checklists, agent specs for 11 phases, the Project Brain, an AgentOps scorecard and a rollout plan by CognitiveOps layer. Free PDF."
      structuredData={{ '@context': 'https://schema.org', '@type': 'Article', headline: 'The Agentic DevOps Playbook — Free PDF', author: { '@type': 'Person', name: 'Naval Thakur', url: 'https://nthakur.com/about' }, url: PAGE_URL }} />
    <GatedGuideHero
      badge="Free PDF · Playbook" badgeIcon={<BookOpen size={14} />}
      title="The Agentic DevOps Playbook"
      intro="How to run software delivery with AI agents doing real work and people owning the outcomes. The detailed companion to the interactive Agentic DevOps model."
      bullets={['Autonomy decision matrix (A0–A3) and demotion rules', 'Checklists for the four human-in-the-loop gates', 'Agent specs for all 11 SDLC phases', 'Project Brain spec and AgentOps scorecard', 'Rollout plan by CognitiveOps layer']}
      topic="Agentic DevOps Playbook PDF Download" cta="Download the Playbook" readyText="Your 11-page playbook is ready."
      onOpen={openPlaybook} />

    <Section bg="white">
      <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-6">What's inside</h2>
      <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CHAPTERS.map(([t, d], i) => (
          <li key={t} className="rounded-xl border border-slate-200 dark:border-slate-700 p-5">
            <div className="text-xs font-black text-primary dark:text-secondary mb-1">{String(i + 1).padStart(2, '0')}</div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">{t}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{d}</p>
          </li>
        ))}
      </ol>
    </Section>

    <Section bg="gray">
      <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-2">A preview: the autonomy decision matrix</h2>
      <p className="text-slate-600 dark:text-slate-300 mb-6">Set the highest level for which every condition holds, and record the evidence.</p>
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
        <table className="w-full text-sm">
          <thead><tr className="text-left">{DECISION_MATRIX[0].map(h => <th key={h} className="p-3 border-b border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">{h}</th>)}</tr></thead>
          <tbody>{DECISION_MATRIX.slice(1, 4).map(r => <tr key={r[0]}>{r.map((c, j) => <td key={j} className={`p-3 border-b border-slate-100 dark:border-slate-700 ${j === 0 ? 'font-semibold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">Two more conditions and the demotion rules are in the playbook.</p>
      <div className="flex flex-wrap gap-3 mt-8">
        <Link to={AGENTIC_PATH} className="btn btn-outline">Explore the interactive model <ArrowRight size={15} /></Link>
        <Link to={AGENTIC_KIT_PATH} className="btn btn-outline">Implementation kit: register interest</Link>
      </div>
    </Section>
  </>
);

export default AgenticDevOpsPlaybook;
