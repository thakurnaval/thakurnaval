
import React from 'react';
import { Link } from 'react-router-dom';
import SimplePage from '../../components/SimplePage';
import { BrainCircuit, DollarSign, GitBranch, Sparkles, Star } from 'lucide-react';

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "LLMOps in Practice: Versioning, Evaluating and Rolling Back Models",
      "description": "An LLM feature can get worse without a single line of your code changing. How to version, evaluate and roll back the parts of an AI system that traditional release practice does not cover.",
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
      "url": "https://nthakur.com/articles/llmops-in-practice",
      "image": "https://nthakur.com/assets/img/profile.jpg",
      "keywords": "llmops framework, llmops, llm evaluation, prompt versioning, llm rollback, llm in production, genai operations, model release management",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://nthakur.com/articles/llmops-in-practice"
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
          "name": "LLMOps in Practice: Versioning, Evaluating and Rolling Back Models",
          "item": "https://nthakur.com/articles/llmops-in-practice"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is LLMOps?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LLMOps is the set of practices for running large language model features in production: versioning models, prompts, retrieval sources and parameters; evaluating every change against a test set; releasing with shadow and staged rollouts; monitoring quality and cost; and rolling back quickly."
          }
        },
        {
          "@type": "Question",
          "name": "How do you version an LLM application?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pin an exact model version, keep prompts, parameters, tool definitions and guardrails in version control, and treat retrieval indexes as versioned artefacts. Release them together so the whole configuration can be rolled back in one step."
          }
        },
        {
          "@type": "Question",
          "name": "How do you evaluate LLM output?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Build an evaluation set of real inputs with known good answers or clear criteria. Score them with exact checks where possible, a model-based judge for quality and human review of a sample, and run it on every change."
          }
        },
        {
          "@type": "Question",
          "name": "How do you roll back a bad model release?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If the model version, prompts and parameters are versioned together, rollback is a configuration change back to the previous version. Staged rollouts and quality monitoring make it possible to spot a regression and roll back before most users see it."
          }
        }
      ]
    }
  ]
};

const LlmopsInPractice: React.FC = () => {
  return (
    <SimplePage
      title="LLMOps in Practice: Versioning, Evaluating and Rolling Back Models"
      subtitle="An LLM feature can get worse without a single line of your code changing. How to version, evaluate and roll back the parts of an AI system that traditional release practice does not cover."
      structuredData={SCHEMA}
    >
      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">The release you did not ship</h2>
          <p className="leading-relaxed">Traditional software changes when you deploy it. An LLM feature can change when you do nothing at all. The provider updates the model behind an alias. Someone edits a prompt in a configuration screen. The documents your retrieval system draws on are updated, or go stale. Any of these can change what users see, and none of them goes through your release pipeline.</p>
          <p className="leading-relaxed">A typical case: a support assistant has worked well for months. A model version update lands behind the same model name. Answers become longer and more hedged, and the assistant starts declining questions it used to answer. Nothing in the code changed, so no test failed and no alert fired. The team finds out from customer complaints a week later, and then cannot easily say which change caused it or how to go back.</p>
          <p className="leading-relaxed"><strong>LLMOps</strong> is the practice of treating every part of an AI feature that can change its behaviour as a release, with the same discipline you apply to code: versioning, testing, staged rollout and a quick way back.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">What has to be versioned</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <GitBranch className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Model Version</h3>
              <p className="text-sm">Pin an exact model version, not a floating alias. Upgrade deliberately, as a release, after evaluation.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Prompts</h3>
              <p className="text-sm">System prompts and templates live in version control, reviewed like code, not edited in a console.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Retrieval Sources</h3>
              <p className="text-sm">The documents, index and chunking settings behind retrieval. A re-index is a release.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Parameters</h3>
              <p className="text-sm">Temperature, token limits, tool definitions and routing rules all change behaviour and belong with the release.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <BrainCircuit className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Guardrails</h3>
              <p className="text-sm">Input and output filters, safety policies and blocked topics, versioned with the rest.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Evaluation Sets</h3>
              <p className="text-sm">The tests themselves. When you change what "good" means, record it.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Evaluation is the test suite</h2>
          <p className="leading-relaxed">You cannot unit-test an LLM's answer for an exact string, but you can test whether it is good enough. An evaluation set is a collection of real inputs with known good answers, or clear criteria for a good answer, that runs on every change.</p>
          <p className="leading-relaxed">Start with fifty to a hundred real examples, drawn from production where you can, including the awkward ones that went wrong before. Score them with a mix of methods: exact checks where possible (did it cite a source, did it refuse what it should refuse, is the format valid), a model-based judge for quality, and human review of a sample. Track the score over time, by version.</p>
          <p className="leading-relaxed">The rule that makes this work is simple: <strong>no change ships without an evaluation run</strong>, whether it is a prompt edit, a model upgrade or a re-index. If the score drops, the change does not go out.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Releasing and rolling back</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Shadow First</h4>
                <p className="text-sm">Run a new model or prompt alongside the current one on real traffic, compare outputs, and only then switch users over.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Staged Rollout</h4>
                <p className="text-sm">Send a small share of traffic to the new version, watch quality and cost, then widen.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">One-Step Rollback</h4>
                <p className="text-sm">Because everything is versioned together, going back is a configuration change, not an investigation.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Star className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Quality Monitoring</h4>
                <p className="text-sm">Track signals in production: user feedback, refusal rate, answer length, escalations to people and evaluation scores on sampled traffic.</p>
              </div>
            </div>
            <div className="flex items-start">
              <DollarSign className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Cost per Request</h4>
                <p className="text-sm">Monitor tokens and cost per request by version. A "better" model that doubles cost is a business decision.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Traces</h4>
                <p className="text-sm">Log inputs, retrieved context, outputs and versions for each request, within your data policies, so any bad answer can be explained.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Common pitfalls</h2>
          <div className="space-y-4">
            <p>These are the patterns that make LLM features fragile in production:</p>
            <ul className="list-disc list-inside space-y-3">
              <li><strong>Floating Model Aliases:</strong> Using "latest" means someone else decides when your feature changes.</li>
              <li><strong>Console Prompt Edits:</strong> Prompts edited live in a vendor console have no review, no history and no rollback.</li>
              <li><strong>Evaluating by Eye:</strong> Looking at five answers after a change is not evaluation. Regressions hide in the cases you did not check.</li>
              <li><strong>Ignoring Retrieval:</strong> Most answer-quality problems in retrieval-based systems are retrieval problems. Version and evaluate the index, not just the model.</li>
              <li><strong>No Owner:</strong> If nobody owns the evaluation set, it goes stale and stops catching regressions.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Where to start</h2>
          <p className="leading-relaxed">Put prompts and parameters in version control and pin your model version this week. Build a first evaluation set of fifty real examples. Then make an evaluation run part of every change, and add staged rollout for model upgrades.</p>
          <p className="leading-relaxed">The <Link to="/genai/llmops" className="text-primary dark:text-secondary hover:underline">LLMOps guide</Link> covers the practices in more depth, and <Link to="/ai-sdlc/deployment" className="text-primary dark:text-secondary hover:underline">AI in the SDLC: deployment</Link> shows how releasing AI features fits into delivery. To see where your GenAI practice stands, take the <Link to="/genai/assessment" className="text-primary dark:text-secondary hover:underline">GenAI Maturity Assessment</Link>.</p>
        </section>

        <section className="border-t border-slate-200 dark:border-slate-800 pt-8">
          <p className="italic">An LLM feature can change without a deploy. LLMOps makes every change a release: versioned, evaluated, rolled out in stages and easy to undo.</p>
        </section>
      </div>
    </SimplePage>
  );
};

export default LlmopsInPractice;
