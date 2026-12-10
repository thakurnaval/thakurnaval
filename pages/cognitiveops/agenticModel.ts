/**
 * Agentic DevOps: the operating model for CognitiveOps Layers 3 and 4.
 * One data source for the interactive page, the gated playbook and the layer pages.
 *
 * Naming: agent autonomy uses A0–A3 so it never collides with the CognitiveOps
 * layers (Layer 1–4). Human-in-the-loop gates are G1–G4.
 */

export const AGENTIC_PATH = '/cognitiveops/agentic-devops';
export const AGENTIC_PLAYBOOK_PATH = '/cognitiveops/agentic-devops/playbook';
export const AGENTIC_KIT_PATH = '/cognitiveops/agentic-devops/implementation-kit';

export type Autonomy = 0 | 1 | 2 | 3;

export interface AutonomyLevel {
  level: Autonomy;
  code: string;
  name: string;
  /** What the agent does and what the person does. */
  agent: string;
  human: string;
  /** Where in CognitiveOps this level becomes normal. */
  layer: string;
  example: string;
}

export const AUTONOMY: AutonomyLevel[] = [
  { level: 0, code: 'A0', name: 'Suggest', agent: 'Recommends; changes nothing.', human: 'Decides and does the work.',
    layer: 'From Layer 2: assistants in the IDE and review comments.', example: 'Flags a risky dependency in a pull request.' },
  { level: 1, code: 'A1', name: 'Draft for approval', agent: 'Prepares the change in full.', human: 'Approves before it takes effect.',
    layer: 'Normal at Layer 3.', example: 'Writes the user stories; the product owner accepts them.' },
  { level: 2, code: 'A2', name: 'Act, then report', agent: 'Acts within its scope and reports what it did.', human: 'Reviews after the fact; can reverse.',
    layer: 'Normal at Layer 4 for reversible work.', example: 'Fixes a failing test and opens the pull request.' },
  { level: 3, code: 'A3', name: 'Autonomous within guardrails', agent: 'Acts end to end inside policy.', human: 'Handles exceptions and sets the guardrails.',
    layer: 'Layer 4, only for well-evaluated, bounded tasks.', example: 'Restarts an unhealthy pod and closes the alert.' },
];

export interface Gate { code: string; name: string; when: string; checks: string[] }

export const GATES: Gate[] = [
  { code: 'G1', name: 'Design review', when: 'Before build starts',
    checks: ['The design meets the stated non-functional needs', 'ADRs record the options considered and why one was chosen', 'A threat model exists for new trust boundaries', 'API contracts are versioned and agreed with consumers'] },
  { code: 'G2', name: 'Merge', when: 'Before code reaches the main branch',
    checks: ['A person has read the plan and the diff, not just the summary', 'Tests cover the acceptance criteria and pass', 'No new critical findings from security scans', 'The change is small enough to reverse on its own'] },
  { code: 'G3', name: 'Release', when: 'Before a change reaches users',
    checks: ['A change record exists, written by the agent and checked by a person', 'Rollback has been tested for this release', 'Feature flags or canary steps limit the blast radius', 'On-call knows what is shipping and when'] },
  { code: 'G4', name: 'Production change', when: 'Before an agent changes a live system',
    checks: ['The action is on the approved list for this agent and environment', 'Confidence is above the threshold for unattended action', 'The action is reversible, or a person approves it', 'The kill switch is tested and the audit trail is on'] },
];

export interface Phase {
  num: string;
  slug: string;
  name: string;
  agent: string;
  role: string;
  skills: string[];
  /** Typical autonomy as a team moves from Layer 3 to Layer 4. */
  autonomy: { layer3: Autonomy; layer4: Autonomy };
  gate?: string;
  handoff: string;
  /** What the person still owns, whatever the agent does. */
  owns: string;
  guardrail: string;
  metric: string;
  related?: { label: string; to: string };
}

export const PHASES: Phase[] = [
  { num: '01', slug: 'plan', name: 'Plan', agent: 'Planning Agent', role: 'Product Owner', skills: ['Backlog refinement', 'Estimation', 'Dependency mapping'],
    autonomy: { layer3: 0, layer4: 1 }, handoff: 'Prioritised epics',
    owns: 'What gets built and in what order.', guardrail: 'Works only from funded bets and OKRs in the Project Brain.', metric: 'Share of epics traced to an OKR',
    related: { label: 'Better technical reviews and meetings', to: '/articles/better-technical-reviews-and-meetings' } },
  { num: '02', slug: 'requirements', name: 'Requirements', agent: 'Requirements Agent', role: 'Business Analyst', skills: ['User stories', 'Acceptance criteria', 'Non-functional needs'],
    autonomy: { layer3: 1, layer4: 1 }, handoff: 'Ready stories',
    owns: 'Whether a story is ready and testable.', guardrail: 'Every story needs testable acceptance criteria before it is marked ready.', metric: 'Stories reopened for unclear criteria',
    related: { label: 'AI in requirements', to: '/ai-sdlc/requirements' } },
  { num: '03', slug: 'design', name: 'Design', agent: 'Architect Agent', role: 'Solution Architect', skills: ['System design', 'ADR writing', 'Threat modelling'],
    autonomy: { layer3: 0, layer4: 1 }, gate: 'G1', handoff: 'ADRs and API contracts',
    owns: 'Architecture decisions and their trade-offs.', guardrail: 'Proposes options with trade-offs; never picks a design alone.', metric: 'Designs changed after build started',
    related: { label: 'Architecture decision records', to: '/articles/architecture-decision-records' } },
  { num: '04', slug: 'build', name: 'Build', agent: 'Coding Agent', role: 'Developer', skills: ['Code generation', 'Refactoring', 'Unit tests'],
    autonomy: { layer3: 1, layer4: 2 }, handoff: 'Pull request',
    owns: 'The plan before coding and the code that merges.', guardrail: 'Plan first, small pull requests, sandboxed runs, no secrets in context.', metric: 'First-pass merge rate',
    related: { label: 'AI-assisted coding', to: '/ai-sdlc/coding' } },
  { num: '05', slug: 'review-and-test', name: 'Review & test', agent: 'Test Agent', role: 'QA Engineer', skills: ['Test generation', 'Regression suites', 'Code review'],
    autonomy: { layer3: 1, layer4: 2 }, gate: 'G2', handoff: 'Tested, merged build',
    owns: 'Whether the change is good enough to merge.', guardrail: 'Cannot weaken or delete existing tests to make a build pass.', metric: 'Escaped defects per release',
    related: { label: 'AI in testing', to: '/ai-sdlc/testing' } },
  { num: '06', slug: 'secure', name: 'Secure', agent: 'Security Agent', role: 'Security Engineer', skills: ['SAST / DAST', 'SBOM and dependencies', 'Secrets detection'],
    autonomy: { layer3: 1, layer4: 2 }, handoff: 'Security sign-off',
    owns: 'Risk acceptance and exceptions.', guardrail: 'Can block a merge, never approve its own exception.', metric: 'Mean time to fix critical findings',
    related: { label: 'Cognitive DevSecOps', to: '/secops/cognitive-devsecops' } },
  { num: '07', slug: 'release', name: 'Release', agent: 'Release Agent', role: 'Release Manager', skills: ['CI/CD pipelines', 'Infrastructure as code', 'Canary and feature flags'],
    autonomy: { layer3: 0, layer4: 1 }, gate: 'G3', handoff: 'Release and change record',
    owns: 'When a change reaches users.', guardrail: 'Progressive rollout with automatic rollback on SLO breach.', metric: 'Change failure rate',
    related: { label: 'AI in deployment', to: '/ai-sdlc/deployment' } },
  { num: '08', slug: 'operate', name: 'Operate', agent: 'SRE Agent', role: 'Site Reliability Engineer', skills: ['Observability', 'Incident triage', 'Auto-remediation'],
    autonomy: { layer3: 1, layer4: 2 }, gate: 'G4', handoff: 'Incidents and telemetry',
    owns: 'Production and the error budget.', guardrail: 'Unattended actions only from an approved, reversible runbook list.', metric: 'Time to restore service',
    related: { label: 'Site reliability engineering', to: '/devops/sre' } },
  { num: '09', slug: 'support', name: 'Support', agent: 'Support Agent', role: 'Support Engineer', skills: ['Ticket triage', 'Knowledge base', 'Bug reproduction'],
    autonomy: { layer3: 1, layer4: 2 }, handoff: 'Defects to the backlog',
    owns: 'The customer relationship and escalations.', guardrail: 'Hands over to a person on low confidence or any sign of customer harm.', metric: 'Tickets resolved without escalation',
    related: { label: 'Blameless incident review', to: '/articles/blameless-incident-review' } },
  { num: '10', slug: 'learn', name: 'Learn', agent: 'Insights Agent', role: 'Product Manager', skills: ['Product analytics', 'Retrospectives', 'DORA review'],
    autonomy: { layer3: 1, layer4: 2 }, handoff: 'Insights back to the Project Brain',
    owns: 'What the organisation concludes and changes.', guardrail: 'Separates evidence from interpretation in every summary.', metric: 'Retro actions closed within a cycle',
    related: { label: 'Team health check', to: '/articles/team-health-check' } },
  { num: '11', slug: 'retire', name: 'Retire', agent: 'Decommission Agent', role: 'Platform Engineer', skills: ['Usage analysis', 'Data archival', 'Dependency clean-up'],
    autonomy: { layer3: 0, layer4: 0 }, handoff: 'Sunset record and lessons',
    owns: 'The decision to switch something off.', guardrail: 'Read-only: proposes retirements, people carry them out.', metric: 'Cost of idle or orphaned services',
    related: { label: 'FinOps optimisation', to: '/finops/optimization' } },
];

export interface Block { id: string; tag: string; title: string; summary: string; items: string[]; agents: string; roles: string }

export const INPUTS: Block = {
  id: 'inputs', tag: 'Inputs', title: 'Customer and market signals', summary: 'What the organisation hears before it decides what to build.',
  items: ['Customer feedback and NPS', 'Support tickets and bug reports', 'Product usage analytics', 'Market and competitor intelligence', 'Incidents and technical debt', 'Regulatory change'],
  agents: 'Signal Agent: clusters and summarises feedback', roles: 'Customer success · Product marketing',
};

export const STRATEGY: { spm: Block; ppm: Block } = {
  spm: { id: 'spm', tag: 'SPM', title: 'Strategic portfolio management', summary: 'Turns strategy into investable outcomes and keeps every bet tied to a goal.',
    items: ['Strategy and OKRs', 'Value streams', 'Investment themes', 'Roadmap bets', 'Outcome tracking'],
    agents: 'Strategy Agent: market and KPI synthesis, scenario models', roles: 'CPO / CTO · Portfolio board' },
  ppm: { id: 'ppm', tag: 'PPM', title: 'Project and portfolio management', summary: 'Turns funded bets into resourced, governed work flowing into delivery.',
    items: ['Demand intake', 'Prioritise (WSJF)', 'Funding and capacity', 'Schedule and resources', 'Risk, status and governance'],
    agents: 'Portfolio Agent: status roll-ups, risk flags, capacity forecasts', roles: 'PMO lead · Portfolio manager' },
};

export const OUTCOMES: { title: string; summary: string; rows: [string, string][]; agents: string; roles: string } = {
  title: 'Value scorecard', summary: 'One view of whether the work moved the goals.',
  rows: [['Business', 'OKR attainment, revenue and cost impact'], ['Customer', 'NPS, adoption, retention'], ['Delivery', 'DORA four keys, flow time'], ['Agents', 'Autonomy rate, rework, cost per change']],
  agents: 'Insights Agent', roles: 'CPO · Portfolio board',
};

export const PROTOTYPING: { title: string; summary: string; steps: [string, string][]; agents: string; roles: string } = {
  title: 'From hypothesis to delivery', summary: 'Learn cheaply before building for real.',
  steps: [
    ['Frame the problem', 'User pain, evidence and who is affected'],
    ['Write the hypothesis', '"We believe [change] for [users] will [outcome]; we\'ll know when [metric]."'],
    ['Design the experiment', 'Smallest test, success threshold, time-box'],
    ['Build the prototype', 'Agent-generated clickable or throwaway code: hours, not weeks'],
    ['Test with users', 'Interviews, usability sessions, fake-door or A/B tests'],
    ['Learn and decide', 'Pivot, persevere or kill, judged against the threshold'],
    ['Hand off to delivery', 'Validated hypothesis, prototype and metrics go to the SDLC backlog'],
  ],
  agents: 'Prototyper Agent · Research Synthesis Agent', roles: 'Product designer · Product manager · Tech lead',
};

export interface BrainStore { name: string; holds: string; writers: string; readers: string }

export const BRAIN: { title: string; tagline: string; summary: string; stores: BrainStore[]; orchestrator: string } = {
  title: 'Project Brain', tagline: 'Shared memory · context · orchestration',
  summary: 'The single source of truth every agent reads from and writes back to, so each handoff starts with full context.',
  stores: [
    { name: 'Intent', holds: 'OKRs, bets, hypotheses', writers: 'Strategy and Portfolio Agents, product leaders', readers: 'Planning, Prototyper and Insights Agents' },
    { name: 'Customer signals', holds: 'Feedback, tickets, NPS, usage', writers: 'Signal and Support Agents', readers: 'Planning, Prototyper and Insights Agents' },
    { name: 'Backlog', holds: 'Epics, stories, acceptance criteria', writers: 'Planning and Requirements Agents', readers: 'Architect, Coding and Test Agents' },
    { name: 'Architecture', holds: 'ADRs, API contracts, threat models', writers: 'Architect and Security Agents', readers: 'Coding, Test and Release Agents' },
    { name: 'Code graph', holds: 'Repos, dependencies, ownership', writers: 'Coding and Decommission Agents', readers: 'Every delivery agent' },
    { name: 'Quality signals', holds: 'Tests, coverage, scan results', writers: 'Test and Security Agents', readers: 'Release Agent, G2 and G3 reviewers' },
    { name: 'Policies', holds: 'Guardrails, permissions, compliance', writers: 'Governance Agent, risk and compliance', readers: 'The Orchestrator and every agent' },
    { name: 'Agent registry', holds: 'Agents, skills, versions, scopes', writers: 'AgentOps lead, Eval Agent', readers: 'The Orchestrator' },
    { name: 'Telemetry', holds: 'SLOs, incidents, usage, cost', writers: 'SRE and FinOps Agents', readers: 'Insights, Release and Support Agents' },
    { name: 'Decisions and lessons', holds: 'Retros, post-mortems, agent memory', writers: 'Insights Agent, every person', readers: 'Every agent at the start of a task' },
  ],
  orchestrator: 'Routes work to the right agent, assembles its context, enforces gates and records every decision.',
};

export const AGENTOPS: { title: string; summary: string; practices: [string, string][]; agents: string; roles: string } = {
  title: 'AgentOps and governance', summary: 'Keeps autonomous work safe, measurable and improving.',
  practices: [
    ['Guardrails', 'Policy-as-code, scoped permissions, secrets vaulting, sandboxed runs'],
    ['Human-in-the-loop gates', 'G1 design review · G2 merge · G3 release · G4 production change'],
    ['Escalation and exceptions', 'Confidence thresholds, hand-off to a person, auto-rollback, kill switch'],
    ['Evals', 'Golden-task suites, regression evals per skill version, hallucination checks'],
    ['Observability', 'Trace every agent action, tool call and cost; token budgets and alerts'],
    ['Continuous improvement', 'Retros and post-mortems feed the brain; skills and prompts are versioned'],
  ],
  agents: 'Governance Agent · Eval Agent · FinOps Agent', roles: 'AgentOps lead · Platform engineer · Risk and compliance',
};

export const FOUNDATIONS: [string, string[]][] = [
  ['Platform and toolchain', ['Connectors to Git, Jira, CI/CD, cloud and observability', 'Model gateway: model choice, routing, fallbacks', 'Sandboxed development and test environments', 'Golden paths on an internal developer platform']],
  ['Agent and skills registry', ['Catalogue of every agent: purpose, owner, version', 'Skills library with tests and a changelog', 'Permission scopes per agent and environment', 'Onboarding and retirement of agents']],
  ['Trust, risk and compliance', ['Agent identities with least-privilege access', 'Tamper-proof audit trail of actions and approvals', 'Data privacy, residency and PII handling', 'AI regulation (such as the EU AI Act) and model risk reviews']],
  ['People and ways of working', ['New roles: agent supervisor, skill engineer', 'Upskilling and pairing people with agents', 'Cadence: quarterly planning, reviews, retros', 'Change management and clear ownership (RACI)']],
];

/** The labelled flows between blocks, in reading order. */
export const FLOWS: [string, string, string][] = [
  ['Signals', 'Strategy and portfolio', 'customer demand'],
  ['Signals', 'Prototyping', 'problems worth testing'],
  ['Strategy and portfolio', 'Project Brain', 'priorities and funding'],
  ['Project Brain', 'Strategy and portfolio', 'status and signals'],
  ['Value scorecard', 'Strategy and portfolio', 'outcomes against OKRs'],
  ['Prototyping', 'Project Brain', 'validated learnings'],
  ['Project Brain', 'Prototyping', 'context and constraints'],
  ['Project Brain', 'AgentOps', 'agent actions and traces'],
  ['AgentOps', 'Project Brain', 'policies and approvals'],
  ['AgentOps', 'Value scorecard', 'outcome metrics'],
  ['Prototyping', 'SDLC', 'validated hypothesis'],
  ['Project Brain', 'SDLC', 'specs and context'],
  ['SDLC', 'Project Brain', 'telemetry and outcomes'],
  ['AgentOps', 'SDLC', 'gates and guardrails'],
  ['Foundations', 'SDLC', 'tools, models, access and people'],
];

/** How Agentic DevOps maps onto the CognitiveOps layers. */
export const LAYER_FIT: { layer: number; name: string; fit: string; autonomy: string }[] = [
  { layer: 1, name: 'Manual', fit: 'Not yet. Agents amplify whatever process exists, including a broken one. Build pipelines first.', autonomy: 'None' },
  { layer: 2, name: 'Automated', fit: 'Prepare. Stand up the Project Brain stores you already have (backlog, code graph, telemetry) and try assistants at A0.', autonomy: 'A0' },
  { layer: 3, name: 'Intelligent', fit: 'Adopt. Agents draft work in every phase; people approve at the gates. AgentOps becomes a real practice.', autonomy: 'A0–A1, A2 for reversible tasks' },
  { layer: 4, name: 'Cognitive', fit: 'Operate. Agents act and report across the SDLC; people set intent, own outcomes and handle exceptions.', autonomy: 'A2 normal, A3 where evals prove it' },
];

export const autonomyCode = (a: Autonomy) => AUTONOMY[a].code;
