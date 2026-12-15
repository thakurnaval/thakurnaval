
import React from 'react';
import { Link } from 'react-router-dom';
import SimplePage from '../../components/SimplePage';
import { BrainCircuit, Layers, Sparkles, Trophy, Workflow } from 'lucide-react';

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Your Layer Is Not Where You Think It Is: 5 CognitiveOps Misdiagnoses",
      "description": "Most teams place themselves a layer higher than they are, or a layer lower in the one place that matters. Five common misreadings of CognitiveOps maturity, and how to get an honest answer.",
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
      "url": "https://nthakur.com/articles/cognitiveops-layer-misdiagnoses",
      "image": "https://nthakur.com/assets/img/profile.jpg",
      "keywords": "ai ops maturity, cognitiveops maturity model, ai maturity assessment, devops ai maturity, cognitiveops layers, intelligent operations, ai readiness",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://nthakur.com/articles/cognitiveops-layer-misdiagnoses"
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
          "name": "Your Layer Is Not Where You Think It Is: 5 CognitiveOps Misdiagnoses",
          "item": "https://nthakur.com/articles/cognitiveops-layer-misdiagnoses"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How do I know which CognitiveOps layer my team is at?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Look at where judgement happens, what evidence backs AI output and whether the practice is repeatable across teams. Assess each pillar (DevOps, SecOps, FinOps and GenAI) separately, with several roles answering independently, and treat the lowest pillar as your constraint."
          }
        },
        {
          "@type": "Question",
          "name": "Does using AI tools mean we are at Layer 3?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Layer 3 means AI drafts, triages and predicts within defined gates, and you measure its output with evaluations and acceptance rates. Using AI tools without that evidence is AI usage at Layer 2."
          }
        },
        {
          "@type": "Question",
          "name": "Why assess by pillar instead of overall?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Maturity is uneven. Delivery may be at Layer 3 while cost management is manual. An overall average hides the pillar that limits everything else."
          }
        },
        {
          "@type": "Question",
          "name": "How often should we reassess?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Quarterly is enough. Layers change slowly, and a quarterly check shows whether investment is actually changing how work happens."
          }
        }
      ]
    }
  ]
};

const CognitiveopsLayerMisdiagnoses: React.FC = () => {
  return (
    <SimplePage
      title="Your Layer Is Not Where You Think It Is: 5 CognitiveOps Misdiagnoses"
      subtitle="Most teams place themselves a layer higher than they are, or a layer lower in the one place that matters. Five common misreadings of CognitiveOps maturity, and how to get an honest answer."
      structuredData={SCHEMA}
    >
      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">The self-assessment problem</h2>
          <p className="leading-relaxed">Ask an engineering leader where their organisation sits on an AI maturity model, and the answer is usually generous. The team uses AI coding assistants, there is a chatbot on the internal wiki, and someone has built an agent that writes release notes. That sounds like Layer 3.</p>
          <p className="leading-relaxed">Then look at how work actually flows. Incidents still start with a person reading dashboards. Security findings are triaged by hand in a spreadsheet. The cost report arrives a month late. Nobody measures whether the AI output is accepted or quietly rewritten. The tools are Layer 3; the operating model is Layer 2, and in places Layer 1.</p>
          <p className="leading-relaxed">The <Link to="/cognitiveops" className="text-primary dark:text-secondary hover:underline">CognitiveOps Model</Link> has four layers: <strong>Manual</strong>, <strong>Automated</strong>, <strong>Intelligent</strong> and <strong>Cognitive</strong>. A layer is not defined by which tools you own. It is defined by where judgement happens, who makes it, and what evidence backs it. By that definition, most teams misplace themselves in a few predictable ways.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Five common misdiagnoses</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Layers className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Tools Mistaken for Layers</h3>
              <p className="text-sm">Buying an AI product does not move you up a layer. If people still make every judgement call and AI output is not measured, you are at Layer 2 with better autocomplete.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <BrainCircuit className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">The Average Hides the Constraint</h3>
              <p className="text-sm">Delivery may be at Layer 3 while cost management is still manual. Your weakest pillar sets the pace, not your average.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Pilots Counted as Practice</h3>
              <p className="text-sm">One team's successful agent pilot is not the organisation's layer. A layer counts when the practice is repeatable across teams.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Workflow className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Automation Without Foundations</h3>
              <p className="text-sm">Teams claim Layer 2 because pipelines exist, but tests are thin, production is still changed by hand and nothing is in code. AI on that base amplifies the gaps.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Trophy className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Underrating the Quiet Wins</h3>
              <p className="text-sm">Some teams undersell themselves. Strong runbooks, written decisions and fast, reliable pipelines are exactly what Layer 3 needs, even if no AI is in use yet.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">What actually defines a layer</h2>
          <p className="leading-relaxed">Three questions place a team more honestly than any tool inventory.</p>
          <p className="leading-relaxed"><strong>Where does judgement happen?</strong> At Layer 1, people decide and do. At Layer 2, pipelines do the repeatable work and people still make every judgement. At Layer 3, AI drafts, triages and predicts, and people approve at defined gates. At Layer 4, agents act within guardrails and people set intent and handle exceptions.</p>
          <p className="leading-relaxed"><strong>What evidence backs it?</strong> Layer 3 is not "we use AI". It is "we know how often the AI's output is accepted first time, we have evaluations, and we have traces of what it did". Without evidence, you have AI usage, not an intelligent layer.</p>
          <p className="leading-relaxed"><strong>Is it repeatable?</strong> A layer describes how the organisation works by default, not what its best team did last quarter. If the practice depends on one enthusiast, it is a pilot.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">How to get an honest reading</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Score by Pillar</h4>
                <p className="text-sm">Assess DevOps, SecOps, FinOps and GenAI separately. A single score for the whole organisation is almost always wrong.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Ask Several Roles</h4>
                <p className="text-sm">Have a developer, an operations engineer, a security engineer and a manager answer independently. Where they disagree is where to look.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Use Evidence, Not Intent</h4>
                <p className="text-sm">Answer for what happens today, not what is planned or what the tool could do.</p>
              </div>
            </div>
            <div className="flex items-start">
              <BrainCircuit className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Name the Constraint</h4>
                <p className="text-sm">Find the lowest-scoring pillar and treat it as the priority, even if it is the least exciting.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Reassess Quarterly</h4>
                <p className="text-sm">Layers move slowly. A quarterly check shows whether investment is changing how work happens.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Common pitfalls</h2>
          <div className="space-y-4">
            <p>These patterns keep the diagnosis wrong even after an assessment:</p>
            <ul className="list-disc list-inside space-y-3">
              <li><strong>Assessing to Impress:</strong> Answering for the slide deck rather than the team. An inflated layer leads to investments the foundations cannot support.</li>
              <li><strong>Skipping Layers on Paper:</strong> Planning a Layer 4 agent programme from a Layer 1 pillar. AI amplifies whatever process exists, including a broken one.</li>
              <li><strong>Treating the Layer as a Grade:</strong> A layer is a description that helps decide what to do next, not a score to defend.</li>
              <li><strong>Ignoring Disagreement:</strong> When roles rate the same pillar differently, the gap is information. Averaging it away loses it.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Where to start</h2>
          <p className="leading-relaxed">Take the <Link to="/cognitiveops/assessment" className="text-primary dark:text-secondary hover:underline">CognitiveOps Maturity Assessment</Link> with a few people from different roles and compare answers pillar by pillar. It takes about four minutes and gives a plan for each pillar.</p>
          <p className="leading-relaxed">Then read the guide for the layer you are really at, not the one you hoped for: <Link to="/cognitiveops/layers/automated" className="text-primary dark:text-secondary hover:underline">Layer 2</Link> if the foundations need work, or <Link to="/cognitiveops/layers/intelligent" className="text-primary dark:text-secondary hover:underline">Layer 3</Link> if AI is already drafting and triaging with evidence behind it. The <Link to="/cognitiveops/playbook" className="text-primary dark:text-secondary hover:underline">CognitiveOps Playbook</Link> sets out the moves between layers. For the background, <Link to="/articles/devops-to-cognitiveops" className="text-primary dark:text-secondary hover:underline">From DevOps to CognitiveOps</Link> explains what changes at each step.</p>
        </section>

        <section className="border-t border-slate-200 dark:border-slate-800 pt-8">
          <p className="italic">Your layer is not the most advanced thing you have built. It is how your weakest pillar works on an ordinary day.</p>
        </section>
      </div>
    </SimplePage>
  );
};

export default CognitiveopsLayerMisdiagnoses;
