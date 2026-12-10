
import React from 'react';
import { Link } from 'react-router-dom';
import SimplePage from '../../components/SimplePage';
import { BarChart3, BrainCircuit, GitMerge, Search, Sparkles, Workflow } from 'lucide-react';

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "From DevOps to CognitiveOps: What Changes, Really?",
      "description": "DevOps automated the work. CognitiveOps adds judgement to it. What actually changes for people, process and tooling as a team moves through the four layers.",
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
      "datePublished": "2026-12-10",
      "dateModified": "2026-12-10",
      "url": "https://nthakur.com/articles/devops-to-cognitiveops",
      "image": "https://nthakur.com/assets/img/profile.jpg",
      "keywords": "cognitiveops maturity model, cognitiveops, devops maturity, AI in DevOps, agentic devops, AIOps, intelligent operations, AI-native operations",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://nthakur.com/articles/devops-to-cognitiveops"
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
          "name": "From DevOps to CognitiveOps: What Changes, Really?",
          "item": "https://nthakur.com/articles/devops-to-cognitiveops"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is CognitiveOps?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "CognitiveOps is a maturity model for engineering operations in the age of AI. It describes four layers, Manual, Automated, Intelligent and Cognitive, and what people, process and tooling look like at each, across DevOps, SecOps, FinOps and GenAI."
          }
        },
        {
          "@type": "Question",
          "name": "How is CognitiveOps different from DevOps?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "DevOps made delivery repeatable through automation. CognitiveOps builds on it by adding judgement: AI that drafts, triages and predicts at Layer 3, and agents that act within guardrails at Layer 4, with people owning outcomes at defined gates."
          }
        },
        {
          "@type": "Question",
          "name": "Is CognitiveOps the same as AIOps?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. AIOps usually means applying machine learning to operations data, such as alert correlation. CognitiveOps covers the whole delivery system, including planning, coding, security and cost, and how autonomy and accountability are shared between people and agents."
          }
        },
        {
          "@type": "Question",
          "name": "Can a team skip from Layer 1 to Layer 3?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not safely. AI amplifies the process it is given. Without pipelines, tests and written context from Layer 2, agents produce unreviewed changes faster and the failure rate rises."
          }
        },
        {
          "@type": "Question",
          "name": "How long does it take to move from Layer 2 to Layer 3?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Typically 6 to 12 months, depending on how much context is already written down and whether someone owns evaluation and guardrails for agents."
          }
        }
      ]
    }
  ]
};

const DevopsToCognitiveops: React.FC = () => {
  return (
    <SimplePage
      title="From DevOps to CognitiveOps: What Changes, Really?"
      subtitle="DevOps automated the work. CognitiveOps adds judgement to it. What actually changes for people, process and tooling as a team moves through the four layers."
      structuredData={SCHEMA}
    >
      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Automation was the easy part</h2>
          <p className="leading-relaxed">Most engineering organisations have done the hard work of DevOps. Code goes through a pipeline, infrastructure is defined in code, and releases no longer need a named person awake at midnight. That was a real achievement, and it took a decade.</p>
          <p className="leading-relaxed">But look at where the time goes now. Engineers triage more alerts than they can read. Security scans produce findings faster than anyone can fix them. Cost reports are accurate but always describe last month. Incidents are well run, yet every one still starts with a person staring at dashboards. Automation removed the repetitive work; it did not remove the judgement work. That is now the bottleneck.</p>
          <p className="leading-relaxed">CognitiveOps is the name for what comes next: adding intelligence where judgement is the constraint, and, eventually, letting AI agents act within guardrails while people set intent and own outcomes. The <Link to="/cognitiveops" className="text-primary dark:text-secondary hover:underline">CognitiveOps Model</Link> describes it in four layers. This article explains what changes at each step, and what doesn't.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">The four layers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Manual</h3>
              <p className="text-sm">Work gets done by people, by hand, and knowledge lives in their heads. Releases depend on individuals; outages are often reported by customers.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Workflow className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Automated</h3>
              <p className="text-sm">Pipelines do the repeatable work; people still make every judgement call. This is where most mature DevOps teams sit today.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <BrainCircuit className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Intelligent</h3>
              <p className="text-sm">AI drafts, triages and predicts; people approve at defined gates. Agents open pull requests, summarise incidents and propose security fixes.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Cognitive</h3>
              <p className="text-sm">Agents act within guardrails; people set intent, own outcomes and handle exceptions. Autonomy is earned task by task, backed by evidence.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">What actually changes</h2>
          <p className="leading-relaxed">The jump from Layer 2 to Layer 3 is the one most teams are attempting now, and it is different in kind from the jumps before it. Moving from Manual to Automated was about <strong>repeatability</strong>: the same steps, done the same way, every time. Moving from Automated to Intelligent is about <strong>judgement</strong>: deciding what a finding means, which alert matters, what the likely cause is, what the change should look like.</p>
          <p className="leading-relaxed">That changes three things.</p>
          <p className="leading-relaxed"><strong>The work people do.</strong> At Layer 2, engineers produce: they write the code, the change record, the incident timeline. At Layer 3, they increasingly review and decide. An agent drafts the change; a person approves it at a gate. This sounds like less work. It is different work, and reviewing well is a skill teams have to build deliberately.</p>
          <p className="leading-relaxed"><strong>The evidence you need.</strong> A pipeline either passes or fails. An agent's output is probabilistic: mostly right, sometimes confidently wrong. So Layer 3 needs things Layer 2 never did: evaluation suites that test agent output, traces of what each agent did and why, and a measure of how often output is accepted first time.</p>
          <p className="leading-relaxed"><strong>What the system knows.</strong> Automation runs on configuration. Intelligence runs on context. An agent that cannot see the architecture decisions, the incident history or the acceptance criteria will guess. Most "bad AI output" is missing context, not a weak model. Teams that move up a layer invest in shared context first, what the <Link to="/cognitiveops/agentic-devops" className="text-primary dark:text-secondary hover:underline">Agentic DevOps model</Link> calls the Project Brain.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Autonomy is graded, not switched on</h2>
          <p className="leading-relaxed">The most common mistake is to treat autonomy as a switch: either the AI is "allowed" to act, or it isn't. In practice, autonomy is set <strong>per task</strong>, not per agent, and it rises with evidence.</p>
          <p className="leading-relaxed">The Agentic DevOps model grades it from A0 to A3. At <strong>A0</strong>, the agent only suggests. At <strong>A1</strong>, it prepares the change in full and a person approves before it takes effect; this is normal at Layer 3. At <strong>A2</strong>, it acts and then reports, with a person able to reverse; this becomes normal at Layer 4 for reversible work. <strong>A3</strong>, autonomous within guardrails, is reserved for well-bounded tasks where evaluations have proved the agent reliable.</p>
          <p className="leading-relaxed">The same agent can act alone on a reversible fix and only draft anything that touches customers. What decides the level is reversibility, blast radius, the evaluation pass rate and how regulated the data is, not enthusiasm.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Signs you are ready for Layer 3</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex items-start">
              <GitMerge className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Pipelines Everywhere</h4>
                <p className="text-sm">Every service deploys through a pipeline, and nobody changes production by hand.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Search className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Too Many Findings</h4>
                <p className="text-sm">You have more alerts and scan findings than people to read them.</p>
              </div>
            </div>
            <div className="flex items-start">
              <BarChart3 className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Measured Delivery</h4>
                <p className="text-sm">You track the DORA four keys and can see where flow stalls.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Written Context</h4>
                <p className="text-sm">Architecture decisions, runbooks and acceptance criteria are written down where tools can read them.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">An Owner for Evals</h4>
                <p className="text-sm">Someone is willing to own how agent output is tested, and the guardrails around it.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Common pitfalls</h2>
          <div className="space-y-4">
            <p>These are the patterns that stall the move from automated to intelligent:</p>
            <ul className="list-disc list-inside space-y-3">
              <li><strong>Skipping Layer 2:</strong> AI amplifies whatever process exists, including a broken one. Without pipelines, agents just produce unreviewed changes faster.</li>
              <li><strong>Approval Theatre:</strong> People rubber-stamping agent output is worse than no gate. Review the plan, sample deeply, and track what reviewers catch.</li>
              <li><strong>Context Starvation:</strong> Agents without shared context guess, and teams blame the model.</li>
              <li><strong>Unmeasured Autonomy:</strong> Raising autonomy without evaluations and traces is a bet, not a decision.</li>
              <li><strong>Tool First:</strong> Buying an AI platform and then looking for a problem, instead of starting where judgement is the bottleneck.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">What does not change</h2>
          <p className="leading-relaxed">Accountability stays with people. At every layer, a named person owns the outcome of a change, even when an agent did the work. The four human-in-the-loop gates in the Agentic DevOps model (design review, merge, release and production change) exist precisely so that the decisions which matter have an owner.</p>
          <p className="leading-relaxed">The DevOps fundamentals stay, too. Small batches, fast feedback, blameless learning and measuring outcomes rather than activity matter more at Layer 3, not less, because agents generate change faster than people do. A team with weak fundamentals that adds agents gets more change and the same failure rate.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Where to start</h2>
          <p className="leading-relaxed">Find your layer first, honestly, pillar by pillar. Most organisations are not at one layer: delivery may be at Layer 2 while cloud cost is still manual. Your weakest pillar sets the pace. The <Link to="/cognitiveops/assessment" className="text-primary dark:text-secondary hover:underline">CognitiveOps Maturity Assessment</Link> takes about four minutes and gives a plan for each pillar.</p>
          <p className="leading-relaxed">Then read the guide for your current layer: <Link to="/cognitiveops/layers/automated" className="text-primary dark:text-secondary hover:underline">Layer 2</Link> if you are building the foundations, or <Link to="/cognitiveops/layers/intelligent" className="text-primary dark:text-secondary hover:underline">Layer 3</Link> if agents are already drafting work. For the full operating model, with agent roles, gates and autonomy for every SDLC phase, see <Link to="/cognitiveops/agentic-devops" className="text-primary dark:text-secondary hover:underline">Agentic DevOps</Link> and its free playbook.</p>
        </section>

        <section className="border-t border-slate-200 dark:border-slate-800 pt-8">
          <p className="italic">Automation removed the repetitive work. CognitiveOps is about the judgement work that remains, and about keeping people accountable while agents do more of it.</p>
        </section>
      </div>
    </SimplePage>
  );
};

export default DevopsToCognitiveops;
