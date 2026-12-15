
import React from 'react';
import { Link } from 'react-router-dom';
import SimplePage from '../../components/SimplePage';
import { BrainCircuit, Clock, FileText, MessageSquare, Sparkles } from 'lucide-react';

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "The Autonomy Slider: How Much Should Your Coding Agent Decide?",
      "description": "Coding agents can now do anything from finishing a line to shipping a feature. The real question is how far to slide autonomy for each kind of work, and what evidence should move it.",
      "author": {
        "@type": "Person",
        "name": "Naval Thakur",
        "url": "https://nthakur.com/about",
        "jobTitle": "Practice Manager, SLB"
      },
      "publisher": {
        "@type": "Person",
        "name": "Naval Thakur",
        "url": "https://nthakur.com"
      },
      "datePublished": "2026-12-15",
      "dateModified": "2026-12-15",
      "url": "https://nthakur.com/articles/autonomy-slider-coding-agents",
      "image": "https://nthakur.com/assets/img/profile.jpg",
      "keywords": "ai coding agent autonomy, autonomy slider, agentic engineering, ai coding agents, human in the loop, cognitiveops, ai sdlc",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://nthakur.com/articles/autonomy-slider-coding-agents"
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://nthakur.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Articles",
          "item": "https://nthakur.com/articles"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "The Autonomy Slider: How Much Should Your Coding Agent Decide?",
          "item": "https://nthakur.com/articles/autonomy-slider-coding-agents"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the autonomy slider?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The autonomy slider, a framing popularised by Andrej Karpathy, describes AI tools as offering a range of autonomy, from suggesting a line of code to completing whole tasks. The person chooses how much the AI decides, and can set it differently for different kinds of work."
          }
        },
        {
          "@type": "Question",
          "name": "How much autonomy should a coding agent have?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the task. Set autonomy per task category based on reversibility, blast radius, how cheaply the result can be verified, and evidence such as first-time acceptance and revert rates. For most teams today, drafting changes for human approval is the right default."
          }
        },
        {
          "@type": "Question",
          "name": "When is it safe to let an agent merge its own changes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Only for reversible, low-risk, well-tested work where measured evidence shows the agent is reliable, such as formatting or lint fixes, and only with guardrails like diff limits, full logging and a quick way to roll back."
          }
        },
        {
          "@type": "Question",
          "name": "How does the autonomy slider relate to CognitiveOps?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The slider's positions map to the CognitiveOps layers (Manual, Automated, Intelligent, Cognitive) and to the A0 to A3 autonomy levels of the Agentic DevOps model. In both, autonomy is earned per task, backed by evidence, with people owning outcomes."
          }
        }
      ]
    }
  ]
};

const AutonomySliderCodingAgents: React.FC = () => {
  return (
    <SimplePage
      title="The Autonomy Slider: How Much Should Your Coding Agent Decide?"
      subtitle="Coding agents can now do anything from finishing a line to shipping a feature. The real question is how far to slide autonomy for each kind of work, and what evidence should move it."
      structuredData={SCHEMA}
    >
      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Not a switch, a slider</h2>
          <p className="leading-relaxed">In his 2025 talk <em>Software Is Changing (Again)</em> at Y Combinator's AI Startup School, Andrej Karpathy described AI tools as having an <strong>autonomy slider</strong>. At one end, the AI completes the line you are typing. Further along, it edits a block you selected, then changes a whole file, then works across the repository. At the far end, an agent takes a task and returns a finished change. The person decides how far to slide it, task by task.</p>
          <p className="leading-relaxed">That framing is more useful than the debate it replaces. "Should we let AI write our code?" has no good answer. "How much should the agent decide for <em>this</em> kind of work, and what would make us trust it with more?" does.</p>
          <p className="leading-relaxed">The question matters more now than a year ago, because the slider goes much further. Agents run tests, read logs, open pull requests and fix their own failures. The tools will happily run at full autonomy. Whether they should is a decision engineering teams have to make on purpose.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Four positions on the slider</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Suggest</h3>
              <p className="text-sm">The agent proposes; a person writes or accepts every change. Completions, inline suggestions, chat answers. The person stays the author.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Draft for Approval</h3>
              <p className="text-sm">The agent prepares a complete change, such as a pull request with tests, and a person reviews and merges it. This is where most teams should do most agent work today.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <FileText className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Act and Report</h3>
              <p className="text-sm">The agent makes the change and tells you, and a person can reverse it. Suitable only for reversible, well-tested, low-blast-radius work.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <BrainCircuit className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Autonomous in Guardrails</h3>
              <p className="text-sm">The agent acts within hard limits with no routine review. Reserved for narrow tasks where evaluations have shown it is reliable.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Where to set the slider</h2>
          <p className="leading-relaxed">Those four positions map directly onto the <Link to="/cognitiveops" className="text-primary dark:text-secondary hover:underline">CognitiveOps Model</Link>: Manual, Automated, Intelligent and Cognitive, and onto the A0 to A3 autonomy levels in the <Link to="/cognitiveops/agentic-devops" className="text-primary dark:text-secondary hover:underline">Agentic DevOps model</Link>. The important point in both is that autonomy is set <strong>per task, not per agent</strong>. The same agent can act alone on a formatting fix and only make suggestions on anything touching payments.</p>
          <p className="leading-relaxed">Four questions decide the position. <strong>Is it reversible?</strong> A change you can roll back in a minute can go further than a database migration. <strong>What is the blast radius?</strong> Internal tooling is not customer data. <strong>Can we verify it cheaply?</strong> Strong tests let an agent go further, because a green build means something. <strong>What does the evidence say?</strong> How often has the agent's work in this category been accepted first time, and how often reverted?</p>
          <p className="leading-relaxed">A reasonable starting point for most teams looks like this. <strong>Suggest</strong> for anything touching security, authentication, payments, data migrations or public APIs: the agent advises, people write. <strong>Draft for approval</strong> as the default for feature work, bug fixes, tests and refactoring: the agent prepares the pull request and a person reviews it properly. <strong>Act and report</strong> for mechanical, reversible changes with strong tests: formatting, lint fixes, dependency patch updates, regenerated snapshots. <strong>Autonomous in guardrails</strong> for very little at first, perhaps nothing, until a category has months of clean evidence behind it.</p>
          <p className="leading-relaxed">Treat that as a starting point to argue with, not a standard. A team with excellent tests and instant rollbacks can slide further. A team in a regulated domain may never go past drafts, and that is a sound decision, not a lack of ambition.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">What should move the slider</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex items-start">
              <Clock className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">First-Time Acceptance</h4>
                <p className="text-sm">Track how often reviewers merge the agent's work without edits, per task type. A high, stable rate is the main evidence for sliding further.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Reverts and Escapes</h4>
                <p className="text-sm">Count changes that passed review but were later reverted or caused incidents. One serious escape should move the slider back.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Test Strength</h4>
                <p className="text-sm">The better the tests, the further the slider can go. Weak tests make a green build meaningless, at any autonomy level.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Reversibility</h4>
                <p className="text-sm">Feature flags, quick rollbacks and small changes make higher autonomy safer. Invest in them first.</p>
              </div>
            </div>
            <div className="flex items-start">
              <MessageSquare className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Reviewer Capacity</h4>
                <p className="text-sm">If reviewers are rubber-stamping, you are already running at a higher autonomy than you chose. Either slow the agent or slide back.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Written Context</h4>
                <p className="text-sm">Agents with access to architecture decisions, conventions and past fixes need less supervision. Context is a prerequisite for autonomy.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Common pitfalls</h2>
          <div className="space-y-4">
            <p>These are the ways teams set the slider badly:</p>
            <ul className="list-disc list-inside space-y-3">
              <li><strong>One Setting for Everything:</strong> Running the agent at the same autonomy for a typo and a schema change. Set it per task category.</li>
              <li><strong>Sliding on Enthusiasm:</strong> Raising autonomy because a demo went well, not because the numbers support it.</li>
              <li><strong>Approval Theatre:</strong> "Draft for approval" where approval takes ten seconds is really "act and report" without the reporting.</li>
              <li><strong>Never Sliding Back:</strong> Treating autonomy as permanent. After an escape, reduce autonomy for that category until the evidence recovers.</li>
              <li><strong>Forgetting Juniors:</strong> If agents take all the small tasks, people early in their careers lose the work they learn from. Decide deliberately what stays with people.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Where to start</h2>
          <p className="leading-relaxed">List the kinds of work your team gives to agents today, and write down where the slider sits for each. Most teams find they have never discussed it, and that different people are running at very different settings.</p>
          <p className="leading-relaxed">Agree a position per category, measure first-time acceptance and reverts for a month, and then decide what moves. For a worked example of one category, see <Link to="/articles/self-healing-pipelines" className="text-primary dark:text-secondary hover:underline">self-healing pipelines</Link>, where an agent fixes failed builds under a retry budget and the same review gates as people. The <Link to="/ai-sdlc/field-guide" className="text-primary dark:text-secondary hover:underline">AI-Native SDLC Field Guide</Link> covers each phase of delivery, and the <Link to="/cognitiveops/assessment" className="text-primary dark:text-secondary hover:underline">CognitiveOps Maturity Assessment</Link> shows which layer your team is really working at.</p>
        </section>

        <section className="border-t border-slate-200 dark:border-slate-800 pt-8">
          <p className="italic">The question is never whether the agent can do it. It is how far to slide the autonomy for this kind of work, and what evidence would make you slide it further.</p>
        </section>
      </div>
    </SimplePage>
  );
};

export default AutonomySliderCodingAgents;
