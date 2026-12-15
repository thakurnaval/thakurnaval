
import React from 'react';
import { Link } from 'react-router-dom';
import SimplePage from '../../components/SimplePage';
import { BrainCircuit, DollarSign, MessageSquare, Sparkles, Target } from 'lucide-react';

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Unit Economics for Engineers: Picking the One Cost Metric That Matters",
      "description": "Total cloud spend tells you almost nothing about whether engineering is efficient. One well-chosen unit cost does. How to pick it, calculate it and use it to make better decisions.",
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
      "url": "https://nthakur.com/articles/unit-economics-for-engineers",
      "image": "https://nthakur.com/assets/img/profile.jpg",
      "keywords": "unit economics cloud, cloud unit cost, cost per customer, finops unit economics, engineering cost metrics, cost per transaction, finops kpi",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://nthakur.com/articles/unit-economics-for-engineers"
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
          "name": "Unit Economics for Engineers: Picking the One Cost Metric That Matters",
          "item": "https://nthakur.com/articles/unit-economics-for-engineers"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is unit economics in cloud cost management?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Unit economics measures cloud cost per unit of business value, such as cost per customer, per order or per thousand API calls. It shows whether spending is efficient relative to growth, which total spend alone cannot."
          }
        },
        {
          "@type": "Question",
          "name": "How do you choose a unit cost metric?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pick a unit that reflects what customers pay for or value, that you can measure from existing data, that engineering can influence, and that is easy to explain. Start with one metric per product."
          }
        },
        {
          "@type": "Question",
          "name": "How do you calculate cloud unit cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Divide the cost allocated to a product, which depends on good tagging and allocation, by the business volume for the same period, from product analytics or billing data. Track it monthly."
          }
        },
        {
          "@type": "Question",
          "name": "Should unit cost always go down?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ideally it falls or stays flat as volume grows. A rising unit cost is a signal to investigate, but it can be justified, for example by a new feature that customers value. The point is to understand why it moved."
          }
        }
      ]
    }
  ]
};

const UnitEconomicsForEngineers: React.FC = () => {
  return (
    <SimplePage
      title="Unit Economics for Engineers: Picking the One Cost Metric That Matters"
      subtitle="Total cloud spend tells you almost nothing about whether engineering is efficient. One well-chosen unit cost does. How to pick it, calculate it and use it to make better decisions."
      structuredData={SCHEMA}
    >
      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">The bill went up. Is that bad?</h2>
          <p className="leading-relaxed">Every month, someone looks at the cloud bill and asks why it went up. Engineers are asked to explain, and the honest answer is usually "it depends". If twice as many customers used the product, a higher bill is good news. If usage was flat, it is a problem. The total alone cannot tell you which.</p>
          <p className="leading-relaxed"><strong>Unit economics</strong> answers the question by dividing cost by a unit of business value: per customer, per order, per transaction, per thousand API calls. Total spend can rise while unit cost falls, and that is what efficient growth looks like.</p>
          <p className="leading-relaxed">A typical example: a platform team's bill rises 40% over two quarters, and leadership asks for cuts. The team calculates cost per thousand API calls and finds it has fallen by a quarter over the same period, because traffic grew faster than spend. The conversation changes from "cut the bill" to "keep doing what you are doing", and attention moves to the one service whose unit cost is actually rising.</p>
          <p className="leading-relaxed">For engineers, a unit cost is the most useful cost number there is, because it connects what they build to what the business values, and it moves when they make the system more efficient.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">What makes a good unit metric</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Reflects Value</h3>
              <p className="text-sm">It is based on something customers pay for or value: an active customer, an order, a processed document. Not CPU hours.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Measurable Today</h3>
              <p className="text-sm">Both halves, allocated cost and business volume, can be pulled from data you already have.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Moves With Efficiency</h3>
              <p className="text-sm">It changes when engineering makes the system more or less efficient, so engineers can influence it.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <BrainCircuit className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Easy to Explain</h3>
              <p className="text-sm">Anyone in a planning meeting can understand it in one sentence.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Stable Definition</h3>
              <p className="text-sm">It is defined once and kept, so the trend means something. Change it rarely, and say so when you do.</p>
            </div>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-10 h-10 text-secondary-dark dark:text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary dark:text-white mb-2">One per Product</h3>
              <p className="text-sm">Start with a single metric per product. A dashboard of twelve unit costs is no better than total spend.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Picking yours</h2>
          <p className="leading-relaxed">Start from what the product sells. For a SaaS product, <strong>cost per active customer</strong> or per active user. For e-commerce, <strong>cost per order</strong>. For a platform or API, <strong>cost per thousand requests</strong>. For data products, <strong>cost per gigabyte processed</strong> or per report. For AI features, <strong>cost per task completed</strong>, where a task is the thing the user wanted done, not a single model call.</p>
          <p className="leading-relaxed">Then check that you can calculate it. You need allocated cost, which depends on tagging that attributes spend to the product, and business volume from product analytics or billing. If tagging is weak, start with the services you can attribute cleanly and improve allocation over time. A reasonable metric you review monthly beats a perfect one you never finish defining.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Using it in decisions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex items-start">
              <Sparkles className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Show It Next to Delivery</h4>
                <p className="text-sm">Put unit cost on the same dashboard as deployment frequency and reliability, where engineers already look.</p>
              </div>
            </div>
            <div className="flex items-start">
              <MessageSquare className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Review Monthly</h4>
                <p className="text-sm">Track the trend in a monthly cost review. A rising unit cost is the signal to investigate, not the total.</p>
              </div>
            </div>
            <div className="flex items-start">
              <MessageSquare className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Use It in Design Reviews</h4>
                <p className="text-sm">Ask how a design will change unit cost, not just how much it will cost to run.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Target className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Set Direction, Not Targets</h4>
                <p className="text-sm">Aim for a falling or flat unit cost as volume grows. Hard targets invite gaming, such as moving cost to unallocated accounts.</p>
              </div>
            </div>
            <div className="flex items-start">
              <BrainCircuit className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Explain Changes</h4>
                <p className="text-sm">When unit cost moves, write down why: a new feature, an optimisation, a pricing change from the provider.</p>
              </div>
            </div>
            <div className="flex items-start">
              <DollarSign className="w-6 h-6 text-secondary-dark dark:text-secondary mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Include AI Costs</h4>
                <p className="text-sm">Token spend is a runtime cost that scales with usage. Fold it into the unit cost, or track cost per AI task separately.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Common pitfalls</h2>
          <div className="space-y-4">
            <p>These are the ways unit economics goes wrong:</p>
            <ul className="list-disc list-inside space-y-3">
              <li><strong>Technical Units:</strong> Cost per CPU hour or per gigabyte stored measures infrastructure efficiency, not business efficiency. Use them as supporting metrics, not the headline.</li>
              <li><strong>Unallocated Spend:</strong> If a large share of spend is not attributed to products, the unit cost is fiction. Fix tagging first.</li>
              <li><strong>Too Many Metrics:</strong> Every team inventing its own unit cost makes comparison and conversation impossible.</li>
              <li><strong>Ignoring Shared Costs:</strong> Platform, networking and support costs exist. Allocate them by a simple, agreed rule rather than leaving them out.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">Where to start</h2>
          <p className="leading-relaxed">Pick one product, choose one unit that reflects what it sells, and calculate the last three months of unit cost by hand if you have to. Show it at the next monthly cost review, next to the total, and discuss what moved it.</p>
          <p className="leading-relaxed">The <Link to="/finops/unit-economics" className="text-primary dark:text-secondary hover:underline">Unit Economics guide</Link> covers calculation, healthy and unhealthy growth, and unit economics for AI in more depth. The <Link to="/explore/toolkits/finops-cost-review" className="text-primary dark:text-secondary hover:underline">Monthly FinOps Cost Review toolkit</Link> gives an agenda for the review itself, and the <Link to="/finops/assessment" className="text-primary dark:text-secondary hover:underline">FinOps Maturity Assessment</Link> shows which capability will hold you back.</p>
        </section>

        <section className="border-t border-slate-200 dark:border-slate-800 pt-8">
          <p className="italic">Total spend tells you what you paid. Unit cost tells you whether it was worth it, and it is the one cost number engineers can actually move.</p>
        </section>
      </div>
    </SimplePage>
  );
};

export default UnitEconomicsForEngineers;
