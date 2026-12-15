
import { NavItem, TalkProps, ArticleProps, FinOpsChartData, GalleryImage, ProjectProps, SpeakingAppearance } from './types';

/**
 * Google Apps Script web app that saves every lead (forms, assessments, guide unlocks) to the
 * Sheet and emails a notification. Editing the existing deployment keeps this URL; a new
 * deployment changes it, so update it here. Send leads with `submitLead` in src/services/leads.ts.
 */
export const LEAD_ENDPOINT_URL = 'https://script.google.com/macros/s/AKfycbx03K6mwLMtq6X5q8JIAHKQ4qSxCk9LEavNeO0IWo1jg9IxhzFoxvZM0DwKtgMegKDz1Q/exec';

export const PROFILE_IMAGE_URL = "/assets/img/gallery/profile.jpg";

/** Site logo (header, footer): the DevOpsism emblem, 96px for sharp display at 40-48px. Favicons are in index.html. */
export const LOGO_URL = "/assets/img/gallery/devopsism-emblem-96.png";

/** Naval's social profiles: the one list used by the header, footer, home, article ends and schema `sameAs`. */
export const SOCIAL_LINKS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/navalthakur', label: "Connect with Naval on LinkedIn" },
  { name: 'X', url: 'https://x.com/nthakur_dot_com', label: "Follow Naval on X (Twitter)" },
  { name: 'YouTube', url: 'https://www.youtube.com/channel/UCNFBR2tvSzgZr481iyNaI7A', label: "Watch Naval's YouTube channel" },
  { name: 'GitHub', url: 'https://github.com/thakurnaval', label: "View Naval's GitHub repositories" },
] as const;

export type SocialName = typeof SOCIAL_LINKS[number]['name'];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  {
    label: 'The Model',
    path: '/cognitiveops',
    children: [
      { label: 'The CognitiveOps Model', path: '/cognitiveops' },
      { label: 'Layer 1: Manual', path: '/cognitiveops/layers/manual' },
      { label: 'Layer 2: Automated', path: '/cognitiveops/layers/automated' },
      { label: 'Layer 3: Intelligent', path: '/cognitiveops/layers/intelligent' },
      { label: 'Layer 4: Cognitive', path: '/cognitiveops/layers/cognitive' },
      { label: 'Agentic DevOps', path: '/cognitiveops/agentic-devops' },
      { label: 'Maturity Assessment', path: '/cognitiveops/assessment' },
      { label: 'CognitiveOps Playbook', path: '/cognitiveops/playbook' },
    ]
  },
  {
    label: 'Expertise',
    children: [
      { label: 'DevOps', path: '/devops' },
      { label: 'SecOps', path: '/secops' },
      { label: 'FinOps', path: '/finops' },
      { label: 'GenAI', path: '/genai' },
      { label: 'AI in SDLC', path: '/ai-sdlc' },
      { label: 'Architecture', path: '/architecture' },
      { label: 'Maturity Assessments', path: '/assessments' },
    ]
  },
  {
    label: 'Insights',
    path: '/articles',
    children: [
      { label: 'Articles & Blog', path: '/articles' },
      { label: 'Talks & Webinars', path: '/talks' },
      { label: 'Newsletter', path: '/newsletter' },
      { label: 'Free Resources', path: '/resources' },
      { label: 'Mental Models', path: '/explore/mental-models' },
      { label: 'Cognitive Biases', path: '/explore/cognitive-biases' },
      { label: 'Toolkits', path: '/explore/toolkits' },
      { label: 'Book Summaries', path: '/explore/books' },
    ]
  },
  {
    label: 'About',
    children: [
      { label: 'About Naval', path: '/about' },
      { label: 'Case Studies', path: '/case-studies' },
      { label: 'Projects', path: '/projects' },
      { label: 'Photo Gallery', path: '/gallery' },
      { label: 'Certifications', path: '/explore/certifications' },
    ]
  },
  {
    label: 'Work With Me',
    children: [
      { label: 'Community & Mentoring', path: '/community' },
      { label: 'Speaking & Consulting', path: '/work-with-me' },
    ]
  },
];

export const RECENT_TALKS: TalkProps[] = [
  {
    title: "Scaling DevSecOps in Enterprise",
    description: "Strategies for implementing security at speed in large organizations.",
    tags: ["DevOps", "SecOps"],
    audience: "CTOs, Engineering Managers",
    duration: "45 min",
    link: "/talks/scaling-devsecops-enterprise"
  },
  {
    title: "The Financial Impact of Cloud Native",
    description: "How FinOps practices can reduce cloud spend by 30%.",
    tags: ["FinOps", "CloudOps"],
    audience: "Finance, Ops Leads",
    duration: "30 min",
    link: "/talks/financial-impact-cloud-native"
  },
  {
    title: "GenAI: The New Team Member",
    description: "Operationalizing LLMs within your SRE workflows.",
    tags: ["GenAI", "AIOps"],
    audience: "Developers, SREs",
    duration: "60 min",
    link: "/talks/genai-new-team-member"
  },
  {
    title: "Cultural Transformation in DevOps",
    description: "Moving beyond tools to address the human factor in technical change.",
    tags: ["Culture", "Management"],
    audience: "Leaders, HR",
    duration: "45 min",
    link: "/talks/cultural-transformation-devops"
  },
  {
    title: "Zero Trust Security for Cloud Native",
    description: "Implementing strict identity and network policies in K8s environments.",
    tags: ["SecOps", "Kubernetes"],
    audience: "Security Engineers",
    duration: "50 min",
    link: "/talks/zero-trust-cloud-native"
  },
  {
    title: "GenAI in Enterprise Operations: Patterns That Actually Work",
    description: "Five GenAI operational patterns proven at enterprise scale — with architecture, failure modes, and real cost-per-call estimates.",
    tags: ["GenAI", "AIOps", "LLM", "Platform Engineering", "SecOps"],
    audience: "Engineering Managers, SREs, Platform Engineers",
    duration: "45 min",
    level: "Intermediate–Advanced",
    link: "/talks/genai-enterprise-operations-patterns"
  },
  {
    title: "Cloud Financial Intelligence: What FinOps Practitioners Get Wrong",
    description: "An honest post-mortem of the five FinOps failure modes that kill momentum after the first savings win.",
    tags: ["FinOps", "Cloud Cost Optimisation", "Cloud Governance", "FinOps Foundation", "Azure", "GCP"],
    audience: "FinOps Practitioners, Engineering Managers, Finance Leads",
    duration: "40 min",
    level: "Intermediate",
    link: "/talks/cloud-financial-intelligence"
  },
  {
    title: "Achieving Enterprise-wide Agility: Beyond the Technology Stack",
    description: "What actually drives enterprise agility adoption — the technical, process, and cultural layers that must align.",
    tags: ["Enterprise Agility", "Transformation", "DevOps", "Organisational Design", "Leadership"],
    audience: "Engineering Directors, Transformation Leads",
    duration: "45 min",
    level: "Intermediate",
    link: "/talks/enterprise-wide-agility"
  },
  {
    title: "Infrastructure as Code with Azure Pipelines: Terraform + SaltStack in Production",
    description: "A hands-on workshop on the exact Terraform + SaltStack stack delivered in production at Pune DevCon 2019.",
    tags: ["IaC", "Terraform", "Azure DevOps", "Azure Pipelines", "SaltStack", "DevOps"],
    audience: "DevOps Engineers, Platform Engineers, Cloud Architects",
    duration: "75 min",
    level: "Intermediate–Advanced",
    link: "/talks/iac-azure-pipelines-terraform-saltstack"
  },
  {
    title: "From DevOps to CognitiveOps: The Next Five Years",
    description: "The CognitiveOps Model — a four-layer maturity framework from manual operations to AI-autonomous engineering.",
    tags: ["DevOps", "GenAI", "AIOps", "Platform Engineering", "Transformation"],
    audience: "Engineering Leaders, Architects, CTOs",
    duration: "40 min",
    level: "Intermediate–Advanced",
    link: "/talks/devops-to-cognitiveops"
  },
  {
    title: "The 7 Cs of DevOps: A Framework That Actually Sticks",
    description: "A 7-part DevOps framework that maps directly to daily engineering work — with real pipeline examples and honest benchmarks.",
    tags: ["DevOps", "CI/CD", "Engineering Practices", "Platform Engineering"],
    audience: "DevOps Practitioners, Engineering Managers",
    duration: "50 min",
    level: "Intermediate",
    link: "/talks/7cs-of-devops"
  },
  {
    title: "Seven Habits of Highly Effective DevOps Teams",
    description: "The seven behavioural habits that consistently separate teams that ship reliably from those perpetually firefighting.",
    tags: ["DevOps", "Engineering Culture", "Team Effectiveness", "Leadership"],
    audience: "Engineering Managers, Team Leads",
    duration: "40 min",
    level: "All levels",
    link: "/talks/seven-habits-devops-teams"
  }
];

export const FEATURED_ARTICLES: ArticleProps[] = [
  {
    title: "Cognitive DevSecOps: The Next Frontier",
    summary: "How Generative AI is transforming traditional DevSecOps into an intelligent, self-healing ecosystem.",
    tag: "GenAI",
    link: "/secops/cognitive-devsecops",
    image: "1550751827-4bd374c3f58b"
  },
  {
    title: "Fun with DevOps: Gamifying the Pipeline",
    summary: "How to increase team engagement and reduce build failures using the principles of game design — leaderboards, streaks, and fast feedback loops.",
    tag: "DevOps",
    link: "/articles/gamifying-devops-pipeline",
    image: "1555949963-ff9fe0c870eb"
  },
  {
    title: "SecOps: Bridging the Gap",
    summary: "Practical steps to align your security team with your agile delivery cycle — closing the timing, language, and tooling gaps that create risk.",
    tag: "SecOps",
    link: "/articles/secops-bridging-the-gap",
    image: "1551288049-bebda4e38f71"
  },
  {
    title: "Becoming a FinOps Certified Practitioner",
    summary: "A practitioner's 8-week study guide and real-world advice for passing the FOCP exam — from someone who has done it.",
    tag: "FinOps",
    link: "/articles/finops-certified-practitioner",
    image: "1554224155-6726b3ff858f"
  },
  {
    title: "How to Run a Blameless Incident Review That Actually Prevents the Next Outage",
    summary: "A five-step method for turning outages into lasting improvements, with an agenda you can use at your next review.",
    tag: "DevOps",
    link: "/articles/blameless-incident-review",
    image: "1558494949-ef010cbdcc31"
  },
  {
    title: "Making Better Architecture Decisions, and Writing Them Down",
    summary: "A practical method for framing, comparing and recording architecture decisions, with a ready-to-use ADR template.",
    tag: "Architecture",
    link: "/articles/architecture-decision-records",
    image: "1454165804606-c3d57bc86b40"
  },
  {
    title: "Building a Platform Strategy Developers Actually Want to Use",
    summary: "How to choose what your internal platform should do first, decide what to build or buy, and show it is working.",
    tag: "DevOps",
    link: "/articles/platform-engineering-strategy",
    image: "1551434678-e076c223a692"
  },
  {
    title: "Better Technical Reviews and Meetings: Decide More, Debate Less",
    summary: "A simple structure for design reviews, architecture boards and adoption decisions that ends with a decision, not another meeting.",
    tag: "Leadership",
    link: "/articles/better-technical-reviews-and-meetings",
    image: "1517245386807-bb43f82c33c4"
  },
  {
    title: "The Monthly FinOps Cost Review: Turning Cloud Bills Into Better Decisions",
    summary: "A 45-minute monthly review that explains what changed, ties cost to value and produces a few owned actions.",
    tag: "FinOps",
    link: "/articles/monthly-finops-cost-review",
    image: "1460925895917-afdab827c52f"
  },
  {
    title: "How to Choose AI Use Cases That Make It to Production",
    summary: "A five-step method for picking the AI ideas worth building, measuring them properly and stopping the rest early.",
    tag: "GenAI",
    link: "/articles/choosing-ai-use-cases",
    image: "1677442136019-21780ecad995"
  },
  {
    title: "The Quarterly Team Health Check: A Simple Way to See How Your Team Is Really Doing",
    summary: "How to run an honest team health check, read the patterns and choose one or two improvements that stick.",
    tag: "Leadership",
    link: "/articles/team-health-check",
    image: "1522071820081-009f0129c71c"
  },
  {
    title: "From DevOps to CognitiveOps: What Changes, Really?",
    summary: "DevOps automated the work. CognitiveOps adds judgement to it. What actually changes for people, process and tooling as a team moves through the four layers.",
    tag: "DevOps",
    link: "/articles/devops-to-cognitiveops",
    image: "1451187580459-43490279c0fa"
  },
  {
    title: "Self-Healing Pipelines: Let the Agent Fix the Build, Not Ship It",
    summary: "When CI fails, an AI agent can diagnose the cause, propose a fix and re-run the build. How to design that loop so it saves hours without quietly lowering the bar.",
    tag: "DevOps",
    link: "/articles/self-healing-pipelines"
  },
  {
    title: "Cognitive DevSecOps: Security That Reasons, Not Just Scans",
    summary: "Scanners find patterns. The flaws that hurt you are usually about intent. How AI adds reasoning to the security pipeline, and the guardrails that keep people in charge of risk.",
    tag: "SecOps",
    link: "/articles/cognitive-devsecops-security-that-reasons"
  },
  {
    title: "Why Most FinOps Efforts Fail After the First Savings Win",
    summary: "The first round of cloud savings is the easy part. What happens in the six months after it decides whether FinOps becomes a practice or a one-off project.",
    tag: "FinOps",
    link: "/articles/finops-after-first-savings-win"
  },
  {
    title: "How to Measure DevOps Maturity Without Gaming the Metrics",
    summary: "Every delivery metric can be gamed, and most eventually are. How to measure DevOps maturity so the numbers keep telling you the truth.",
    tag: "DevOps",
    link: "/articles/measure-devops-maturity-without-gaming"
  },
  {
    title: "What Enterprise Teams Get Wrong About GenAI in Operations",
    summary: "Most GenAI pilots in operations work in the demo and stall before production. The reasons are rarely the model. Five mistakes, and what the teams that get through do differently.",
    tag: "GenAI",
    link: "/articles/genai-in-operations-mistakes"
  },
  {
    title: "The Autonomy Slider: How Much Should Your Coding Agent Decide?",
    summary: "Coding agents can now do anything from finishing a line to shipping a feature. The real question is how far to slide autonomy for each kind of work, and what evidence should move it.",
    tag: "GenAI",
    link: "/articles/autonomy-slider-coding-agents"
  },
  {
    title: "Your Layer Is Not Where You Think It Is: 5 CognitiveOps Misdiagnoses",
    summary: "Most teams place themselves a layer higher than they are, or a layer lower in the one place that matters. Five common misreadings of CognitiveOps maturity, and how to get an honest answer.",
    tag: "DevOps",
    link: "/articles/cognitiveops-layer-misdiagnoses"
  },
  {
    title: "The Hidden Cost of “Good Enough” Cloud Architecture",
    summary: "Shortcuts in cloud architecture rarely fail on day one. They fail a year later, as cost, outages and changes nobody dares to make. How to tell a sensible shortcut from an expensive one.",
    tag: "Architecture",
    link: "/articles/hidden-cost-good-enough-cloud-architecture"
  },
  {
    title: "Threat Modelling in a Sprint: STRIDE Without the Ceremony",
    summary: "Threat modelling does not need a workshop, a specialist or a week. A one-hour version that fits inside a normal sprint, and still finds the flaws that matter.",
    tag: "SecOps",
    link: "/articles/threat-modelling-in-a-sprint"
  },
  {
    title: "LLMOps in Practice: Versioning, Evaluating and Rolling Back Models",
    summary: "An LLM feature can get worse without a single line of your code changing. How to version, evaluate and roll back the parts of an AI system that traditional release practice does not cover.",
    tag: "GenAI",
    link: "/articles/llmops-in-practice"
  },
  {
    title: "Unit Economics for Engineers: Picking the One Cost Metric That Matters",
    summary: "Total cloud spend tells you almost nothing about whether engineering is efficient. One well-chosen unit cost does. How to pick it, calculate it and use it to make better decisions.",
    tag: "FinOps",
    link: "/articles/unit-economics-for-engineers"
  }
];

export const SPEAKING_APPEARANCES: SpeakingAppearance[] = [
  {
    event: 'Software Engineering Bootcamp',
    topic: 'Agile, DevOps, Architecture & Coding Practices',
    year: '2024',
    location: 'Pune, India',
    type: 'Workshop',
    photoUrl: '/assets/img/gallery/Software-Engineering-Bootcamp-Pune-1.jpeg',
  },
  {
    event: 'SLB Cloud Computing SIG',
    topic: 'GenAI Adoption in Enterprise Engineering',
    year: '2022–2023',
    location: 'Pune, India (Internal Webinar Series)',
    type: 'Webinar',
  },
  {
    event: 'SLB Cloud Computing SIG',
    topic: 'Cloud Cost Optimisation & FinOps Practices',
    year: '2022–2023',
    location: 'Pune, India (Internal Webinar Series)',
    type: 'Webinar',
  },
  {
    event: 'FinOps Foundation Community',
    topic: 'Cloud Financial Management & Tagging Strategy',
    year: '2022–2025',
    location: 'Virtual (FinOps Foundation)',
    type: 'Webinar',
  },
  {
    event: 'SLB Open Source SIG',
    topic: 'Open Source Standards & Community-Led Innovation',
    year: '2021',
    location: 'Pune, India (Internal Webinar Series)',
    type: 'Webinar',
  },
  {
    event: 'SLB Internal Training',
    topic: 'Testing in DevOps Teams',
    year: 'Nov 2019',
    location: 'SLB, Pune, India',
    type: 'Internal',
    audience: '15 attendees',
  },
  {
    event: 'PUNKS-2019 — SLB Knowledge Sharing',
    topic: 'Seven Habits of Highly Effective DevOps Teams',
    year: 'Dec 2019',
    location: 'SLB, Pune, India',
    type: 'Internal',
    photoUrl: '/assets/img/gallery/Session-7-habits-of-highly-effective-devops-teams.jpg',
  },
  {
    event: 'Pune DevCon 2019',
    topic: 'Automating Infrastructure (as Code) with Azure Pipelines — Terraform & SaltStack',
    year: 'Dec 2019',
    location: 'MCCIA Trade Towers, Pune, India',
    type: 'Conference',
    photoUrl: '/assets/img/gallery/Session-DevCon-2019.jpg',
    flyerUrl: '/assets/img/gallery/DevCon.jpg',
  },
  {
    event: 'Accenture Internal Training',
    topic: 'Apigee Advanced Training',
    year: 'Sep 2019',
    location: 'Accenture, Hyderabad, India',
    type: 'Internal',
    audience: '15 attendees',
  },
  {
    event: 'Accenture Internal Training',
    topic: 'Apigee Overview',
    year: 'Jul 2019',
    location: 'Accenture, Hyderabad, India',
    type: 'Internal',
    audience: '20 attendees',
  },
  {
    event: 'Global Azure Bootcamp 2019',
    topic: 'Creating Trust Economies using Blockchain Apps on Azure',
    year: 'Apr 2019',
    location: 'MCCIA Trade Tower, Pune, India (Pune User Group)',
    type: 'Conference',
    photoUrl: '/assets/img/gallery/Session-Global-Azure-Bootcamp-2019.jpg',
    flyerUrl: '/assets/img/gallery/GAB2019.jpg',
  },
  {
    event: 'APGI 2019 Conference',
    topic: 'Achieving Enterprise-wide Agility using Technology Stack',
    year: 'Apr 2019',
    location: 'Four Points by Sheraton, Pune, India',
    type: 'Conference',
    photoUrl: '/assets/img/gallery/Session-APGI-2019.jpg',
    flyerUrl: '/assets/img/gallery/APGI-2019.jpg',
  },
  {
    event: 'SRE Book Club',
    topic: 'Chapter 5 — Alerting on SLOs',
    year: 'Mar 2019',
    location: 'SLB, Pune, India',
    type: 'Internal',
    audience: '10 attendees',
  },
  {
    event: 'PUNKS-2019 — SLB Knowledge Sharing',
    topic: 'How to Build Trust Economies? (DLTs, DApps and Smart Contracts)',
    year: 'Feb 2019',
    location: 'SLB, Pune, India',
    type: 'Internal',
  },
  {
    event: 'SLB Internal Training',
    topic: 'VSTS Overview (2 sessions)',
    year: 'Feb 2019',
    location: 'SLB, Pune, India',
    type: 'Internal',
    audience: '20 attendees per session',
  },
  {
    event: 'SLB Internal — Scrum 101',
    topic: 'VSTS 101 (3 sessions)',
    year: 'Feb 2019',
    location: 'SLB, Pune, India',
    type: 'Internal',
    audience: '16 attendees per session',
  },
  {
    event: 'Microsoft DevCon Pune',
    topic: 'DevOps @ Microsoft — Tools & Practices',
    year: '2019',
    location: 'Pune, India',
    type: 'Conference',
    photoUrl: '/assets/img/gallery/Microsoft-DevCon-Pune.jpg',
  },
  {
    event: 'KPI Workshop',
    topic: 'Functional, Non-functional & Process KPIs',
    year: 'Jan 2019',
    location: 'Pune, India',
    type: 'Workshop',
  },
  {
    event: 'SLB Internal Training',
    topic: 'VSTS Overview',
    year: 'Jan 2019',
    location: 'SLB, Abu Dhabi, UAE',
    type: 'Internal',
    audience: '10 attendees',
  },
  {
    event: 'Project Advent — Super User Training',
    topic: 'VSTS for Project Advent Super Users',
    year: 'Nov 2018',
    location: 'Pune, India',
    type: 'Internal',
    audience: '20 attendees',
  },
  {
    event: 'SLB Internal Training',
    topic: 'Test Lifecycle Management using Azure DevOps',
    year: 'Oct 2018',
    location: 'Pune, India',
    type: 'Internal',
    audience: '10 attendees',
  },
  {
    event: 'Azure DevOps Essentials',
    topic: 'Azure DevOps Essentials — Boards, Repos, Pipelines & Test Plans',
    year: '2018',
    location: 'Pune, India',
    type: 'Internal',
    photoUrl: '/assets/img/gallery/Session-Azure-DevOps-Essentials.jpg',
  },
  {
    event: 'Blockchain Essentials',
    topic: 'Blockchain Fundamentals, Smart Contracts & DApps',
    year: '2018',
    location: 'Pune, India',
    type: 'Internal',
    photoUrl: '/assets/img/gallery/Session-Blockchain essentials.jpg',
  },
  {
    event: 'The 7 Cs of DevOps',
    topic: 'The 7 Cs — Continuous Integration, Delivery, Deployment, Quality, Compliance, Monitoring & Feedback',
    year: '2018',
    location: 'Pune, India',
    type: 'Internal',
    photoUrl: '/assets/img/gallery/Session-The journey of 7-Cs.jpg',
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1,  title: 'Software Engineering Bootcamp',           location: 'Pune, India',                src: '/assets/img/gallery/Software-Engineering-Bootcamp-Pune-1.jpeg' },
  { id: 2,  title: 'Software Engineering Bootcamp',           location: 'Pune, India',                src: '/assets/img/gallery/Software-Engineering-Bootcamp-Pune-2.jpeg' },
  { id: 3,  title: 'Software Engineering Bootcamp',           location: 'Pune, India',                src: '/assets/img/gallery/Software-Engineering-Bootcamp-Pune-3.jpeg' },
  { id: 4,  title: 'APGI 2019 Conference',                    location: 'Pune, India',                src: '/assets/img/gallery/Session-APGI-2019.jpg' },
  { id: 5,  title: 'Global Azure Bootcamp 2019',              location: 'Pune, India',                src: '/assets/img/gallery/Session-Global-Azure-Bootcamp-2019.jpg' },
  { id: 6,  title: 'Microsoft DevCon Pune',                   location: 'Pune, India',                src: '/assets/img/gallery/Microsoft-DevCon-Pune.jpg' },
  { id: 7,  title: '7 Habits of Effective DevOps Teams',      location: 'Pune, India',                src: '/assets/img/gallery/Session-7-habits-of-highly-effective-devops-teams.jpg' },
  { id: 8,  title: 'Pune DevCon 2019',                        location: 'Pune, India',                src: '/assets/img/gallery/Session-DevCon-2019.jpg' },
  { id: 9,  title: 'MBA Convocation, MDI Gurgaon',            location: 'Gurgaon, India',             src: '/assets/img/gallery/naval-convocation.jpg' },
  { id: 10, title: 'Software Engineering Bootcamp',           location: 'Pune, India',                src: '/assets/img/gallery/Software-Engineering-Bootcamp-Pune-4.jpeg' },
  { id: 11, title: 'Software Engineering Bootcamp',           location: 'Pune, India',                src: '/assets/img/gallery/Software-Engineering-Bootcamp-Pune-5.jpeg' },
  { id: 12, title: 'APGI 2019 Conference',                    location: 'Pune, India',                src: '/assets/img/gallery/Session-APGI-2019-2.jpg' },
  { id: 13, title: 'APGI 2019 Conference',                    location: 'Pune, India',                src: '/assets/img/gallery/Session-APGI-2019-3.jpg' },
  { id: 14, title: 'APGI 2019 Conference',                    location: 'Pune, India',                src: '/assets/img/gallery/Session-APGI-Cnference-Achieving-Enterprise-wide-Aglity.jpg' },
  { id: 15, title: 'Global Azure Bootcamp 2019',              location: 'Pune, India',                src: '/assets/img/gallery/Session-Global-Azure-Bootcamp-2019-2.jpg' },
  { id: 16, title: 'Global Azure Bootcamp 2019',              location: 'Pune, India',                src: '/assets/img/gallery/Session-Global-Azure-Bootcamp-2019-3.jpg' },
  { id: 17, title: 'Global Azure Bootcamp 2019',              location: 'Pune, India',                src: '/assets/img/gallery/Session-Global-Azure-Bootcamp-4.jpg' },
  { id: 18, title: 'Global Azure Bootcamp 2019',              location: 'Pune, India',                src: '/assets/img/gallery/Session-Global-Azure-Bootcamp-2019-5.jpg' },
  { id: 19, title: 'Pune DevCon 2019',                        location: 'Pune, India',                src: '/assets/img/gallery/Session-DevCon-2019-2.jpg' },
  { id: 20, title: 'Azure DevOps Essentials',                 location: 'Pune, India',                src: '/assets/img/gallery/Session-Azure-DevOps-Essentials.jpg' },
  { id: 21, title: 'Blockchain Essentials',                   location: 'Pune, India',                src: '/assets/img/gallery/Session-Blockchain essentials.jpg' },
  { id: 22, title: 'The 7 Cs of DevOps',                      location: 'Pune, India',                src: '/assets/img/gallery/Session-The journey of 7-Cs.jpg' },
  { id: 23, title: 'The 7 Cs of DevOps',                      location: 'Pune, India',                src: '/assets/img/gallery/Session-The journey of 7-Cs-2.jpg' },
  { id: 24, title: 'The 7 Cs of DevOps',                      location: 'Pune, India',                src: '/assets/img/gallery/Session-The journey of 7-Cs-3.jpg' },
  { id: 25, title: '7 Habits of Effective DevOps Teams',      location: 'Pune, India',                src: '/assets/img/gallery/naval-seven-habits-session.webp' },
  { id: 26, title: 'Cloud FinOps with Azure, Global Azure 2023', location: 'Pune User Group, Pune, India', src: '/assets/img/gallery/cloud-finops-with-azure-talk.webp' },
];

export const FINOPS_DATA: FinOpsChartData[] = [
  { name: 'Q1', cost: 12000, savings: 2000 },
  { name: 'Q2', cost: 11500, savings: 3500 },
  { name: 'Q3', cost: 9800, savings: 5200 },
  { name: 'Q4', cost: 8500, savings: 6500 },
];

export const PROJECTS: ProjectProps[] = [
  {
    title: "Tackl",
    description: "Smarter task management, built for focus. Matrix-style prioritization, Google Calendar & Tasks sync, and Firebase-backed multi-device sync — deployed on Google Cloud Run.",
    technologies: ["Firebase", "Firestore", "Node.js", "Express", "Google Cloud Run"],
    image: "/assets/img/gallery/Tackl.png",
    liveUrl: "https://tackl.nthakur.com",
  },
  {
    title: "BookEx",
    description: "A community-driven book exchange platform built for parents, by parents in Pune. Enables families to share, lend, and discover books for children — reducing waste, cutting costs, and building neighbourhood community around reading.",
    technologies: ["React", "Node.js", "MongoDB", "Firebase"],
    image: "/assets/img/gallery/bookex.png",
    liveUrl: "https://bookex.nthakur.com",
  },
  {
    title: "TrueNorth",
    description: "Enterprise-grade OKR management platform — the world's best OKR solution. Features full OKR hierarchy across all organisational levels, real-time progress analytics & forecasting, and cascading alignment with full dependency mapping. Built to move everyone in one direction.",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "REST APIs", "Analytics"],
    image: "/assets/img/gallery/TrueNorth.png",
    liveUrl: "https://truenorth.nthakur.com",
  },
  {
    title: "GaadiGanit",
    description: "What does a car, truck or bus really cost to own in India? Enter a price, distance and years to get the full cost of ownership: loan, fuel, insurance, service, tyres and resale. Compare vehicles, try what-ifs, and see ROI for commercial vehicles. Works offline, in English and Hindi.",
    technologies: ["React", "TypeScript", "PWA", "Vite", "Tailwind", "Google Cloud Run"],
    image: "/assets/img/gallery/GaadiGanit.svg",
    liveUrl: "https://gg.nthakur.com",
  },
  {
    title: "90 Days Of DevOps",
    description: "A structured 90-day learning journey covering the entire DevOps landscape, from Linux fundamentals to advanced Kubernetes and CloudOps.",
    technologies: ["Linux", "Docker", "Kubernetes", "Terraform", "CI/CD"],
    githubUrl: "https://github.com/thakurnaval/NT-90DaysOfDevOps"
  },
  {
    title: "30 Days Of FinOps",
    description: "A deep dive into Cloud Financial Management (FinOps). Documenting strategies for cloud cost optimization and visibility.",
    technologies: ["Azure", "AWS", "GCP", "FinOps Framework"],
    githubUrl: "https://github.com/thakurnaval/NT-30DaysOfFinOps"
  }
];
