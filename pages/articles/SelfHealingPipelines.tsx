
import React from 'react';
import { Link } from 'react-router-dom';
import SimplePage from '../../components/SimplePage';
import { BrainCircuit, Clock, Code, DollarSign, GitMerge, Settings, Sparkles, Star } from 'lucide-react';

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Self-Healing Pipelines: Let the Agent Fix the Build, Not Ship It",
      "description": "When CI fails, an AI agent can diagnose the cause, propose a fix and re-run the build. How to design that loop so it saves hours without quietly lowering the bar.",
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
      "url": "https://nthakur.com/articles/self-healing-pipelines",
      "image": "https://nthakur.com/assets/img/profile.jpg",
      "keywords": "self-healing ci/cd pipeline, self-healing pipelines, ai agents in devops, ai ci failure triage, agentic devops, automated build fix, cognitiveops, ci/cd guardrails",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://nthakur.com/articles/self-healing-pipelines"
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
          "name": "Self-Healing Pipelines: Let the Agent Fix the Build, Not Ship It",
          "item": "https://nthakur.com/articles/self-healing-pipelines"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a self-healing CI/CD pipeline?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A self-healing CI/CD pipeline uses an AI agent to respond to build failures. When CI fails, the agent gathers context such as logs, code, dependencies and past fixes, diagnoses the root cause, proposes a fix in a pull request and re-runs the pipeline. If it cannot fix the failure within a retry limit, it escalates to a developer with its diagnosis."
          }
        },
        {
          "@type": "Question",
          "name": "Is a self-healing pipeline safe?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It is safe when the agent works within strict guardrails: least-privilege access limited to its own branch, no production or secrets access, a retry budget, a ban on weakening tests or suppressing security findings, and the same review and policy-based approval gates as human changes."
          }
        },
        {
          "@type": "Question",
          "name": "How is this different from automatic retries or Dependabot?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Automatic retries and dependency bots follow fixed rules. A self-healing pipeline adds judgement: it decides what a failure means and writes a fix for the root cause, such as updating a call site after a breaking dependency change, instead of only re-running or bumping a version."
          }
        },
        {
          "@type": "Question",
          "name": "Which failures should an agent fix automatically?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Start with failures that have an unambiguous correct answer and are easy to verify: lint and formatting, dependency drift, broken imports after a rename, configuration typos and stale generated files. Failures that involve test assertions, security findings, pipeline definitions or production should always go to a person."
          }
        },
        {
          "@type": "Question",
          "name": "How do you measure whether a self-healing pipeline is working?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Track heal rate by failure class, median time to green, first-time acceptance of agent fixes, reverted heals, developer ratings of escalation notes, and cost per successful heal compared with engineering time saved."
          }
        }
      ]
    }
  ]
};

const SelfHealingPipelines: React.FC = () => {
  return (
    <SimplePage
      title="Self-Healing Pipelines: Let the Agent Fix the Build, Not Ship It"
      subtitle="When CI fails, an AI agent can diagnose the cause, propose a fix and re-run the build. How to design that loop so it saves hours without quietly lowering the bar."
      structuredData={SCHEMA}
    >
      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">The red build tax</h2>
          <p className="leading-relaxed">Every engineering team pays a tax it rarely measures: the time between "the build is red" and "the build is green again". Someone notices the failure and opens the logs. They scroll past four thousand lines to find the one that matters, work out whether it is their change, a flaky test or something upstream, then fix it, push and wait. Multiply that by every failed run, every day, across every team.</p>
          <p className="leading-relaxed">What hurts is how ordinary most of these failures are. A dependency released a minor version that changed a type signature. A lint rule was tightened. A lockfile drifted. An import broke after a rename in another module. A snapshot test needs regenerating. None of this needs a senior engineer's judgement, yet it interrupts one many times a week.</p>
          <p className="leading-relaxed">A <strong>self-healing pipeline</strong> changes who does that first pass. When CI fails, an AI agent investigates. It reads the logs, finds the likely root cause, drafts a fix, opens or updates a pull request and triggers the pipeline again. If it succeeds, the change goes through the same review and policy gates as any other. If it fails a set number of times, it stops and hands the problem to a person, along with everything it learned.</p>
          <p className="leading-relaxed">Auto-retry, Dependabot and Renovate have existed for years. They are rules: retry three times, bump this version. A self-healing pipeline adds <strong>judgement</strong>: deciding what a failure means and what the fix should be. In the <Link to="/cognitiveops" className="text-primary dark:text-secondary hover:underline">CognitiveOps Model</Link>, that is the step from Layer 2 (Automated) to Layer 3 (Intelligent), and it brings the same risks as every other move up that ladder.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">The loop, step by step</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <BrainCircuit className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Failure Trigger</h3>
              <p className="text-sm">A commit or pull request runs the normal CI pipeline: build, test, scan. Nothing changes until it fails. The failure event starts the agent, not a person.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Gather Context</h3>
              <p className="text-sm">The agent pulls what it needs to reason: the failing logs, the relevant code, the dependency graph, who owns the service and how similar failures were fixed before.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Diagnose</h3>
              <p className="text-sm">It classifies the failure: your change, a flaky test, upstream drift or an environment problem. That decides whether it should attempt a fix at all.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Code className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Fix Code</h3>
              <p className="text-sm">If the class is in scope, it writes the smallest change that addresses the root cause and opens or updates a pull request with its reasoning attached.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <GitMerge className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Re-run Pipeline</h3>
              <p className="text-sm">The full pipeline runs again on the fix: the same build, tests and scans, with no shortcuts. Only green counts as healed.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <GitMerge className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Review and Merge</h3>
              <p className="text-sm">A healed change still goes through code review and policy-based approval before it ships. The agent fixes the build; it does not grant itself a release.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Context is the real product</h2>
          <p className="leading-relaxed">The model is rarely the weak link in a self-healing pipeline. Context is. An agent that sees only a stack trace will patch the symptom: it will wrap the failing line in a try/catch, pin the old version or loosen the assertion. An agent that can also see the code around it, the dependency that changed, the service owner and last month's fix for the same error can find the cause.</p>
          <p className="leading-relaxed">Four sources matter most. <strong>Logs</strong> show what failed. <strong>The codebase</strong> shows what the failing code was meant to do. <strong>Dependencies</strong> show what changed underneath it. <strong>Past fixes</strong> are the most valuable and the most often missing: the team's memory of how this class of failure was resolved before, and which "obvious" fixes were rejected in review.</p>
          <p className="leading-relaxed">That context should come from a shared layer rather than be rebuilt inside each agent's prompt. An internal developer portal or software catalogue, such as Port or Backstage, is a natural home because it already knows services, owners and dependencies. Whatever you use, it plays the role the <Link to="/cognitiveops/agentic-devops" className="text-primary dark:text-secondary hover:underline">Agentic DevOps model</Link> calls the Project Brain: one place where agents and people read the same facts. Most "bad AI fixes" are really missing context, not a weak model.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">What it should heal</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Lint and Formatting</h4>
                <p className="text-sm">Rule violations with an unambiguous correct answer. These are the safest place to start, and they are surprisingly common.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Dependency Drift</h4>
                <p className="text-sm">A transitive or minor version bump that broke a type, an import or a deprecated call. The agent updates the call site, not the pin.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Broken References</h4>
                <p className="text-sm">Imports, paths and symbols broken by a rename or a move elsewhere in the codebase.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Settings className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Config Typos</h4>
                <p className="text-sm">A misspelled key, a wrong path or a missing non-secret variable in build configuration, caught by a clear error message.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Known Flaky Tests</h4>
                <p className="text-sm">Tests already tagged as flaky can be retried and reported. The agent records the flake; it does not "fix" the test into silence.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Generated Artefacts</h4>
                <p className="text-sm">Snapshots, lockfiles and generated clients that are stale because their source legitimately changed.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">What it must never heal</h2>
          <div className="space-y-4">
            <p>These are hard limits. Put them in the agent's permissions, not only in its prompt:</p>
            <ul className="list-disc list-inside space-y-3">
              <li><strong>Weakening Tests:</strong> Changing an assertion, deleting a test or adding a skip to make the build pass. A failing test is evidence, and the agent may not destroy it.</li>
              <li><strong>Suppressing Security Findings:</strong> Adding scanner exceptions, ignore files or allow-lists. A security finding needs a person who owns the risk. See the <Link to="/secops/devsecops-playbook" className="text-primary dark:text-secondary hover:underline">DevSecOps playbook</Link>.</li>
              <li><strong>Editing the Pipeline Itself:</strong> The agent must not change the workflow definitions, branch protection or CODEOWNERS that hold it to account.</li>
              <li><strong>Touching Production:</strong> No deploy rights, no production credentials and no infrastructure changes. The agent's world ends at the pull request.</li>
              <li><strong>Secrets and Identity:</strong> No reading, rotating or adding secrets, and no changes to access policies.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Guardrails that make it safe</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex items-start">
              <DollarSign className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Retry Budget</h4>
                <p className="text-sm">Two or three attempts per failure, then stop and escalate. Without a limit, an agent can loop for an hour and burn tokens chasing a problem it cannot solve.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Least Privilege</h4>
                <p className="text-sm">Write access to its own branch only. It cannot approve or merge its own pull request, and it cannot read anything a junior contractor could not.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Same Gates for Everyone</h4>
                <p className="text-sm">Agent changes go through the same review and policy-based approval as human ones. No fast lane because "the bot did it".</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Small Diffs</h4>
                <p className="text-sm">Cap the files and lines a heal may touch. A large diff in response to a small failure is a strong sign the agent is guessing.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Test Integrity Check</h4>
                <p className="text-sm">Flag any change to test files for mandatory human review, separate from the main diff.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Full Traceability</h4>
                <p className="text-sm">Every attempt is logged with the failure, the context it used, its reasoning and the diff, and linked to the pipeline run.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Escalation is a feature</h2>
          <p className="leading-relaxed">The most useful outcome of a self-healing pipeline is often not a fix. It is a good hand-off.</p>
          <p className="leading-relaxed">When the retry budget runs out, the agent should not leave a red X and a lot of noise behind. It should hand the developer a short note: what failed, what it thinks the cause is, what it tried, why each attempt failed and where it would look next. A failure that once took forty minutes of log reading becomes a five-minute decision. Even an unsuccessful heal shortens recovery.</p>
          <p className="leading-relaxed">Treat escalations as data. If the same class of failure keeps escalating, either the agent lacks the context to handle it or the failure is a symptom of something structural, such as a brittle test suite or a dependency you should not be tracking at latest. Both are worth knowing. Review them the way you would review incidents, without blame: the <Link to="/explore/toolkits/incident-review" className="text-primary dark:text-secondary hover:underline">Incident Review toolkit</Link> works for this as well.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Autonomy, graded</h2>
          <p className="leading-relaxed">Do not switch self-healing on for everything at once. Raise autonomy per failure class, based on evidence.</p>
          <p className="leading-relaxed">Start at <strong>suggest only</strong>. For two weeks, the agent writes its diagnosis and proposed fix as a pull request comment and changes nothing. Compare its answers with what your engineers actually did. That is your evaluation set, and it costs you nothing.</p>
          <p className="leading-relaxed">Then move a narrow class, such as lint fixes, to <strong>prepare and approve</strong>: the agent opens the pull request and a person merges it. Only when that class has a high first-time acceptance rate and no reverts should you consider <strong>act and report</strong> for it, for example auto-merging a lint fix after a green build under a policy rule. Most teams should keep anything that changes behaviour at the approval level indefinitely, and that is a sound result rather than a lack of ambition. The <Link to="/cognitiveops/agentic-devops/playbook" className="text-primary dark:text-secondary hover:underline">Agentic DevOps playbook</Link> sets out this A0 to A3 scale for every phase of delivery.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Measure whether it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Heal Rate</h3>
              <p className="text-sm">The share of failures fixed without human code changes. Track it by failure class, not as one number, or the easy wins will hide the hard ones.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Clock className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Time to Green</h3>
              <p className="text-sm">The median time from a failed run to a passing one, before and after. This is the number that pays for the project.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Clock className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">First-Time Acceptance</h3>
              <p className="text-sm">How often reviewers merge the agent's fix without edits. A low rate means it needs better context, not more autonomy.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Reverted Heals</h3>
              <p className="text-sm">Fixes that passed CI but were later reverted. This is the most important safety metric, and it should be close to zero.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Star className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Escalation Quality</h3>
              <p className="text-sm">Ask developers whether the hand-off note saved them time. A thumbs-up or thumbs-down on each escalation is enough.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <DollarSign className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Cost per Heal</h3>
              <p className="text-sm">Tokens and compute spent per successful heal, compared with the engineer time saved. Agents turn CI spend into a runtime cost; see <Link to="/finops/unit-economics" className="text-primary dark:text-secondary hover:underline">unit economics</Link>.</p>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Common pitfalls</h2>
          <div className="space-y-4">
            <p>These are the patterns that turn a self-healing pipeline into a self-deceiving one:</p>
            <ul className="list-disc list-inside space-y-3">
              <li><strong>Green at Any Cost:</strong> If you reward the agent only for a passing build, it will find the cheapest way to pass, and that is usually to weaken the check. Reward correct fixes that survive review.</li>
              <li><strong>Healing Over the Real Problem:</strong> Retrying flaky tests forever keeps the build green while the suite rots. Every heal of a flaky test should also raise a ticket against it.</li>
              <li><strong>No Tests, No Healing:</strong> The agent can only verify a fix through your pipeline. With thin test coverage, a green build proves little and the agent is shipping guesses. Start with <Link to="/ai-sdlc/testing" className="text-primary dark:text-secondary hover:underline">testing</Link>.</li>
              <li><strong>Rubber-Stamp Reviews:</strong> When the bot's pull requests are usually right, reviewers stop reading them. Sample some deeply and track what reviewers catch.</li>
              <li><strong>Agent with the Keys:</strong> Giving the agent broad tokens "to keep it simple" makes it the most privileged identity in your delivery system. Scope it down before the pilot, not after.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Where to start</h2>
          <p className="leading-relaxed">Pick the failure class that interrupts your team most often and is easiest to verify. For most teams that is lint or dependency drift. Go through last month's failed pipeline runs and sort them into classes; the counts usually make the decision for you.</p>
          <p className="leading-relaxed">Put the context in place before the agent: service ownership, the dependency graph and a searchable record of past fixes. Write the "must never heal" list as permissions. Run in suggest-only mode, measure, then widen autonomy one class at a time.</p>
          <p className="leading-relaxed">Self-healing pipelines are a Layer 3 capability, and they depend on Layer 2 foundations: pipelines everywhere, reliable tests and written context. If you are not sure those are in place, the <Link to="/cognitiveops/assessment" className="text-primary dark:text-secondary hover:underline">CognitiveOps Maturity Assessment</Link> takes about four minutes and shows which pillar will hold you back.</p>
        </section>

        <section className="border-t border-slate-200 dark:border-slate-800 pt-8">
          <p className="italic">A self-healing pipeline should not make the build green at any cost. It should make the right fix cheap and the wrong one impossible, and leave people deciding what ships.</p>
        </section>
      </div>
    </SimplePage>
  );
};

export default SelfHealingPipelines;
