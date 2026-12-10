import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, Database, ShieldCheck, FlaskConical, ListChecks, CalendarRange, MessageSquare } from 'lucide-react';
import Section from '../../components/Section';
import SEO from '../../components/SEO';
import { GatedGuideHero } from '../../components/GatedGuide';
import { AGENTIC_PATH, AGENTIC_PLAYBOOK_PATH } from './agenticModel';

const CONTENTS = [
  { icon: ListChecks, title: 'Agent registry template', body: 'One entry per agent: purpose, owner, skills and versions, tools, Project Brain scopes, autonomy per task, eval suite, budget and kill switch.' },
  { icon: Database, title: 'Project Brain schema', body: 'Record types for all ten stores, with provenance, access scopes and freshness targets, ready to map onto the tools you already run.' },
  { icon: ShieldCheck, title: 'Policy-as-code starters', body: 'Guardrails for agent permissions, sandboxed runs, secrets and the four gates, as starting policies to adapt.' },
  { icon: FlaskConical, title: 'Eval suite templates', body: 'Golden-task formats, scoring rubrics and regression checks per skill version, with worked examples for coding and incident triage.' },
  { icon: CalendarRange, title: '90-day rollout plan', body: 'Week-by-week plan from Layer 2 to Layer 3, with owners, milestones and the scorecard to report each month.' },
  { icon: MessageSquare, title: 'Optional workshop', body: 'A working session with Naval to tailor the kit to your organisation and set your first autonomy decisions.' },
];

/**
 * Interest capture for the Agentic DevOps implementation kit. The kit is built
 * once enough teams ask for it; until then this page records demand.
 */
const AgenticDevOpsKit: React.FC = () => (
  <>
    <SEO title="Agentic DevOps Implementation Kit — Register Interest | Naval Thakur"
      description="Templates to put Agentic DevOps into practice: agent registry, Project Brain schema, policy-as-code starters, eval suites and a 90-day rollout plan. Register your interest." />
    <GatedGuideHero
      badge="In development · Implementation kit" badgeIcon={<Crown size={14} />}
      title="The Agentic DevOps Implementation Kit"
      intro="The playbook explains the operating model. The kit gives your platform and AgentOps teams the templates to run it, so you start from working artefacts instead of a blank page."
      bullets={['Agent registry and Project Brain schema', 'Policy-as-code starters for guardrails and gates', 'Eval suite templates with worked examples', '90-day rollout plan and monthly scorecard', 'Optional tailoring workshop with Naval']}
      topic="Agentic DevOps Implementation Kit Interest" cta="Register my interest"
      readyTitle="Thanks, you're on the list" readyText="Naval will be in touch personally about timing and pricing."
      openLabel="Read the free playbook meanwhile"
      onOpen={() => { window.location.href = AGENTIC_PLAYBOOK_PATH; }} />

    <Section bg="white">
      <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-6">What the kit will include</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CONTENTS.map(c => (
          <div key={c.title} className="rounded-xl border border-slate-200 dark:border-slate-700 p-5 flex gap-4">
            <c.icon className="w-6 h-6 text-primary dark:text-secondary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">{c.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{c.body}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-8">
        Not ready for a kit? Start with the <Link to={AGENTIC_PATH} className="text-primary dark:text-secondary underline">interactive Agentic DevOps model</Link> and the <Link to={AGENTIC_PLAYBOOK_PATH} className="text-primary dark:text-secondary underline">free playbook</Link>.
      </p>
    </Section>
  </>
);

export default AgenticDevOpsKit;
