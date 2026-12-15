
import React from 'react';
import { Link } from 'react-router-dom';
import SimplePage from '../../components/SimplePage';
import { Shield, Sparkles, Wrench } from 'lucide-react';

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Threat Modelling in a Sprint: STRIDE Without the Ceremony",
      "description": "Threat modelling does not need a workshop, a specialist or a week. A one-hour version that fits inside a normal sprint, and still finds the flaws that matter.",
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
      "url": "https://nthakur.com/articles/threat-modelling-in-a-sprint",
      "image": "https://nthakur.com/assets/img/profile.jpg",
      "keywords": "shift left security framework, threat modeling, stride threat model, lightweight threat modelling, secure design, devsecops threat modeling, agile threat modeling",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://nthakur.com/articles/threat-modelling-in-a-sprint"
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
          "name": "Threat Modelling in a Sprint: STRIDE Without the Ceremony",
          "item": "https://nthakur.com/articles/threat-modelling-in-a-sprint"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is lightweight threat modelling?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Threat modelling done in small, frequent sessions by the team building the system, usually during backlog refinement. It uses the four questions (what are we working on, what can go wrong, what will we do about it, did we do a good job) and a checklist such as STRIDE, without formal workshops or heavy tooling."
          }
        },
        {
          "@type": "Question",
          "name": "What does STRIDE stand for?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Spoofing, Tampering, Repudiation, Information disclosure, Denial of service and Elevation of privilege. It is a checklist of threat types to walk each data flow and trust boundary through."
          }
        },
        {
          "@type": "Question",
          "name": "How long should a threat model take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Around fifteen minutes for a small story that adds an endpoint or data flow, and about an hour for a new feature or service. The key is doing it every time the design changes, not making each session longer."
          }
        },
        {
          "@type": "Question",
          "name": "Who should run threat modelling?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The team building the system. Security specialists are most useful as coaches who join occasionally and help the team improve, rather than as gatekeepers for every session."
          }
        }
      ]
    }
  ]
};

const ThreatModellingInASprint: React.FC = () => {
  return (
    <SimplePage
      title="Threat Modelling in a Sprint: STRIDE Without the Ceremony"
      subtitle="Threat modelling does not need a workshop, a specialist or a week. A one-hour version that fits inside a normal sprint, and still finds the flaws that matter."
      structuredData={SCHEMA}
    >
      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Why teams skip it</h2>
          <p className="leading-relaxed">Most engineering teams agree that threat modelling is worth doing. Very few do it regularly. The reason is usually the ceremony: a formal workshop, a specialist who is booked weeks ahead, a long template, a diagram tool nobody knows, and a report that is out of date by the next sprint.</p>
          <p className="leading-relaxed">So it happens once, for a big launch, and then never again. Meanwhile the design changes every sprint, and the flaws that cost the most, such as broken authorisation, trusted inputs that should not be trusted and data flowing where it should not, are design flaws, not coding mistakes. Scanners will not find them later.</p>
          <p className="leading-relaxed">A typical case: a team adds a webhook so a partner can notify them when an order ships. It is a small story, two days of work. Nobody asks who else could call that endpoint, so it accepts any request that looks right. A week after release, someone discovers they can mark any order as shipped. Five minutes of "who could pretend to be the partner?" during refinement would have caught it.</p>
          <p className="leading-relaxed">The fix is not to make threat modelling more rigorous. It is to make it small enough to do every time the design changes.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">The four questions</h2>
          <p className="leading-relaxed">Almost every threat modelling method comes down to four questions, popularised by Adam Shostack. <strong>What are we working on?</strong> Sketch the change: components, data flows and trust boundaries. <strong>What can go wrong?</strong> Walk the sketch through a checklist such as STRIDE. <strong>What are we going to do about it?</strong> Mitigate, accept, transfer or avoid each threat. <strong>Did we do a good enough job?</strong> Check the result, and revisit it when the design changes.</p>
          <p className="leading-relaxed">Answered in an hour, for one story or feature, those questions find most of what a week-long workshop would.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">STRIDE in one pass</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Spoofing</h3>
              <p className="text-sm">Can someone pretend to be another user or service? Check how each caller is authenticated, especially machine-to-machine calls.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Tampering</h3>
              <p className="text-sm">Can data or code be changed in transit or at rest? Check integrity on inputs, messages and anything you deploy.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Repudiation</h3>
              <p className="text-sm">Could someone deny an action they took? Check that important actions are logged with who, what and when.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Information Disclosure</h3>
              <p className="text-sm">Can someone see data they should not? Check authorisation on every object, error messages and logs.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Denial of Service</h3>
              <p className="text-sm">Can someone exhaust a resource? Check rate limits, timeouts and expensive operations reachable by anyone.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Elevation of Privilege</h3>
              <p className="text-sm">Can someone gain rights they should not have? Check role checks, admin paths and anything that runs with broad permissions.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Fitting it into a sprint</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Trigger on Change</h4>
                <p className="text-sm">Model when a story adds a new endpoint, data flow, integration, or a change to who can do what. Skip it for changes that do none of these.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Do It in Refinement</h4>
                <p className="text-sm">Fifteen minutes during backlog refinement for small stories; an hour for a new feature or service.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Wrench className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Whiteboard, Not Tooling</h4>
                <p className="text-sm">A photo of a whiteboard sketch is enough. Draw the boxes, the arrows and the trust boundaries.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Threats Become Stories</h4>
                <p className="text-sm">Each threat you decide to mitigate becomes acceptance criteria or a story in the backlog, so it is tracked like any other work.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Shield className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Security as Coach</h4>
                <p className="text-sm">A security engineer joins occasionally to coach, not to approve every model. The team owns its own threat model.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Revisit After Incidents</h4>
                <p className="text-sm">When something goes wrong, check whether the model missed it, and update the checklist you use.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Common pitfalls</h2>
          <div className="space-y-4">
            <p>These are the ways lightweight threat modelling goes wrong:</p>
            <ul className="list-disc list-inside space-y-3">
              <li><strong>Boiling the Ocean:</strong> Trying to model the whole system at once. Model the change in front of you; the full picture builds up over time.</li>
              <li><strong>Threats Without Owners:</strong> A list of threats that never becomes backlog items changes nothing.</li>
              <li><strong>Only the Happy Path:</strong> Modelling how the feature should be used, not how it could be abused. Ask what an attacker, a careless user and a broken dependency would do.</li>
              <li><strong>Specialist Dependency:</strong> If only the security team can run a session, it will not happen often enough. Teach the team to run it.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Where to start</h2>
          <p className="leading-relaxed">Pick the next story in your backlog that adds an endpoint or a new data flow. In refinement, sketch it, walk it through STRIDE and turn anything worrying into acceptance criteria. That is a threat model.</p>
          <p className="leading-relaxed">The <Link to="/secops/threat-modeling" className="text-primary dark:text-secondary hover:underline">Threat Modelling guide</Link> explains the four questions, STRIDE and data-flow diagrams in more depth. The <Link to="/secops/devsecops-playbook" className="text-primary dark:text-secondary hover:underline">DevSecOps Playbook</Link> shows where threat modelling fits alongside scanning and testing, and the <Link to="/secops/assessment" className="text-primary dark:text-secondary hover:underline">SecOps Maturity Assessment</Link> shows where your security practice stands.</p>
        </section>

        <section className="border-t border-slate-200 dark:border-slate-800 pt-8">
          <p className="italic">The best threat model is small, frequent and owned by the team. An hour at the whiteboard beats a perfect model nobody has time to write.</p>
        </section>
      </div>
    </SimplePage>
  );
};

export default ThreatModellingInASprint;
