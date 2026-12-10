
import React from 'react';
import { Users, Heart, MessageSquare, ShieldCheck, Lightbulb, Zap, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import SimplePage from '../../components/SimplePage';

const CulturalTransformationDevOps: React.FC = () => {
  return (
    <SimplePage
      title="Cultural Transformation in DevOps: Moving Beyond Tools"
      subtitle="DevOps is 80% culture and 20% tools, yet we spend 95% of the budget on the tools. How to address the human factor in technical change."
    >
      <div>
            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-4 flex items-center">
                <Users className="mr-3 text-secondary-dark dark:text-secondary" /> The Illusion of the Toolchain
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                In the early days of the DevOps movement, the focus was revolutionary: breaking down the silos between development and operations. We promised faster deployments, higher stability, and happier teams. However, as the movement matured, it became increasingly commoditized. Organizations began to believe that "doing DevOps" simply meant buying a CI/CD platform, containerizing applications, and hiring a few "DevOps Engineers."
              </p>
              <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                But tools don't communicate; people do. Tools don't share responsibility; people do. A state-of-the-art Jenkins pipeline or a complex Kubernetes cluster will not fix a culture of finger-pointing, fear of failure, or misaligned incentives. In fact, adding sophisticated tools to a broken culture often accelerates the chaos rather than resolving it.
              </p>
            </section>

            <section className="mb-12 bg-slate-50 dark:bg-slate-800/50 p-8 rounded-2xl border border-slate-100 dark:border-slate-700">
              <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-4 flex items-center">
                <ShieldCheck className="mr-3 text-secondary-dark dark:text-secondary" /> Psychological Safety: The Foundation
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                The most critical component of a successful DevOps transformation is psychological safety. Coined by Amy Edmondson and popularized by Google's Project Aristotle, psychological safety is the belief that one will not be punished or humiliated for speaking up with ideas, questions, concerns, or mistakes.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm">
                  <h3 className="font-bold text-primary dark:text-white mb-2 flex items-center">
                    <Zap className="mr-2 h-4 w-4 text-secondary-dark dark:text-secondary" /> Blameless Post-Mortems
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Focus on the "how" and "what" rather than the "who." Treat every incident as a learning opportunity for the system, not a trial for the individual.
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm">
                  <h3 className="font-bold text-primary dark:text-white mb-2 flex items-center">
                    <MessageSquare className="mr-2 h-4 w-4 text-secondary-dark dark:text-secondary" /> Radical Candor
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Encourage honest feedback that is delivered with personal care. High-performing teams challenge each other directly because they trust each other.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-4 flex items-center">
                <Target className="mr-3 text-secondary-dark dark:text-secondary" /> Aligning Incentives
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                Historically, Developers were incentivized for "velocity" (shipping features), while Operations were incentivized for "stability" (keeping things running). These goals are inherently in conflict. If I get a bonus for shipping code and you get fired if the site goes down, we are natural enemies.
              </p>
              <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                Cultural transformation requires a shift to shared outcomes. When both Dev and Ops are measured by the same North Star metrics—such as Lead Time for Changes, Deployment Frequency, Mean Time to Recovery (MTTR), and Change Failure Rate—the silos begin to melt away.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-4 flex items-center">
                <Lightbulb className="mr-3 text-secondary-dark dark:text-secondary" /> The Role of Leadership
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                Culture is not something you "install." It is the shadow cast by leadership. If executives demand DevOps results but continue to manage via command-and-control, the transformation will fail. Leaders must transition from "Gatekeepers" to "Enablers."
              </p>
              <ul className="list-none space-y-4 mt-6">
                <li className="flex items-start">
                  <span className="h-6 w-6 rounded-full bg-secondary/20 text-secondary-dark dark:text-secondary flex items-center justify-center text-xs font-bold mr-3 mt-0.5">1</span>
                  <span className="text-slate-600 dark:text-slate-300"><strong>Model Vulnerability:</strong> When leaders admit their own mistakes, they give permission for others to do the same.</span>
                </li>
                <li className="flex items-start">
                  <span className="h-6 w-6 rounded-full bg-secondary/20 text-secondary-dark dark:text-secondary flex items-center justify-center text-xs font-bold mr-3 mt-0.5">2</span>
                  <span className="text-slate-600 dark:text-slate-300"><strong>Invest in Learning:</strong> Allocate real time (not just "after hours") for experimentation, training, and cross-pollination of skills.</span>
                </li>
                <li className="flex items-start">
                  <span className="h-6 w-6 rounded-full bg-secondary/20 text-secondary-dark dark:text-secondary flex items-center justify-center text-xs font-bold mr-3 mt-0.5">3</span>
                  <span className="text-slate-600 dark:text-slate-300"><strong>Celebrate the "Unseen" Work:</strong> Recognize the engineers who prevent fires, not just the "heroes" who put them out.</span>
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-4 flex items-center">
                <Heart className="mr-3 text-secondary-dark dark:text-secondary" /> Conclusion: The Human API
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                Technical change is relatively easy; human change is hard. As we move into an era of even greater automation and AI-driven operations, the "human factor" becomes our most valuable asset. Empathy, communication, and shared purpose are the true drivers of high-performing technology organizations.
              </p>
              <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                If you want to transform your organization, start by listening to your people. Understand their friction points, remove their fear, and align their goals. The tools will follow, and they will finally work the way they were intended.
              </p>
            </section>

        <div className="not-prose mt-12">
          <Link to="/contact" className="btn btn-primary">Discuss Your Transformation</Link>
        </div>
      </div>
    </SimplePage>
  );
};

export default CulturalTransformationDevOps;
