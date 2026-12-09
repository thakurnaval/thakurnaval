import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, TrendingUp, BrainCircuit, CheckCircle2, Terminal, Users, Lightbulb, Layers, GraduationCap, FileText, MessageSquare, Cpu, Brain, Star, Shield, Filter, HelpCircle, Timer, Archive } from 'lucide-react';
import Section from '../components/Section';
import NewsletterSignup from '../components/NewsletterSignup';
import Testimonials from '../components/Testimonials';
import SEO from '../components/SEO';
import { FEATURED_ARTICLES, RECENT_TALKS, PROFILE_IMAGE_URL, PROJECTS, SOCIAL_LINKS } from '../constants';
import { SocialIcons } from '../components/SocialLinks';
import { PRACTITIONERS_25 } from './explore/practitioners25';
import { MODEL_COUNT, modelBySlug } from './explore/MentalModels';
import { TOOLKITS } from './explore/toolkitData';
import { BIAS_PROBLEMS, type BiasProblemId } from './explore/biasData';
import { BIAS_COUNT, BIAS_ENTRIES, BIASES_PATH, biasBySlug } from './explore/library';

/** Mental models featured on the home page: a spread from the Practitioner's 25, with Naval's "How I use it" note. */
const FEATURED_MODEL_SLUGS = ['inversion', 'second-order-thinking', 'theory-of-constraints', 'conways-law', 'goodharts-law', 'pre-mortem'];
const FEATURED_MODELS = FEATURED_MODEL_SLUGS.map(slug => {
  const model = modelBySlug(slug);
  const pick = PRACTITIONERS_25.find(p => p.slug === slug);
  if (!model || !pick) throw new Error(`Home: featured mental model "${slug}" not found`);
  return { slug, name: model.name, howIUse: pick.howIUse, rank: PRACTITIONERS_25.indexOf(pick) + 1 };
});
import ProjectCard from '../components/ProjectCard';

/** Cognitive biases featured on the home page: three well-known examples for each of the four problems. */
const FEATURED_BIAS_SLUGS: Record<Exclude<BiasProblemId, 'biases-combine'>, string[]> = {
  'too-much-information': ['anchoring', 'confirmation-bias', 'framing-effect'],
  'not-enough-meaning': ['planning-fallacy', 'automation-bias', 'curse-of-knowledge'],
  'need-to-act-fast': ['sunk-cost-fallacy', 'overconfidence-effect', 'law-of-triviality'],
  'what-to-remember': ['peak-end-rule', 'serial-position-effect', 'misinformation-effect'],
};
const PROBLEM_ICONS = { 'too-much-information': Filter, 'not-enough-meaning': HelpCircle, 'need-to-act-fast': Timer, 'what-to-remember': Archive };
const FEATURED_BIAS_PROBLEMS = BIAS_PROBLEMS.filter(p => p.id !== 'biases-combine').map(p => {
  const id = p.id as keyof typeof FEATURED_BIAS_SLUGS;
  const examples = FEATURED_BIAS_SLUGS[id].map(slug => {
    const b = biasBySlug(slug);
    if (!b || b.problem !== id) throw new Error(`Home: featured bias "${slug}" not found under "${id}"`);
    return b;
  });
  return { ...p, id, Icon: PROBLEM_ICONS[id], examples, count: BIAS_ENTRIES.filter(b => b.problem === id).length };
});

const Home: React.FC = () => {
  // Fallback covers for articles without their own image (all checked to load).
  const ARTICLE_IMAGES = [
    "1550751827-4bd374c3f58b",
    "1555949963-ff9fe0c870eb",
    "1551288049-bebda4e38f71",
    "1554224155-6726b3ff858f",
  ];

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Naval Thakur Portfolio",
    "url": "https://nthakur.com",
    "author": {
      "@type": "Person",
      "name": "Naval Thakur",
      "jobTitle": "DevOps & FinOps Coach",
      "sameAs": SOCIAL_LINKS.map(l => l.url)
    }
  };

  return (
    <>
      <SEO 
        title="Naval Thakur | DevOps, FinOps & GenAI Transformation Consultant"
        description="Naval Thakur provides enterprise-grade coaching in DevSecOps, FinOps, GenAI strategy, and System Architecture. Explore 20+ years of engineering leadership expertise."
        structuredData={homeSchema}
      />
      
      {/* Hero Section */}
      <div className="relative bg-slate-900 text-white pt-24 pb-24 md:pt-32 md:pb-32 overflow-hidden min-h-[500px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=60&auto=format&w=1920&fit=crop"
            alt="Abstract digital network representing cloud infrastructure and global DevOps connectivity" 
            className="w-full h-full object-cover opacity-70"
            // @ts-ignore
            fetchpriority="high"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/30"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-start justify-between gap-12">
            <div className="md:w-1/2 space-y-6">
              <div className="inline-block px-4 py-1.5 rounded-full border border-slate-500 bg-slate-800/50 backdrop-blur-sm text-sm font-medium text-highlight">
                Practice Manager, SLB &nbsp;·&nbsp; 20+ Years in Enterprise Cloud
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white shadow-sm">
                Naval Thakur
              </h1>
              <h2 className="text-xl md:text-2xl text-slate-100 font-medium leading-normal drop-shadow-md">
                Most enterprises have automated their pipelines.
                <br />
                <span className="text-highlight">Very few have made them intelligent.</span>
              </h2>
              <p className="text-lg text-slate-100 max-w-xl leading-relaxed drop-shadow-md">
                Naval helps organizations bridge that gap — from <Link to="/devops" className="hover:text-secondary underline decoration-secondary/30">automated DevSecOps</Link> to <Link to="/genai" className="hover:text-secondary underline decoration-secondary/30">AI-native CloudOps</Link> — without losing the FinOps discipline that keeps it financially sustainable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/contact?topic=Workshop / Training" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-bold rounded-md text-primary bg-secondary hover:bg-secondary-hover transition-all shadow-lg hover:shadow-secondary/25">
                  Book a Talk / Workshop
                </Link>
                <Link to="/cognitiveops" className="inline-flex items-center justify-center px-6 py-3 border border-white/30 bg-white/10 backdrop-blur-sm text-base font-medium rounded-md text-white hover:bg-white/20 transition-all" aria-label="Explore the CognitiveOps Model">
                  The CognitiveOps Model <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <span className="text-sm text-slate-200">Follow:</span>
                <SocialIcons variant="dark" size={18} placement="home-hero" />
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative">
                <img
                  src={PROFILE_IMAGE_URL}
                  alt="Professional headshot of Naval Thakur, DevOps and FinOps Leader"
                  className="w-64 h-64 md:w-80 md:h-80 object-cover object-top rounded-full shadow-2xl border-2 border-highlight"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Metrics Bar */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            {[
              { value: '$600K+', label: 'Cost Savings Delivered', sub: 'Single migration, Genpact' },
              { value: '20+', label: 'Years of Experience', sub: 'Enterprise cloud & DevOps' },
              { value: '35+', label: 'Projects Delivered', sub: 'Across 3 cloud platforms' },
              { value: '30%', label: 'Avg. Cloud Cost Reduction', sub: 'Via FinOps practices' },
              { value: '5', label: 'Expertise Pillars', sub: 'DevOps · SecOps · FinOps · GenAI · Architecture' },
            ].map(({ value, label, sub }) => (
              <div key={label} className="flex flex-col items-center">
                <span className="text-3xl md:text-4xl font-bold text-primary dark:text-white">{value}</span>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-1">{label}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expertise Pillars */}
      <Section bg="gray">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl mb-4">Core Areas of Expertise</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">Driving holistic transformation across the software delivery lifecycle from <Link to="/architecture" className="text-primary dark:text-secondary hover:underline">Design</Link> to <Link to="/finops" className="text-primary dark:text-secondary hover:underline">Value Realization</Link>.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {[
            { title: 'DevOps', icon: Terminal, desc: 'Accelerating delivery with CI/CD and automation.', link: '/devops' },
            { title: 'SecOps', icon: ShieldCheck, desc: 'Embedding security into every phase of the pipeline.', link: '/secops' },
            { title: 'FinOps', icon: TrendingUp, desc: 'Optimizing cloud costs and maximizing business value.', link: '/finops' },
            { title: 'GenAI', icon: BrainCircuit, desc: 'Operationalizing AI for smarter, faster CloudOps.', link: '/genai' },
            { title: 'Architecture', icon: Layers, desc: 'Designing resilient, scalable, cloud-native systems.', link: '/architecture' },
          ].map((item) => (
            <Link key={item.title} to={item.link} className="group bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm hover:shadow-md border border-slate-100 dark:border-slate-700 hover:border-primary dark:hover:border-secondary transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full">
              <div className="w-12 h-12 bg-primary/5 dark:bg-slate-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/10 dark:group-hover:bg-secondary/20 transition-colors flex-shrink-0">
                <item.icon className="w-6 h-6 text-primary dark:text-slate-200 group-hover:text-primary dark:group-hover:text-secondary transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary dark:group-hover:text-secondary transition-colors">{item.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm flex-grow">{item.desc}</p>
              <div className="flex items-center text-sm font-semibold text-primary dark:text-slate-300 group-hover:text-primary dark:group-hover:text-secondary mt-auto">
                Learn more <ArrowRight size={16} className="ml-1" />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Why Work With Naval */}
      <Section bg="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Why Partner with Naval?</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              Naval brings a rare combination of technical depth in <Link to="/architecture/design-patterns" className="text-primary dark:text-secondary hover:underline">System Architecture</Link> and SRE, combined with strategic insight in <Link to="/finops/framework" className="text-primary dark:text-secondary hover:underline">FinOps Frameworks</Link>. He helps implement practical, scalable solutions.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { text: 'End-to-end DevSecOps Transformations', icon: CheckCircle2 },
                { text: 'Cloud Cost Optimization (FinOps)', icon: CheckCircle2 },
                { text: 'Operationalizing GenAI for Ops', icon: CheckCircle2 },
                { text: 'Resilient System Architecture Design', icon: CheckCircle2 },
                { text: 'Leadership Coaching & Mentoring', icon: Users },
              ].map((prop, idx) => (
                <div key={idx} className="flex items-start">
                  <prop.icon className="w-5 h-5 text-primary dark:text-secondary mt-1 mr-3 flex-shrink-0" />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{prop.text}</span>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link to="/about" className="text-primary dark:text-secondary font-semibold hover:text-primary/80 dark:hover:text-secondary-hover flex items-center">
                 More about Naval's background <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-secondary/10 rounded-full"></div>
            <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-32 h-32 bg-primary/5 rounded-full"></div>
            <div className="relative bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-lg">
              <div className="flex items-start space-x-4 mb-6">
                <Lightbulb className="w-8 h-8 text-primary dark:text-secondary" />
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg">Thought Leadership</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Regular speaker at international conferences and author of <Link to="/articles" className="text-secondary-dark dark:text-secondary hover:underline">technical deep-dives</Link>.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 mb-6">
                <Cpu className="w-8 h-8 text-primary dark:text-secondary" />
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg">Technical & Strategic</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Able to bridge the gap between C-suite strategy and engineering execution.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Users className="w-8 h-8 text-primary dark:text-secondary" />
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg">Community Builder</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Active mentor and coach for the next generation of DevOps engineers.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section bg="gray">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-primary dark:text-secondary text-xs font-bold uppercase tracking-wider mb-4">
            What People Say
          </div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Trusted by Engineers & Leaders</h2>
          <p className="text-slate-600 dark:text-slate-400">
            Feedback from the teams, peers, and mentees Naval has worked with across 20+ years.
          </p>
        </div>
        <Testimonials />
      </Section>

      {/* Talks & Webinars Teaser */}
      <Section bg="gray">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Recent Talks & Webinars</h2>
            <p className="text-slate-600 dark:text-slate-400">Sharing knowledge with the global tech community via <Link to="/talks" className="text-secondary-dark dark:text-secondary hover:underline">keynotes and workshops</Link>.</p>
          </div>
          <Link to="/talks" className="hidden md:flex items-center font-medium text-primary dark:text-secondary hover:text-primary/80 dark:hover:text-secondary-hover">
            View all talks <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {RECENT_TALKS.slice(0, 8).map((talk, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
              <div className="flex flex-wrap gap-2 mb-4">
                {talk.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold rounded">{tag}</span>
                ))}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{talk.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 flex-grow">{talk.description}</p>
              <div className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700 pt-4 mt-auto flex justify-between items-center">
                <span>Audience: {talk.audience} • {talk.duration}</span>
                {talk.link && (
                  <Link to={talk.link} className="text-primary dark:text-secondary font-bold hover:underline flex items-center ml-2">
                    Read More<span className="sr-only"> about {talk.title}</span> <ArrowRight size={12} className="ml-1" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Featured Projects Teaser */}
      <Section bg="gray">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Featured Projects</h2>
            <p className="text-slate-600 dark:text-slate-400">Open-source contributions and educational technical resources.</p>
          </div>
          <Link to="/projects" className="hidden md:flex items-center font-medium text-primary dark:text-secondary hover:text-primary/80 dark:hover:text-secondary-hover">
            View all projects <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {PROJECTS.slice(0, 4).map((project, idx) => (
            <ProjectCard key={idx} {...project} />
          ))}
        </div>
        <div className="mt-10 text-center md:hidden">
          <Link to="/projects" className="inline-flex items-center font-medium text-primary dark:text-secondary hover:underline">
            View all projects <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
      </Section>

      {/* Articles Teaser */}
      <Section bg="white">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Latest Insights</h2>
          <p className="text-slate-600 dark:text-slate-400">Deep dives into tools, culture, and methodology. Explore our <Link to="/articles" className="text-secondary-dark dark:text-secondary hover:underline">article archives</Link>.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {FEATURED_ARTICLES.slice(-4).reverse().map((article, idx) => (
            <Link key={idx} to={article.link} className="group block">
               <div className="bg-slate-50 dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-700">
                 <div className="h-48 bg-slate-200 dark:bg-slate-700 w-full object-cover relative">
                    <img 
                      src={`https://images.unsplash.com/photo-${article.image ?? ARTICLE_IMAGES[idx % ARTICLE_IMAGES.length]}?q=80&w=600&auto=format&fit=crop`}
                      alt=""
                      onError={e => { e.currentTarget.style.visibility = 'hidden'; }}
                      className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-opacity"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1 text-xs font-bold text-primary dark:text-white rounded shadow-sm">
                      {article.tag}
                    </div>
                 </div>
                 <div className="p-6">
                   <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary dark:group-hover:text-secondary transition-colors line-clamp-2">{article.title}</h3>
                   <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3">{article.summary}</p>
                   <div className="mt-4 text-sm font-medium text-primary dark:text-secondary flex items-center">
                     Read Article <ArrowRight size={14} className="ml-1" />
                   </div>
                 </div>
               </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Featured Mental Models */}
      <Section bg="gray">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-primary dark:text-secondary text-xs font-bold uppercase tracking-wider mb-4">
              <Brain size={14} /> Mental Models
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Thinking Tools for Engineering Leaders</h2>
            <p className="text-slate-600 dark:text-slate-400">
              A library of {MODEL_COUNT} mental models, organised by the situation you are in. These come from the <Link to="/explore/mental-models" className="text-secondary-dark dark:text-secondary hover:underline">Practitioner's {PRACTITIONERS_25.length}</Link>, the ones Naval uses most, each with a note on how he applies it.
            </p>
          </div>
          <Link to="/explore/mental-models" className="hidden md:flex items-center font-medium text-primary dark:text-secondary hover:text-primary/80 dark:hover:text-secondary-hover flex-shrink-0">
            Browse all {MODEL_COUNT} models <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_MODELS.map(m => (
            <Link key={m.slug} to={`/explore/mental-models#${m.slug}`} className="group bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-primary dark:hover:border-secondary transition-all flex flex-col h-full">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                <Star size={14} className="text-amber-500" /> Practitioner's 25 · #{m.rank}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary dark:group-hover:text-secondary transition-colors">{m.name}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 flex-grow"><span className="font-semibold text-slate-700 dark:text-slate-300">How I use it: </span>{m.howIUse}</p>
              <div className="flex items-center text-sm font-semibold text-primary dark:text-secondary mt-auto">
                Read the model <ArrowRight size={14} className="ml-1" />
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/explore/mental-models" className="inline-flex items-center justify-center px-6 py-3 rounded-md font-bold text-white bg-primary hover:bg-primary/90 transition-colors">
            Explore the library <ArrowRight size={16} className="ml-2" />
          </Link>
          <Link to="/explore/toolkits" className="inline-flex items-center justify-center px-6 py-3 rounded-md font-medium text-primary dark:text-white border border-primary/30 dark:border-slate-600 hover:bg-primary/5 dark:hover:bg-slate-800 transition-colors">
            Put them to work: {TOOLKITS.length} toolkits
          </Link>
        </div>
      </Section>

      {/* Featured Cognitive Biases */}
      <Section bg="white">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-primary dark:text-secondary text-xs font-bold uppercase tracking-wider mb-4">
              <Shield size={14} /> Cognitive Biases
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Thinking Traps to Watch For</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Mental models are the tools; biases are the traps they help you avoid. A library of {BIAS_COUNT} cognitive biases, grouped by the four problems our minds are trying to solve, each with what it looks like in an engineering team and what to do about it.
            </p>
          </div>
          <Link to={BIASES_PATH} className="hidden md:flex items-center font-medium text-primary dark:text-secondary hover:text-primary/80 dark:hover:text-secondary-hover flex-shrink-0">
            Browse all {BIAS_COUNT} biases <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_BIAS_PROBLEMS.map(p => (
            <div key={p.id} className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col h-full">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 text-primary dark:text-secondary flex items-center justify-center mb-4">
                <p.Icon size={20} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                <Link to={`${BIASES_PATH}#${p.id}`} className="hover:text-primary dark:hover:text-secondary hover:underline">{p.title}</Link>
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 flex-grow">{p.blurb}</p>
              <ul className="space-y-1 text-sm mb-4">
                {p.examples.map(b => (
                  <li key={b.slug}>
                    <Link to={`${BIASES_PATH}#${b.slug}`} className="font-medium text-primary dark:text-secondary hover:underline">{b.name}</Link>
                  </li>
                ))}
              </ul>
              <Link to={`${BIASES_PATH}#${p.id}`} className="flex items-center text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-secondary mt-auto">
                All {p.count} <ArrowRight size={14} className="ml-1" />
              </Link>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link to={BIASES_PATH} className="inline-flex items-center justify-center px-6 py-3 rounded-md font-bold text-white bg-primary hover:bg-primary/90 transition-colors">
            Explore the biases <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </Section>

      {/* Career Guidance Section */}
      <Section bg="gray">
        <div className="text-center max-w-3xl mx-auto mb-12">
           <div className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-primary dark:text-secondary text-xs font-bold uppercase tracking-wider mb-4">
             Giving Back
           </div>
           <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Career Guidance & Mentorship</h2>
           <p className="text-slate-600 dark:text-slate-400">
             I offer limited free slots to help aspiring engineers and architects navigate their <Link to="/devops/roadmap" className="text-secondary-dark dark:text-secondary hover:underline">DevOps careers</Link>.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Mentoring */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center text-center">
             <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                <GraduationCap size={32} />
             </div>
             <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Free Mentoring</h3>
             <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-grow">
               1-on-1 guidance on career pathing, transitioning to Cloud/DevOps, or handling leadership challenges.
             </p>
             <Link to="/contact?topic=Mentorship" className="text-sm font-bold text-primary dark:text-blue-400 hover:underline">
               Request Mentoring &rarr;
             </Link>
          </div>

          {/* Resume Review */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center text-center">
             <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6">
                <FileText size={32} />
             </div>
             <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Resume Review</h3>
             <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-grow">
               Constructive feedback on your CV to highlight your impact, skills, and readiness for your dream role.
             </p>
             <Link to="/contact?topic=Resume Review" className="text-sm font-bold text-primary dark:text-purple-400 hover:underline">
               Submit Resume &rarr;
             </Link>
          </div>

          {/* Interview Prep */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center text-center">
             <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center text-teal-600 dark:text-teal-400 mb-6">
                <MessageSquare size={32} />
             </div>
             <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Interview Prep</h3>
             <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-grow">
               Mock interviews for <Link to="/architecture/system-design-process" className="text-secondary-dark dark:text-secondary hover:underline">System Design</Link> or Behavioral rounds with actionable feedback.
             </p>
             <Link to="/contact?topic=Interview Prep" className="text-sm font-bold text-primary dark:text-teal-400 hover:underline">
               Schedule Mock Interview &rarr;
             </Link>
          </div>
        </div>
      </Section>

      {/* Maturity Assessment Callout */}
      <Section className="py-12 bg-slate-900 dark:bg-slate-950 border-y border-slate-800">
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 md:p-12 shadow-2xl border border-slate-700 relative overflow-hidden">
           <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
             <div className="text-white md:w-2/3">
               <h2 className="text-2xl md:text-3xl font-bold mb-4">Where do you stand?</h2>
               <p className="text-slate-100 text-lg mb-0">
                 Take the <Link to="/devops/assessment" className="text-secondary-dark dark:text-secondary font-bold hover:underline">DevOps Maturity Assessment</Link>. A decision-tree style evaluation to identify bottlenecks.
               </p>
             </div>
             <div className="md:w-1/3 flex justify-center md:justify-end">
               <Link to="/devops/assessment" className="inline-block px-8 py-4 bg-secondary hover:bg-secondary-hover text-primary font-bold rounded-lg transition-colors shadow-lg">
                 Start Assessment
               </Link>
             </div>
           </div>
        </div>
      </Section>
      
      {/* Newsletter Signup */}
      <Section bg="white">
        <div className="container mx-auto px-4">
          <NewsletterSignup />
        </div>
      </Section>
    </>
  );
};

export default Home;