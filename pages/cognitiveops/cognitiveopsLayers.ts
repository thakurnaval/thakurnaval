/**
 * The CognitiveOps Model in detail: one entry per layer, the same fields for each,
 * so the layer pages, the comparison matrix and the playbook stay consistent.
 */

export type LayerNum = 1 | 2 | 3 | 4;

export const DIMENSIONS = [
  { key: 'people', name: 'People and roles' },
  { key: 'process', name: 'Process and decisions' },
  { key: 'delivery', name: 'Delivery' },
  { key: 'security', name: 'Security' },
  { key: 'cost', name: 'Cloud cost' },
  { key: 'data', name: 'Data and AI' },
  { key: 'governance', name: 'Governance' },
] as const;

export type DimensionKey = typeof DIMENSIONS[number]['key'];

export interface LayerDetail {
  level: LayerNum;
  slug: string;
  name: string;
  title: string;
  tagline: string;
  summary: string[];
  dimensions: Record<DimensionKey, string>;
  signals: string[];
  antiPatterns: [string, string][];
  metrics: [string, string][];
  /** How to reach the next layer (or, at Layer 4, how to stay there). */
  next: { heading: string; horizon: string; steps: string[] };
}

export const LAYERS_PATH = '/cognitiveops/layers';

export const LAYERS: LayerDetail[] = [
  {
    level: 1, slug: 'manual', name: 'Manual', title: 'Layer 1: Manual Ops',
    tagline: 'Work gets done by people, by hand, and knowledge lives in their heads.',
    summary: [
      'At Layer 1, releases are events. Someone follows a document, or a memory of one, to build, test and deploy. Security reviews happen near the end, if at all, and the cloud bill arrives as a surprise.',
      'Nothing here is a moral failing. Many successful products were built this way. The cost shows up as scale grows: releases slow down, the same few people are always on call, and every incident starts with someone asking who knows how this works.',
    ],
    dimensions: {
      people: 'A few experts hold the keys. Hand-offs between development, operations and security happen by ticket or by chat.',
      process: 'Decisions are made in meetings and rarely written down. Change approval is a calendar slot, not a check.',
      delivery: 'Manual builds and deployments, often outside working hours. Releases are monthly or rarer and frequently rolled back by hand.',
      security: 'A review or penetration test before major releases. Credentials are shared and long-lived.',
      cost: 'One monthly bill with no breakdown by team or product. Nobody owns a budget below the department.',
      data: 'Logs exist but are searched by hand during incidents. AI use is individual and unsanctioned.',
      governance: 'Policies live in documents. Compliance is proven by collecting screenshots before an audit.',
    },
    signals: [
      'A release needs a named person to be awake and available.',
      'You learn about outages from customers more often than from alerts.',
      'Nobody can say what each team spent on cloud last month.',
      'Onboarding an engineer takes weeks of shadowing.',
      'The answer to "how does this get deployed?" is a person, not a pipeline.',
    ],
    antiPatterns: [
      ['Buying a tool to skip the habit', 'A CI/CD product does nothing if builds still depend on one laptop. Start with a scripted, repeatable build.'],
      ['Jumping to AI', 'Agents amplify the process they are given. Automating a manual mess produces a faster mess.'],
      ['Hero culture', 'Rewarding the people who fix outages at 2 a.m. makes the outages permanent.'],
    ],
    metrics: [
      ['Deployment frequency', 'Monthly or less'],
      ['Lead time for changes', 'Weeks to months'],
      ['Time to restore service', 'Hours to days'],
      ['Cost allocated to an owner', 'Under 20%'],
    ],
    next: {
      heading: 'Moving to Layer 2: make it repeatable', horizon: 'Typically 6–12 months',
      steps: [
        'Put every service in version control with a scripted build that anyone can run.',
        'Build and test automatically on every commit; make the main branch always releasable.',
        'Write infrastructure as code for one environment, then all of them.',
        'Add dependency, secret and IaC scanning to the pipeline.',
        'Tag every cloud resource with an owner and show each team its own spend.',
        'Define SLOs for your most important services and alert on them, not on CPU.',
      ],
    },
  },
  {
    level: 2, slug: 'automated', name: 'Automated', title: 'Layer 2: Automated DevSecOps',
    tagline: 'Pipelines do the repeatable work; people still make every judgement call.',
    summary: [
      'Layer 2 is where most mature enterprises sit. Code is built, tested, scanned and deployed by pipeline. Infrastructure is code. Teams can see their cloud spend. On-call is structured and SLOs exist.',
      'The limit is that automation executes decisions people have already made. Alerts still need a human to interpret them, scan results still need a human to triage them, and cost spikes are still noticed after the fact. Throughput is high, but judgement is the bottleneck.',
    ],
    dimensions: {
      people: 'Cross-functional teams own services end to end. Platform engineers maintain shared pipelines and templates.',
      process: 'Changes flow through pull requests with automated checks. Approvals are mostly automatic for low-risk changes.',
      delivery: 'CI/CD on every merge, deployments daily to weekly, automated rollback for critical services.',
      security: 'SAST, DAST, dependency and secret scanning in every pipeline. Findings are triaged by people and the backlog grows.',
      cost: 'Resources are tagged and showback is in place. Commitments are bought by hand once a year.',
      data: 'Centralised logs, metrics and traces. Dashboards per service. AI assistants are allowed in the IDE.',
      governance: 'Some policies run as code in pipelines. Audit evidence is partly generated automatically.',
    },
    signals: [
      'Every service deploys through a pipeline, and nobody touches production by hand.',
      'You have more alerts and scan findings than people to look at them.',
      'Cost reports are accurate but always about last month.',
      'Incidents are well run but still start with a human reading dashboards.',
      'Developers use AI assistants, but nothing in the delivery system depends on them.',
    ],
    antiPatterns: [
      ['Mistaking automation for maturity', 'Fast pipelines that ship unreviewed risk are not progress. Measure change failure rate, not just frequency.'],
      ['Alert and finding fatigue', 'If people silence alerts to cope, the system is producing noise, not signal. Tune before you add AI.'],
      ['Pilots without a platform', 'Ten teams trying ten AI tools creates cost and risk without compounding learning.'],
    ],
    metrics: [
      ['Deployment frequency', 'Daily to weekly'],
      ['Change failure rate', '10–20%'],
      ['Critical findings open longer than 30 days', 'Tracked, often rising'],
      ['Cost allocated to an owner', '70–90%'],
    ],
    next: {
      heading: 'Moving to Layer 3: add intelligence where judgement is the bottleneck', horizon: 'Typically 6–12 months',
      steps: [
        'Start a Project Brain from what you already have: backlog, code graph, telemetry and incident history in one searchable place.',
        'Use AI for first-pass code review and test generation, at autonomy A0–A1, with people approving at the merge gate.',
        'Correlate alerts and summarise incidents with AIOps; measure time to detect and diagnose.',
        'Use AI to triage and explain security findings; people still decide.',
        'Forecast cloud cost from usage trends and flag anomalies daily.',
        'Name an AgentOps owner: evals, guardrails and observability for every AI system you run.',
      ],
    },
  },
  {
    level: 3, slug: 'intelligent', name: 'Intelligent', title: 'Layer 3: Intelligent Operations',
    tagline: 'AI drafts, triages and predicts; people approve at defined gates.',
    summary: [
      'At Layer 3, AI augments the decisions that slowed Layer 2. Agents draft stories, code, tests and change records. Incidents arrive already correlated and summarised. Security findings come with an explanation and a suggested fix. Cost forecasts are predictive.',
      'People remain in every decision loop, but they review and approve rather than produce from scratch. This is where Agentic DevOps begins: agents work in each SDLC phase at autonomy A0–A1, with A2 for reversible tasks, and four human-in-the-loop gates keep risk contained.',
    ],
    dimensions: {
      people: 'Engineers review and steer agent output. New roles appear: an AgentOps lead and engineers who write and test agent skills.',
      process: 'Plan-first agent workflows. Every agent action is traced, and humans approve at design, merge, release and production gates.',
      delivery: 'Agents draft code and tests; first-pass merge rate becomes a key measure. Releases are progressive with automatic rollback.',
      security: 'AI triages and explains findings, drafts fixes and keeps threat models current. Exceptions still need a person.',
      cost: 'Predictive forecasting and daily anomaly detection. Rightsizing recommendations arrive with the evidence attached.',
      data: 'A Project Brain gives agents shared context. Retrieval over runbooks, ADRs and incident history.',
      governance: 'Policy-as-code covers most controls. Evals and guardrails exist for every agent; usage and cost are observable.',
    },
    signals: [
      'Agents open pull requests and draft change records every day, and people approve them.',
      'Incidents start with a summary of probable cause, not a blank dashboard.',
      'You can say how often agent output is accepted first time, by phase.',
      'Security findings arrive with a proposed fix attached.',
      'Someone owns the evals and guardrails for your agents.',
    ],
    antiPatterns: [
      ['Approval theatre', 'People rubber-stamping agent output is worse than no gate. Review plans, sample deeply, and track what reviewers catch.'],
      ['Context starvation', 'Agents without the Project Brain guess. Most "bad AI output" is missing context, not a weak model.'],
      ['Unmeasured autonomy', 'Raising autonomy without evals and traces is a bet, not a decision.'],
    ],
    metrics: [
      ['First-pass acceptance of agent output', '50–70%, rising'],
      ['Time to diagnose incidents', 'Down 30–50% from Layer 2'],
      ['Agent actions traced', '100%'],
      ['Forecast accuracy, monthly cloud spend', 'Within ±10%'],
    ],
    next: {
      heading: 'Moving to Layer 4: let agents act, with people governing above them', horizon: 'Typically 9–18 months',
      steps: [
        'Build golden-task eval suites for each agent skill, and gate every skill version on them.',
        'Raise autonomy task by task, from A1 to A2, where actions are reversible and evals pass consistently.',
        'Give agents a short, approved list of production actions with auto-rollback and a tested kill switch.',
        'Let production signals (SLO breaches, failed builds, cost anomalies) create work that agents pick up.',
        'Measure agents on the value scorecard: autonomy rate, rework and cost per change.',
        'Redesign roles: agent supervisors and skill engineers, with clear RACI for every gate.',
      ],
    },
  },
  {
    level: 4, slug: 'cognitive', name: 'Cognitive', title: 'Layer 4: Cognitive (AI-Native Ops)',
    tagline: 'Agents act within guardrails; people set intent, own outcomes and handle exceptions.',
    summary: [
      'Layer 4 is the frontier. Agents operate across the SDLC at autonomy A2, and A3 where evals prove it safe. Known incident patterns are remediated without waiting for a person. Commitments are bought and released by policy. Security policy is enforced continuously by agents, not by periodic audit.',
      'People do not disappear; their work moves up. They set intent, design guardrails, decide at the gates that matter and learn from what the system surfaces. The Agentic DevOps operating model describes how this runs day to day.',
    ],
    dimensions: {
      people: 'People set intent and own outcomes. Agent supervisors and skill engineers are established roles with career paths.',
      process: 'Agents act and report; people approve only at gates where risk or irreversibility demands it. Exceptions route to a named person.',
      delivery: 'Routine changes flow end to end through agents. Production signals become work automatically and the loop closes itself.',
      security: 'Continuous, agent-enforced policy. Agent identities with least privilege and a tamper-proof audit trail.',
      cost: 'Spend optimises itself within policy: rightsizing, scheduling and commitments adjust continuously.',
      data: 'The Project Brain is the system of record for intent, decisions and lessons. Every agent starts with full context.',
      governance: 'Autonomy is granted per task from eval evidence and revoked automatically when quality drops. Regulatory evidence is continuous.',
    },
    signals: [
      'Most routine changes reach production without anyone writing code by hand.',
      'Agents fix known incident patterns before a person is paged.',
      'Autonomy levels are set by eval results, and drop automatically when quality slips.',
      'Leaders spend review time on outcomes and exceptions, not on status.',
      'You can show an auditor every agent action and the approval behind it.',
    ],
    antiPatterns: [
      ['Autonomy creep', 'Permissions widen quietly over time. Review agent scopes as you would privileged human access.'],
      ['Losing the craft', 'If nobody can do the work without agents, nobody can judge it either. Keep people practising.'],
      ['Optimising the wrong goal', 'Agents pursue the metric they are given. Tie every agent to the value scorecard, not to activity.'],
    ],
    metrics: [
      ['Autonomy rate (changes completed without human edits)', 'Tracked by task type'],
      ['Incidents auto-remediated', 'A growing share of known patterns'],
      ['Rework on agent changes', 'Below the human baseline'],
      ['Cost per change', 'Falling quarter on quarter'],
    ],
    next: {
      heading: 'Staying at Layer 4: keep the system honest', horizon: 'Continuous',
      steps: [
        'Run evals continuously in production, not only at release.',
        'Review agent permissions and autonomy levels every quarter.',
        'Feed every retro and post-mortem into the Project Brain and update skills from them.',
        'Keep a human-run game day for every critical system, so people can still operate it.',
        'Track the value scorecard monthly and retire agents that do not move it.',
      ],
    },
  },
];

export const layerPath = (level: number) => `${LAYERS_PATH}/${LAYERS[level - 1].slug}`;
export const layerBySlug = (slug: string) => LAYERS.find(l => l.slug === slug);
