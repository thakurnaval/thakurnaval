
import React from 'react';
import { Link } from 'react-router-dom';
import SimplePage from '../../components/SimplePage';
import { Shield, Sparkles, Star, Workflow } from 'lucide-react';

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "What Enterprise Teams Get Wrong About GenAI in Operations",
      "description": "Most GenAI pilots in operations work in the demo and stall before production. The reasons are rarely the model. Five mistakes, and what the teams that get through do differently.",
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
      "url": "https://nthakur.com/articles/genai-in-operations-mistakes",
      "image": "https://nthakur.com/assets/img/profile.jpg",
      "keywords": "genai enterprise operations, genai pilot to production, generative ai it operations, ai in operations, genai adoption, enterprise ai mistakes, llm in production",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://nthakur.com/articles/genai-in-operations-mistakes"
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
          "name": "What Enterprise Teams Get Wrong About GenAI in Operations",
          "item": "https://nthakur.com/articles/genai-in-operations-mistakes"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why do GenAI pilots fail to reach production?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually not because of the model. Pilots stall because they lack a business owner, a baseline to prove value, an evaluation set to measure quality, production-grade data and a redesigned workflow around the AI."
          }
        },
        {
          "@type": "Question",
          "name": "How do you move a GenAI pilot into production?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Agree success criteria and a baseline before building, assign a risk tier, build an evaluation set, run on real data, redesign the workflow around the AI, and end the pilot with a measured go/no-go decision. A shared platform for retrieval, evaluation, logging and cost tracking makes each later use case faster."
          }
        },
        {
          "@type": "Question",
          "name": "What are good first GenAI use cases in IT operations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Incident summaries, alert triage, runbook drafting, change-risk notes and knowledge search over internal documentation. They are judgement-heavy, internal, easy to evaluate and low risk if a person reviews the output."
          }
        },
        {
          "@type": "Question",
          "name": "How do you measure GenAI value in operations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Compare against a baseline: time per task, quality of the outcome, and cost per task including tokens. Report value, cost and quality per use case, like any other investment."
          }
        }
      ]
    }
  ]
};

const GenaiInOperationsMistakes: React.FC = () => {
  return (
    <SimplePage
      title="What Enterprise Teams Get Wrong About GenAI in Operations"
      subtitle="Most GenAI pilots in operations work in the demo and stall before production. The reasons are rarely the model. Five mistakes, and what the teams that get through do differently."
      structuredData={SCHEMA}
    >
      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">The demo always works</h2>
          <p className="leading-relaxed">GenAI pilots in operations follow a familiar arc. Someone builds an assistant that summarises incidents, drafts runbook steps or answers questions about the platform. The demo is impressive. Leaders are excited, and a production date is pencilled in.</p>
          <p className="leading-relaxed">Then progress slows. Answers that were right in the demo are wrong on real data. The security review raises questions nobody planned for. The team that built it moves on, and nobody owns it. Six months later the pilot is still a pilot, or it has been quietly switched off.</p>
          <p className="leading-relaxed">Take a typical example: an assistant that answers engineers' questions about internal platforms, built on the team wiki. In the demo it is excellent, because the demo questions happened to be about pages that were current. In real use, much of the wiki is out of date, the answers about retired services are confident and wrong, and engineers stop trusting it within a fortnight.</p>
          <p className="leading-relaxed">Look at what was missing. Nobody owned the content it drew on. Nobody had measured how long engineers spent finding answers before, so there was no way to show value. There was no evaluation set to show whether a prompt change helped or hurt. The model was fine. The pilot had nothing to stand on.</p>
          <p className="leading-relaxed">In most stalled pilots, the model was not the problem. What surrounds the model was: the data, the evaluation, the workflow and the ownership. Production reliability comes from everything around the LLM call.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Five common mistakes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Star className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Starting With the Tool</h3>
              <p className="text-sm">Choosing a model or platform and then looking for a problem. Pilots chosen this way solve something nobody was waiting for.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">No Baseline</h3>
              <p className="text-sm">Nobody measured how long the task took, or how good the result was, before AI. Without a baseline, the pilot cannot prove value and cannot win funding.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Demo-Grade Data</h3>
              <p className="text-sm">The pilot ran on clean, hand-picked examples. Production data is messy, incomplete, out of date and spread across systems the pilot never touched.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">No Evaluation</h3>
              <p className="text-sm">Quality was judged by looking at a few answers. Without an evaluation set, every change to the prompt or model is a guess, and regressions go unnoticed.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Workflow className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Automating the Task, Not the Workflow</h3>
              <p className="text-sm">AI sped up one step, but the people around it worked as before, so the end-to-end time barely moved.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">What the teams that get through do differently</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Business Owner First</h4>
                <p className="text-sm">Every use case has a business owner who wants the outcome and agreed success criteria before work started.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Baseline Before Build</h4>
                <p className="text-sm">They measured the current time, cost and quality, so the go/no-go decision is about evidence, not enthusiasm.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Evaluation Sets</h4>
                <p className="text-sm">A set of real examples with known good answers runs on every change. Quality is a number, not an impression.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Shield className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Risk Tier per Use Case</h4>
                <p className="text-sm">Low-risk internal uses move fast; anything customer-facing or regulated gets proportionate review. Not every use case needs the same process.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Shared Platform</h4>
                <p className="text-sm">Retrieval, evaluation, logging and cost tracking are built once and reused, so the second use case takes weeks, not months.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Workflow className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Workflow Redesign</h4>
                <p className="text-sm">They changed how people work around the AI, including who reviews what and when, instead of bolting AI onto the old process.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">The operational parts nobody demos</h2>
          <p className="leading-relaxed">Running GenAI in operations is operations. The model needs monitoring for quality drift, not just uptime. Prompts and retrieval sources need versioning and rollback, like any other release. Token cost needs tracking per use case, because it grows with usage in a way a software licence does not. Someone needs to be on call when the assistant gives a confidently wrong answer during an incident.</p>
          <p className="leading-relaxed">None of this is glamorous, and none of it shows up in a demo. It is also exactly what decides whether a pilot survives contact with production. The <Link to="/genai/llmops" className="text-primary dark:text-secondary hover:underline">LLMOps guide</Link> covers the practices, and the <Link to="/talks/genai-enterprise-operations-patterns" className="text-primary dark:text-secondary hover:underline">GenAI operations patterns talk</Link> walks through five patterns that have held up in production, with their failure modes.</p>
        </section>

        <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Common pitfalls</h2>
          <div className="space-y-4">
            <p>A few more traps that catch experienced teams:</p>
            <ul className="list-disc list-inside space-y-3">
              <li><strong>Pilot Purgatory:</strong> Running pilots indefinitely with no go/no-go date. Every pilot should end with a measured decision.</li>
              <li><strong>Shadow AI:</strong> Blocking approved tools so tightly that people use unapproved ones with real data. A sanctioned tool with clear policy is safer than a ban.</li>
              <li><strong>Agents Too Early:</strong> Jumping to autonomous agents before a simple assistant has proved reliable. Autonomy should be earned with evidence.</li>
              <li><strong>Ignoring Cost Until the Bill:</strong> Token spend was trivial in the pilot and is not at scale. Track cost per task from day one.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Where to start</h2>
          <p className="leading-relaxed">Pick three to five use cases where judgement work is the bottleneck: incident summaries, alert triage, change-risk notes, runbook drafting. Give each a business owner, a baseline and a risk tier. Build an evaluation set before you build the assistant.</p>
          <p className="leading-relaxed">The <Link to="/genai/adoption-framework" className="text-primary dark:text-secondary hover:underline">GenAI Adoption Framework</Link> sets out the stages from first experiments to AI as a repeatable capability, with what good looks like at each. The <Link to="/genai/assessment" className="text-primary dark:text-secondary hover:underline">GenAI Maturity Assessment</Link> shows which of strategy, data, skills, governance, operating model and measurement will hold you back.</p>
        </section>

        <section className="border-t border-slate-200 dark:border-slate-800 pt-8">
          <p className="italic">GenAI in operations rarely fails at the model. It fails at the data, the evaluation, the workflow and the owner, which is good news, because those are all things you control.</p>
        </section>
      </div>
    </SimplePage>
  );
};

export default GenaiInOperationsMistakes;
