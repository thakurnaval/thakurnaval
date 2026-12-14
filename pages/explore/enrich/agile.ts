/**
 * Ready-reckoner content for Agile & Lean models.
 * Examples are illustrative; any numbers in figures are made up to show the shape of the idea.
 */
import type { ModelDetail } from '../modelDetails';
import type { FigureSpec } from '../modelFigures';

export const DETAILS: Record<string, Partial<ModelDetail>> = {
  'the-agile-manifesto': {
    benefits: [
      'Gives teams a shared set of values to test practices against.',
      'Reminds everyone that frameworks are means, not ends.',
      'Short enough to remember and discuss in any retrospective.',
    ],
    howTo: [
      'Read the four values and twelve principles together as a team.',
      'For each value, ask where your current process leans towards the right-hand side.',
      'Pick one practice that contradicts a value, such as documents nobody reads or contracts that block change.',
      'Change it, and check after a few sprints whether delivery and collaboration improved.',
    ],
    howToRead: [
      'The items on the right still have value. The manifesto says to value the items on the left more, not to drop the right.',
    ],
    tips: [
      'When a ceremony feels pointless, ask which value it serves. If none, change or drop it.',
    ],
  },
  'scrum': {
    benefits: [
      'A regular rhythm of planning, delivery and reflection.',
      'Clear accountability for what gets built (Product Owner) and how the team works (Scrum Master).',
      'Frequent, inspectable increments that reduce the risk of building the wrong thing.',
    ],
    howToRead: [
      'The sprint is the container. Every event inside it exists to inspect and adapt: the plan (Planning), progress (Daily Scrum), the product (Review) and the way of working (Retrospective).',
    ],
    variations: [
      ['Scrumban', 'Keeps Scrum’s cadence and adds Kanban’s WIP limits.'],
      ['Scaled Scrum', 'Nexus, LeSS and Scrum@Scale coordinate many teams on one product.'],
    ],
    tips: [
      'Keep the Daily Scrum to 15 minutes, focused on the sprint goal, not individual status.',
      'If the review has no users or stakeholders in it, fix that first.',
    ],
  },
  'extreme-programming': {
    benefits: [
      'Keeps the cost of change low as the system grows.',
      'Catches defects within minutes rather than weeks.',
      'Spreads knowledge of the code across the team.',
    ],
    howTo: [
      'Start with continuous integration: merge to main at least daily, with a fast automated build.',
      'Write tests first for new behaviour (test-driven development).',
      'Pair or mob on complex or risky work.',
      'Refactor continuously; keep the design as simple as today’s needs allow.',
      'Release in small increments, as often as the business can absorb.',
    ],
    howToRead: [
      'XP is a set of nested feedback loops: the inner ones (tests, pairing) give feedback in seconds or minutes; the outer ones (releases, planning) in days or weeks.',
    ],
    tips: [
      'Adopt practices one at a time and measure their effect, rather than all at once.',
    ],
  },
  'kanban': {
    benefits: [
      'Makes work and bottlenecks visible to everyone.',
      'Shortens lead time by limiting work in progress.',
      'Works for planned and interrupt-driven work alike.',
    ],
    howToRead: [
      'Read the board right to left: finish work before starting new work. A column at its WIP limit is a signal to help downstream, not to start something new.',
      'Little’s law: average lead time = work in progress ÷ throughput. Less WIP means shorter lead time.',
    ],
    variations: [
      ['Personal Kanban', 'Two rules for one person: visualise your work and limit your WIP.'],
      ['Portfolio Kanban', 'The same method applied to epics or initiatives.'],
    ],
    tips: [
      'Start with WIP limits slightly below current WIP, and lower them as flow improves.',
      'Add a "blocked" marker and review blocked items first at stand-up.',
    ],
  },
  'scrumban': {
    benefits: [
      'Keeps regular planning and reflection while handling unplanned work.',
      'WIP limits stop the sprint from becoming a dumping ground.',
      'A gentle step from Scrum towards flow.',
    ],
    howTo: [
      'Keep the sprint cadence for planning, review and retrospective.',
      'Visualise work on a board with WIP limits per column.',
      'Pull new work when capacity frees up, not only at sprint start.',
      'Plan on demand: replenish the "ready" column when it drops below a threshold.',
      'Track lead time and throughput alongside sprint goals.',
    ],
    tips: [
      'Reserve a lane for interrupts, with its own WIP limit.',
    ],
  },
  'lean-software-development': {
    benefits: [
      'Focuses improvement on the whole flow, not individual steps.',
      'Gives practical principles that apply beyond any framework.',
      'Connects software delivery to proven Lean thinking.',
    ],
    howToRead: [
      'The seven principles work together. Eliminating waste and delivering fast depend on building quality in; deferring commitment depends on creating knowledge quickly.',
    ],
    tips: [
      'Pick one principle per quarter and find one concrete practice to improve.',
    ],
  },
  'safe': {
    benefits: [
      'Gives large organisations a shared structure for planning across many teams.',
      'PI Planning aligns dozens of teams on dependencies and goals.',
      'Connects strategy and funding to team-level delivery.',
    ],
    howTo: [
      'Identify the value streams and the teams that serve each.',
      'Form Agile Release Trains of 50–125 people around those value streams.',
      'Run PI Planning every 8–12 weeks with everyone on the train.',
      'Track dependencies and risks on a programme board.',
      'Hold an Inspect and Adapt workshop at the end of each PI.',
    ],
    howToRead: [
      'The layers stack up from teams to the portfolio. Most organisations only need the lower layers.',
    ],
    tips: [
      'Start with one train and the minimum configuration (Essential SAFe).',
    ],
  },
  'lean-portfolio-management': {
    benefits: [
      'Funds stable value streams instead of short projects.',
      'Makes investment decisions visible and comparable.',
      'Lets the portfolio change direction without stopping teams.',
    ],
    howTo: [
      'Define the value streams and give each a budget.',
      'Write large initiatives as epic hypotheses with a lean business case.',
      'Move epics through a Portfolio Kanban with WIP limits.',
      'Review the budgets and the Kanban regularly, using outcomes, not activity.',
    ],
    tips: [
      'Kill epics whose hypothesis fails early; that is the system working.',
    ],
  },
  'less': {
    benefits: [
      'Keeps the whole product in view with one backlog.',
      'Avoids layers of coordination roles.',
      'Pushes teams to become cross-functional feature teams.',
    ],
    howTo: [
      'Define the product broadly, from the customer’s point of view.',
      'Create one Product Backlog with one Product Owner.',
      'Organise feature teams that can deliver end to end.',
      'Run one shared sprint: joint planning, review and an overall retrospective.',
      'Coordinate by talking directly between teams rather than through managers.',
    ],
    tips: [
      'If teams can’t deliver end to end, fix the team structure before scaling.',
    ],
  },
  'nexus': {
    benefits: [
      'Adds the minimum structure needed for 3–9 Scrum teams.',
      'Makes integration someone’s explicit job.',
      'Keeps a single increment and backlog.',
    ],
    howTo: [
      'Keep one Product Backlog and one Product Owner.',
      'Form a Nexus Integration Team to own integration.',
      'Run Nexus Sprint Planning, a Nexus Daily Scrum and a Nexus Sprint Review.',
      'Refine the backlog to make cross-team dependencies visible.',
      'Deliver one integrated increment each sprint.',
    ],
    tips: [
      'Integrate continuously; an integration day at the end of the sprint is too late.',
    ],
  },
  'scrum-scale': {
    benefits: [
      'Scales Scrum without a heavy framework.',
      'Connects teams to leadership through a clear chain.',
      'Separates what to build (Product Owner cycle) from how (Scrum Master cycle).',
    ],
    howTo: [
      'Group 4–5 teams into a Scrum of Scrums with a Scrum of Scrums Master.',
      'Group Scrums of Scrums as needed into larger units.',
      'Create an Executive Action Team to remove impediments the teams can’t.',
      'Create an Executive MetaScrum to set priorities across the organisation.',
    ],
    tips: [
      'Keep each level small: five or so groups per level.',
    ],
  },
  'disciplined-agile': {
    benefits: [
      'Helps teams choose practices based on context, not dogma.',
      'Offers options from many frameworks in one place.',
      'Supports gradual improvement of the way of working.',
    ],
    howTo: [
      'Describe your context: team size, domain, compliance, distribution.',
      'Choose a lifecycle that fits: agile, lean, continuous delivery, exploratory or programme.',
      'Use the goal diagrams to pick practices for each process goal.',
      'Experiment, measure and adjust.',
    ],
    tips: [
      'Use the toolkit as a menu, not a manual.',
    ],
  },
  'dsdm-agilepm': {
    benefits: [
      'Delivers on time by flexing scope rather than deadlines.',
      'MoSCoW gives a clear, shared language for priorities.',
      'Fits organisations that expect project governance.',
    ],
    howTo: [
      'Fix the time, cost and quality for the project.',
      'Prioritise requirements with MoSCoW: Must, Should, Could, Won’t have this time.',
      'Keep Musts to about 60% of the effort, so there is contingency.',
      'Deliver in timeboxes; drop Coulds and then Shoulds if time runs short.',
    ],
    howToRead: [
      'If Musts take up all the effort, there is no room for surprises. The Shoulds and Coulds are the contingency.',
    ],
    tips: [
      'Challenge every Must: "what happens if we deliver without it?"',
    ],
  },
  'feature-driven-development': {
    benefits: [
      'Tracks progress in features the customer cares about.',
      'Scales to larger teams through class ownership.',
      'Gives a clear domain model up front.',
    ],
    howTo: [
      'Develop an overall domain model with domain experts.',
      'Build a list of small, client-valued features ("calculate the total of a sale").',
      'Plan by feature, assigning feature sets to chief programmers.',
      'Design and build each feature in short iterations, with inspections.',
    ],
    tips: [
      'Keep features small enough to finish in two weeks or less.',
    ],
  },
  'crystal': {
    benefits: [
      'Matches the amount of process to team size and risk.',
      'Puts people and communication first.',
      'Light enough for small teams.',
    ],
    howTo: [
      'Size the team and judge how critical the system is: comfort, money or life.',
      'Pick the matching Crystal method.',
      'Deliver frequently, reflect often and keep communication close.',
      'Add process only as size and criticality grow.',
    ],
    tips: [
      'For a small co-located team, Crystal Clear is mostly good habits, not ceremony.',
    ],
  },
  '5s': {
    benefits: [
      'Makes it easy to find what you need.',
      'Removes clutter that causes mistakes.',
      'Builds habits that keep things tidy.',
    ],
    howTo: [
      'Sort: remove what isn’t needed (unused repos, dashboards, branches).',
      'Set in order: give everything a clear place and name.',
      'Shine: clean up regularly (flaky tests, warnings, stale tickets).',
      'Standardise: agree templates and conventions.',
      'Sustain: review regularly so it doesn’t slide back.',
    ],
    tips: [
      'Run a 5S day each quarter on your repositories and pipelines.',
    ],
  },
  'kaizen': {
    benefits: [
      'Improvements are small, cheap and low risk.',
      'Everyone contributes, not just managers.',
      'Gains compound over time.',
    ],
    howToRead: [
      'Many small steps add up steadily. A big transformation often starts later, jumps, then slips back as people revert.',
    ],
    variations: [
      ['Kaizen event', 'A focused few days to improve one process.'],
      ['Improvement kata', 'Toyota’s routine of target condition, experiment and reflect.'],
    ],
    tips: [
      'Track improvements made, not just ideas raised.',
    ],
  },
  'muda': {
    benefits: [
      'Gives names to waste so teams can see it.',
      'Points to improvements that cost little.',
      'Focuses attention on flow, not busyness.',
    ],
    howTo: [
      'Walk through how work flows from idea to production.',
      'For each step, look for the eight wastes.',
      'Estimate the cost of the biggest ones.',
      'Remove one waste at a time, and measure the effect.',
    ],
    howToRead: [
      'Each manufacturing waste has a software equivalent. Waiting and partially done work are usually the biggest.',
    ],
    tips: [
      'Ask "what is waiting here, and why?"',
    ],
  },
  'gemba': {
    benefits: [
      'Shows what really happens, not what reports say.',
      'Builds trust with the people doing the work.',
      'Finds problems that dashboards miss.',
    ],
    howTo: [
      'Go where the work happens: pair with an engineer, sit in on-call, watch a deploy.',
      'Observe and ask questions; don’t fix or judge on the spot.',
      'Note the friction, workarounds and waits.',
      'Follow up with the team on what to improve.',
    ],
    tips: [
      'For leaders, a regular gemba walk is worth more than another status meeting.',
    ],
  },
  'value-stream-mapping': {
    benefits: [
      'Shows where lead time really goes.',
      'Makes waiting visible, which is usually the biggest waste.',
      'Gives a baseline to measure improvements.',
    ],
    howToRead: [
      'Flow efficiency = work time ÷ lead time. In most software teams it is below 15%: work spends far longer waiting than being worked on.',
    ],
    variations: [
      ['Future-state map', 'Draw how the flow should look after improvements.'],
      ['Value stream management', 'Tools that measure the flow continuously.'],
    ],
    tips: [
      'Map with the people who do the work, not from a process document.',
    ],
  },
  'theory-of-constraints': {
    benefits: [
      'Focuses improvement on the one place that limits output.',
      'Avoids wasted effort on non-constraints.',
      'Gives a repeatable cycle of improvement.',
    ],
    howToRead: [
      'The step with the lowest capacity sets the pace for the whole flow. Improving any other step only builds a bigger queue in front of the constraint.',
    ],
    variations: [
      ['Drum-buffer-rope', 'Set the pace by the constraint, keep a buffer before it, and limit release of new work.'],
      ['Critical chain', 'Applies the theory to project scheduling.'],
    ],
    tips: [
      'Look for the longest queue; the constraint is usually just after it.',
    ],
  },
  'ikigai': {
    benefits: [
      'Helps find work that is meaningful and sustainable.',
      'Reveals what is missing when work feels empty.',
      'A useful frame for career conversations.',
    ],
    howTo: [
      'List what you love doing.',
      'List what you are good at.',
      'List what the world, or your organisation, needs.',
      'List what you can be paid for.',
      'Look for work that appears on all four lists, and move towards it.',
    ],
    howToRead: [
      'Missing one circle leaves something out: love without pay is a hobby, pay without love feels empty.',
    ],
    tips: [
      'Use it in one-to-ones to shape growth plans.',
    ],
  },
};

export const FIGURES: Record<string, FigureSpec[]> = {
  'the-agile-manifesto': [{
    kind: 'compare', label: 'The four values of the Agile Manifesto',
    caption: 'The four values of the Agile Manifesto (2001): the items on the left are valued more.',
    left: { title: 'We value more…', items: ['Individuals and interactions', 'Working software', 'Customer collaboration', 'Responding to change'] },
    right: { title: '…than', items: ['Processes and tools', 'Comprehensive documentation', 'Contract negotiation', 'Following a plan'] },
    better: 'left',
  }],
  'scrum': [{
    kind: 'cycle', label: 'The Scrum events in one sprint',
    caption: 'The Scrum events. Each sprint ends with a usable increment.',
    steps: [
      { title: 'Sprint Planning', text: 'Agree the sprint goal' },
      { title: 'Daily Scrum', text: '15 minutes on progress to the goal' },
      { title: 'Sprint Review', text: 'Inspect the increment with users' },
      { title: 'Retrospective', text: 'Improve how the team works' },
    ],
    centre: 'Sprint: one month or less',
  }],
  'extreme-programming': [{
    kind: 'layers', label: 'XP feedback loops from seconds to months',
    caption: 'The nested feedback loops of Extreme Programming, from fastest to slowest.',
    layers: [
      { title: 'Seconds', text: 'Test-driven development' },
      { title: 'Minutes', text: 'Pair programming' },
      { title: 'Hours', text: 'Continuous integration' },
      { title: 'Days', text: 'Small releases, customer acceptance tests' },
      { title: 'Weeks to months', text: 'Iteration and release planning' },
    ],
  }],
  'kanban': [{
    kind: 'flow', label: 'A Kanban board with work-in-progress limits',
    caption: 'Illustrative Kanban board: work is pulled right when there is space under each WIP limit.',
    steps: [
      { title: 'Ready', text: 'WIP limit 5: ordered by priority' },
      { title: 'In progress', text: 'WIP limit 3' },
      { title: 'Review', text: 'WIP limit 2' },
      { title: 'Done', text: 'Lead time measured from Ready to here' },
    ],
  }],
  'scrumban': [{
    kind: 'venn', label: 'What Scrumban takes from Scrum and Kanban',
    caption: 'Scrumban combines Scrum’s cadence with Kanban’s flow.',
    sets: ['Scrum: planning, review, retro', 'Kanban: WIP limits, pull'],
    centre: 'Scrumban',
  }],
  'lean-software-development': [{
    kind: 'flow', label: 'The seven principles of Lean software development',
    caption: 'The seven principles (Poppendieck), with an illustrative practice for each.',
    steps: [
      { title: 'Eliminate waste', text: 'Cut work that waits or isn’t used' },
      { title: 'Build quality in', text: 'Automated tests, pairing' },
      { title: 'Create knowledge', text: 'Spikes, experiments, shared learning' },
      { title: 'Defer commitment', text: 'Decide at the last responsible moment' },
      { title: 'Deliver fast', text: 'Small batches, short lead times' },
      { title: 'Respect people', text: 'Teams decide how to do their work' },
      { title: 'Optimise the whole', text: 'Measure end to end, not by step' },
    ],
  }],
  'safe': [{
    kind: 'layers', label: 'The layers of SAFe',
    caption: 'The main configuration layers of SAFe, from portfolio down to teams.',
    layers: [
      { title: 'Portfolio', text: 'Strategy, value streams and Lean budgets' },
      { title: 'Large solution', text: 'Several trains building one large system' },
      { title: 'Agile Release Train', text: '50–125 people; PI Planning every 8–12 weeks' },
      { title: 'Teams', text: 'Scrum or Kanban teams of 5–11' },
    ],
  }],
  'lean-portfolio-management': [{
    kind: 'flow', label: 'The Portfolio Kanban for epics',
    caption: 'The states of a Portfolio Kanban; WIP limits keep the portfolio focused.',
    steps: [
      { title: 'Funnel', text: 'All new ideas' },
      { title: 'Reviewing', text: 'Epic hypothesis written' },
      { title: 'Analysing', text: 'Lean business case, MVP defined' },
      { title: 'Portfolio backlog', text: 'Approved, waiting for capacity' },
      { title: 'Implementing', text: 'MVP built, hypothesis tested' },
      { title: 'Done', text: 'Hypothesis proven or epic stopped' },
    ],
  }],
  'less': [{
    kind: 'compare', label: 'Typical scaling vs LeSS',
    caption: 'Illustrative comparison: LeSS removes layers rather than adding them.',
    left: { title: 'Typical scaling', items: ['A backlog per team', 'A Product Owner per team', 'Coordination roles and layers', 'Component teams with handoffs'] },
    right: { title: 'LeSS', items: ['One Product Backlog', 'One Product Owner', 'Teams coordinate directly', 'Feature teams deliver end to end'] },
    better: 'right',
  }],
  'nexus': [{
    kind: 'tree', label: 'The structure of a Nexus',
    caption: 'A Nexus: 3–9 Scrum teams, one backlog, one integrated increment.',
    root: 'Nexus',
    branches: [
      { label: 'One Product Owner', leaves: ['One Product Backlog'] },
      { label: 'Nexus Integration Team', leaves: ['Owns integration'] },
      { label: 'Scrum teams (3–9)', leaves: ['One integrated increment each sprint'] },
    ],
  }],
  'scrum-scale': [{
    kind: 'pyramid', label: 'Levels in Scrum@Scale',
    caption: 'The scale-free structure of Scrum@Scale.',
    levels: [
      { title: 'Executives', text: 'Executive Action Team: removes impediments across the organisation' },
      { title: 'Scrum of Scrums', text: '4–5 teams, coordinated by a Scrum of Scrums Master' },
      { title: 'Scrum teams', text: 'Deliver the product' },
    ],
  }],
  'disciplined-agile': [{
    kind: 'tree', label: 'Lifecycles to choose from in Disciplined Agile',
    caption: 'Disciplined Agile lifecycles: choose the one that fits your context.',
    root: 'Choose your way of working',
    branches: [
      { label: 'Agile (Scrum-based)' },
      { label: 'Lean (Kanban-based)' },
      { label: 'Continuous delivery' },
      { label: 'Exploratory (experiments)' },
      { label: 'Programme (team of teams)' },
    ],
  }],
  'dsdm-agilepm': [{
    kind: 'bars', label: 'MoSCoW share of effort in a timebox',
    caption: 'Illustrative MoSCoW split: Musts kept to about 60% of effort leave room for surprises.',
    bars: [
      { label: 'Must have', value: 60 },
      { label: 'Should have', value: 20 },
      { label: 'Could have', value: 20 },
      { label: 'Won’t have this time', value: 0 },
    ],
    fmt: v => `${v}%`,
    highlight: [0],
    max: 100,
  }],
  'feature-driven-development': [{
    kind: 'flow', label: 'The five activities of Feature-Driven Development',
    caption: 'The five activities of FDD.',
    steps: [
      { title: 'Develop an overall model', text: 'With domain experts' },
      { title: 'Build a features list', text: 'Small, client-valued features' },
      { title: 'Plan by feature', text: 'Feature sets to chief programmers' },
      { title: 'Design by feature', text: 'Short design with inspection' },
      { title: 'Build by feature', text: 'Code, test, inspect, promote' },
    ],
  }],
  'crystal': [{
    kind: 'bars', label: 'Crystal methods by team size',
    caption: 'Approximate team sizes for the Crystal family; more people and more critical systems need more process.',
    bars: [
      { label: 'Crystal Clear', value: 8 },
      { label: 'Crystal Yellow', value: 20 },
      { label: 'Crystal Orange', value: 40 },
      { label: 'Crystal Red', value: 80 },
    ],
    fmt: v => `up to ${v} people`,
  }],
  '5s': [{
    kind: 'cycle', label: 'The five steps of 5S applied to a codebase',
    caption: 'Illustrative 5S for repositories and pipelines.',
    steps: [
      { title: 'Sort', text: 'Archive unused repos and branches' },
      { title: 'Set in order', text: 'Clear names and folder structure' },
      { title: 'Shine', text: 'Fix warnings and flaky tests' },
      { title: 'Standardise', text: 'Templates and conventions' },
      { title: 'Sustain', text: 'Quarterly review' },
    ],
  }],
  'kaizen': [{
    kind: 'curve', label: 'Many small improvements vs one big transformation',
    caption: 'Illustrative curves: small steps add up steadily; a big transformation jumps, then slips back.',
    xTitle: 'Months', yTitle: 'Performance',
    series: [
      { label: 'Kaizen: small steps', f: x => 0.15 + 0.7 * Math.floor(x * 12) / 12 },
      { label: 'Big transformation', f: x => (x < 0.55 ? 0.15 : x < 0.62 ? 0.15 + (0.6 * (x - 0.55)) / 0.07 : 0.75 - 0.35 * (1 - Math.exp(-4 * (x - 0.62)))), muted: true },
    ],
    yMax: 1,
  }],
  'muda': [{
    kind: 'tree', label: 'The eight wastes and their software equivalents',
    caption: 'The eight wastes (DOWNTIME), with illustrative software equivalents.',
    root: 'Eight wastes',
    branches: [
      { label: 'Defects', leaves: ['Bugs, failed deploys'] },
      { label: 'Overproduction', leaves: ['Features nobody uses'] },
      { label: 'Waiting', leaves: ['Approvals, review queues'] },
      { label: 'Non-utilised talent', leaves: ['Ideas nobody asks for'] },
      { label: 'Transportation', leaves: ['Handoffs between teams'] },
      { label: 'Inventory', leaves: ['Unmerged branches, half-done work'] },
      { label: 'Motion', leaves: ['Context switching, tool hopping'] },
      { label: 'Extra-processing', leaves: ['Gold-plating, duplicate reports'] },
    ],
  }],
  'gemba': [{
    kind: 'compare', label: 'Managing from reports vs going to the gemba',
    caption: 'Illustrative comparison.',
    left: { title: 'From reports', items: ['Dashboards look green', 'Status meetings', 'Problems arrive filtered'] },
    right: { title: 'At the gemba', items: ['See the workaround on the deploy', 'Hear the on-call frustration', 'Notice the 40-minute test wait'] },
    better: 'right',
  }],
  'value-stream-mapping': [{
    kind: 'bars', label: 'Wait time at each step of a small feature’s journey',
    caption: 'Illustrative value stream: lead time is about 9 days, of which roughly 6 hours is work.',
    bars: [
      { label: 'Waiting to start', value: 3, note: 'work 0h' },
      { label: 'Build', value: 0.5, note: 'work 4h' },
      { label: 'Waiting for review', value: 2, note: 'work 1h' },
      { label: 'Waiting for test environment', value: 2.5, note: 'work 0.5h' },
      { label: 'Waiting for release window', value: 1, note: 'work 0.5h' },
    ],
    fmt: v => `${v} ${v === 1 ? 'day' : 'days'}`,
    highlight: [0, 3],
  }],
  'theory-of-constraints': [{
    kind: 'bars', label: 'Capacity of each step in a delivery flow',
    caption: 'Illustrative capacities: code review is the constraint, so the whole flow can do at most 12 a day.',
    bars: [
      { label: 'Build', value: 40 },
      { label: 'Code review', value: 12 },
      { label: 'Test', value: 25 },
      { label: 'Deploy', value: 30 },
    ],
    fmt: v => `${v} changes/day`,
    highlight: [1],
  }, {
    kind: 'cycle', label: 'The five focusing steps',
    caption: 'Goldratt’s five focusing steps.',
    steps: [
      { title: 'Identify', text: 'Find the constraint' },
      { title: 'Exploit', text: 'Never let it wait or do waste' },
      { title: 'Subordinate', text: 'Pace everything else to it' },
      { title: 'Elevate', text: 'Add capacity there' },
      { title: 'Repeat', text: 'Find the next constraint' },
    ],
  }],
  'ikigai': [{
    kind: 'tree', label: 'The four questions of ikigai',
    caption: 'The four questions of ikigai, with an illustrative answer to each. Ikigai is work that answers all four.',
    root: 'Ikigai',
    branches: [
      { label: 'What you love', leaves: ['Building tools for developers'] },
      { label: 'What you are good at', leaves: ['Distributed systems'] },
      { label: 'What the world needs', leaves: ['Reliable, simple infrastructure'] },
      { label: 'What you can be paid for', leaves: ['Platform engineering'] },
    ],
  }],
};
