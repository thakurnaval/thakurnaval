/**
 * Ready-reckoner content for Systems, Engineering, Physics, Biology, Networks and Model Thinking models.
 * Examples are illustrative; any numbers in figures are made up to show the shape of the idea.
 */
import type { ModelDetail } from '../modelDetails';
import type { FigureSpec } from '../modelFigures';

const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

export const DETAILS: Record<string, Partial<ModelDetail>> = {
  // ── Systems ───────────────────────────────────────────────────────────
  'systems-thinking': {
    benefits: [
      'Explains why problems come back after they were "fixed".',
      'Moves attention from blaming people to changing the structure they work in.',
      'Finds high-leverage changes that a list of symptoms would miss.',
    ],
    howToRead: [
      'The iceberg: events are what you see; patterns are events over time; structures (rules, tools, incentives) produce the patterns; mental models produce the structures.',
      'In a causal loop, follow the arrows round. If the loop amplifies itself it is reinforcing (R); if it pulls back towards a target it is balancing (B).',
    ],
    variations: [
      ['Iceberg model', 'Events → patterns → structures → mental models.'],
      ['Causal loop diagram', 'Draws the loops that drive behaviour.'],
      ['Stocks and flows', 'Models what accumulates (a backlog, debt) and what fills or drains it.'],
    ],
    tips: [
      'Draw the system with the people in it; each person sees a different part.',
      'Look for delays. Most surprising behaviour comes from a delay between an action and its effect.',
    ],
  },
  'feedback-loops': {
    benefits: [
      'Faster loops mean faster learning and smaller mistakes.',
      'Explains runaway growth and runaway decline.',
      'Shows where to add a check so the system corrects itself.',
    ],
    howToRead: [
      'Reinforcing (R) loops amplify: more leads to more. They drive growth and collapse.',
      'Balancing (B) loops correct: they push the system back towards a target, like a thermostat or a test suite.',
      'A minus sign on an arrow means "more of this leads to less of that".',
    ],
    variations: [
      ['Reinforcing loop', 'Virtuous or vicious cycles: adoption, technical debt, burnout.'],
      ['Balancing loop', 'Goal-seeking: autoscaling, error budgets, code review.'],
    ],
    tips: [
      'Measure the loop’s cycle time: from change to signal. Then make it shorter.',
      'Remove noisy signals before adding new ones.',
    ],
  },
  'pareto-principle': {
    benefits: [
      'Focuses scarce effort on the few causes that matter most.',
      'Gives a quick, data-backed answer to "where do we start?"',
      'Makes progress visible as the top bars shrink.',
    ],
    howToRead: [
      'The split is rarely exactly 80/20. The point is that a small share of causes usually drives a large share of the effect.',
      'If the bars are all roughly the same height, there is no vital few: look for a different way to group the data.',
    ],
    variations: [
      ['Pareto chart', 'Sorted bars with a cumulative line.'],
      ['ABC analysis', 'Group items into A (vital few), B and C (useful many) for different treatment.'],
    ],
  },
  'antifragility': {
    benefits: [
      'Turns failures and surprises into improvements rather than damage.',
      'Builds systems and teams that get stronger with use.',
      'Shifts the goal from avoiding all stress to benefiting from small stresses.',
    ],
    howTo: [
      'List the stresses the system faces: failures, load spikes, staff changes, new requirements.',
      'For each, ask: does this break us, leave us unchanged, or make us better?',
      'Expose the system to small, controlled doses of stress: game days, chaos experiments, rotation.',
      'Feed every failure back into improvements: tests, automation, runbooks.',
      'Keep the doses small and reversible so no single stress can cause ruin.',
    ],
    howToRead: [
      'Fragile things are harmed by shocks. Robust things resist them. Antifragile things gain from them, within limits.',
    ],
    variations: [
      ['Chaos engineering', 'Inject failures on purpose to find weaknesses before customers do.'],
      ['Game days', 'Rehearse incidents as a team.'],
    ],
    tips: [
      'Track "things we improved because of incidents" as well as incident counts.',
      'Rotate people through on-call and roles so knowledge spreads.',
    ],
  },
  'tragedy-of-the-commons': {
    benefits: [
      'Explains why shared resources (CI, budgets, shared databases) degrade.',
      'Points to fixes in the rules rather than appeals to good behaviour.',
      'Helps design fair quotas and ownership.',
    ],
    howTo: [
      'Identify the shared resource: a CI cluster, a cloud account, a shared database, a team’s attention.',
      'Measure who uses how much, and make it visible to everyone.',
      'Give the resource an owner who can set rules.',
      'Introduce quotas, showback or chargeback so each user feels their own cost.',
      'Review usage regularly and adjust the rules.',
    ],
    howToRead: [
      'Each user gains fully from taking more but shares the cost with everyone. So everyone takes more, and the resource degrades for all.',
    ],
    variations: [
      ['Showback', 'Show each team its share of the cost, without charging.'],
      ['Ostrom’s principles', 'Communities can govern commons well with clear boundaries, local rules and monitoring.'],
    ],
    tips: [
      'Visibility alone often cuts usage noticeably. Start there before adding quotas.',
    ],
  },
  'chaos-dynamics': {
    benefits: [
      'Explains why long-range forecasts of complex systems fail.',
      'Encourages short planning horizons and frequent re-planning.',
      'Makes the case for observing systems in production, not just predicting.',
    ],
    howTo: [
      'Accept that small differences in starting conditions can lead to very different outcomes.',
      'Forecast short horizons in detail and long horizons only as ranges.',
      'Re-plan often, using fresh data.',
      'Invest in monitoring and fast response rather than perfect prediction.',
    ],
    howToRead: [
      'Two runs that start almost identically stay close for a while, then diverge completely. The point of divergence is the limit of useful prediction.',
    ],
    tips: [
      'In incidents, favour actions you can observe quickly over plans that depend on predicting the system.',
    ],
  },
  'emergence': {
    benefits: [
      'Explains outcomes that nobody designed, such as culture, architecture sprawl or traffic patterns.',
      'Shows that you shape outcomes by changing local rules, not by dictating the result.',
      'Helps spot problems that only appear at scale.',
    ],
    howTo: [
      'Describe the pattern you see across the whole system.',
      'Ask which simple local rules or incentives each person or service follows.',
      'Model how those rules interact to produce the pattern.',
      'Change a local rule or default, such as a template, a paved road or an incentive.',
      'Watch whether the overall pattern shifts.',
    ],
    tips: [
      'Defaults are powerful. A good template changes hundreds of decisions without a single meeting.',
      'Test at scale: behaviour of 1 service says little about 500.',
    ],
  },
  'unintended-consequences': {
    benefits: [
      'Catches side effects before they cause damage.',
      'Makes policies and metrics more robust.',
      'Builds a habit of watching for second-order effects.',
    ],
    howTo: [
      'Write down the intended effect of the change.',
      'Ask how each group affected might respond, especially to incentives.',
      'List possible side effects, good and bad.',
      'Decide what you will measure to spot them early.',
      'Roll out small, review after a few weeks, and adjust.',
    ],
    tips: [
      'Ask "how would a clever person game this?" before launching any target or incentive.',
    ],
  },
  'flywheel-effect': {
    benefits: [
      'Shows how small consistent efforts compound into momentum.',
      'Helps teams explain long-term investments in platforms and communities.',
      'Identifies the parts of the loop that deserve investment.',
    ],
    howTo: [
      'Write the four to six steps in the loop, each feeding the next.',
      'Check that the last step really feeds the first.',
      'Find the step that is slowest or weakest today.',
      'Invest there, and measure each step’s throughput.',
      'Keep pushing: flywheels take many turns before they move on their own.',
    ],
    tips: [
      'Name it in plain words your team will repeat.',
    ],
  },
  'complex-adaptive-systems': {
    benefits: [
      'Explains why big plans for organisations rarely play out as designed.',
      'Encourages experiments and learning rather than control.',
      'Helps leaders set direction and boundaries instead of detailed instructions.',
    ],
    howTo: [
      'Recognise the signs: many agents, adapting to each other, with no central control.',
      'Set a clear direction and a few simple rules or guardrails.',
      'Run small, safe-to-fail experiments.',
      'Amplify what works and dampen what doesn’t.',
      'Keep sensing: the system will adapt to your interventions.',
    ],
    tips: [
      'Organisations, markets and open-source communities are complex adaptive systems. Jet engines and build pipelines are only complicated.',
    ],
  },
  'metcalfes-law': {
    benefits: [
      'Explains why platforms and networks become more valuable as they grow.',
      'Helps justify early investment in adoption.',
      'Shows why the second and third users matter more than the features.',
    ],
    howToRead: [
      'Possible connections grow roughly with the square of users, while costs often grow in a straight line. Value may not grow quite that fast, but it grows faster than size.',
    ],
    tips: [
      'Seed the network with users who connect to many others.',
    ],
  },
  'boiling-frog-symbol': {
    benefits: [
      'Catches slow decline before it becomes a crisis.',
      'Gives teams a reason to set thresholds and alerts on trends.',
      'Makes gradual drift visible to people who have grown used to it.',
    ],
    howTo: [
      'Pick the measures that drift slowly: build time, test flakiness, cloud spend, on-call pages.',
      'Record a baseline and set a threshold that triggers action.',
      'Chart the trend over months, not days.',
      'Review the trends regularly with someone new to the team.',
      'Act at the threshold, even if nothing feels urgent.',
    ],
    tips: [
      'New joiners notice what everyone else has stopped seeing. Ask them in their first month.',
    ],
  },
  'simulation': {
    benefits: [
      'Shows the range of likely outcomes, not one guess.',
      'Tests plans and designs cheaply before committing.',
      'Makes assumptions explicit and easy to change.',
    ],
    howTo: [
      'Define the question: when will we finish? Will the system cope with Black Friday?',
      'Build a simple model using past data: throughput, failure rates, load.',
      'Run it many times with random variation (Monte Carlo).',
      'Look at the distribution of results: the 50th and 85th percentiles.',
      'Commit to a date or capacity based on the confidence level you need.',
      'Update the model as real data arrives.',
    ],
    howToRead: [
      'Read the cumulative chart as "the chance we are done by this date". Pick the confidence level your stakeholders need.',
    ],
    variations: [
      ['Monte Carlo forecasting', 'Uses past throughput to forecast delivery dates.'],
      ['Load testing', 'Simulates traffic against a real system.'],
      ['Digital twin', 'A detailed live model of a real system.'],
    ],
    tips: [
      'A simple model with real data beats a detailed model with guessed data.',
    ],
  },
  'conways-law': {
    benefits: [
      'Explains why architecture mirrors the org chart.',
      'Lets you design teams to get the architecture you want.',
      'Explains why some integrations are always painful.',
    ],
    howToRead: [
      'Wherever two teams have to coordinate, there will be an interface. Where one team owns everything, the boundaries blur.',
    ],
    variations: [
      ['Inverse Conway manoeuvre', 'Change the team structure first to get the architecture you want.'],
      ['Team Topologies', 'Stream-aligned, platform, enabling and complicated-subsystem teams.'],
    ],
    tips: [
      'Before a re-org, draw the architecture it will produce.',
    ],
  },
  'multiple-causation': {
    whenToUse: 'Incident reviews, analysing failed projects, and any time a single cause feels too neat.',
    benefits: [
      'Gives a truer picture of how things go wrong in complex systems.',
      'Provides several places to intervene, not one.',
      'Reduces blame on whoever happened to be the last link.',
    ],
    howTo: [
      'List every condition that had to be true for the outcome to happen.',
      'For each, ask: if this alone had been different, would the outcome change?',
      'Group the causes: technical, process, organisational, human.',
      'Pick fixes for several causes, starting with the cheapest and most effective.',
      'Avoid ranking causes as "the" cause; they worked together.',
    ],
    howToRead: [
      'The outcome sits where all the causes overlap. Remove any one and it might not have happened.',
    ],
    tips: [
      'Ask "what else had to be true?" until the list stops growing.',
    ],
    watchOut: 'A long list of causes can stall action. Pick a few fixes and own them.',
    related: ['swiss-cheese-model', 'root-cause-analysis', 'fishbone-diagram'],
  },
  'top-down-vs-bottom-up-causation': {
    whenToUse: 'When a behaviour is widespread across a team or organisation and you need to decide whether to coach individuals or change the system.',
    benefits: [
      'Stops individuals being blamed for what the system rewards.',
      'Shows when coaching one person won’t help.',
      'Points to where change must start.',
    ],
    howTo: [
      'Describe the behaviour and how widespread it is.',
      'If it is limited to a few people, look bottom-up: skills, habits, context.',
      'If many people do it, look top-down: deadlines, incentives, rules, culture.',
      'Test your view by changing one top-down factor and watching the behaviour.',
      'Address both levels where needed.',
    ],
    tips: [
      'If everyone in the same role does it, it is almost always the system.',
    ],
    watchOut: 'Saying "it’s the system" doesn’t remove personal responsibility; it changes where you put the effort.',
    related: ['systems-thinking', 'emergence', 'fundamental-attribution-error'],
  },
  'tipping-point': {
    whenToUse: 'Capacity planning, adoption campaigns and watching for slow drift towards a sudden failure.',
    benefits: [
      'Warns you before a system flips suddenly.',
      'Explains why adoption can stall for months and then take off.',
      'Helps set alerts and capacity margins at the right level.',
    ],
    howTo: [
      'Identify the measure that pushes the system: utilisation, queue length, adoption share.',
      'Find out where the curve bends, using load tests, past incidents or adoption data.',
      'Set alerts and capacity margins well before that point.',
      'For adoption, push to reach the tipping point quickly with respected early adopters.',
    ],
    howToRead: [
      'Latency stays flat as utilisation climbs, then shoots up as queues build. The bend comes much sooner than 100%.',
    ],
    tips: [
      'Queues make tipping points: near full utilisation, a small increase in load causes a large increase in wait.',
    ],
    watchOut: 'Some tipping points can’t be reversed easily, such as trust or a team losing its key people. Treat them as one-way doors.',
    related: ['critical-mass', 'margin-of-safety', 'feedback-loops'],
  },
  'leverage-points': {
    whenToUse: 'Choosing where to intervene in a system: a team, a platform, an organisation.',
    benefits: [
      'Directs effort to the changes that shift the whole system.',
      'Explains why budget and headcount changes often disappoint.',
      'Helps leaders see the power of goals, rules and mindset.',
    ],
    howTo: [
      'Describe the behaviour you want to change.',
      'List possible interventions, from numbers (budgets, targets) to rules, information flows, goals and mindset.',
      'Place each on the ladder from weak to strong.',
      'Prefer higher levers, and combine them with supporting lower ones.',
      'Expect resistance: the strongest levers challenge how people think.',
    ],
    howToRead: [
      'The pyramid runs from the weakest levers at the bottom (numbers) to the strongest at the top (goals and mindset). Higher levers are harder to pull but change more.',
    ],
    tips: [
      'Making information visible to the people who can act on it is a surprisingly strong and cheap lever.',
    ],
    watchOut: 'High leverage cuts both ways. A badly chosen goal changes everything just as fast.',
    related: ['systems-thinking', 'goodharts-law', 'feedback-loops'],
  },

  // ── Engineering ───────────────────────────────────────────────────────
  'technical-debt': {
    benefits: [
      'Gives a shared language for trade-offs between speed now and speed later.',
      'Makes the case for maintenance work in business terms.',
      'Helps decide which shortcuts are acceptable.',
    ],
    howToRead: [
      'Delivery speed slowly falls as debt builds up, because every change costs more. Teams that pay a little debt continuously keep their speed.',
    ],
    variations: [
      ['Debt quadrant', 'Deliberate or inadvertent, reckless or prudent (Martin Fowler).'],
      ['Debt register', 'A visible list of known debts with cost and impact.'],
    ],
    tips: [
      'Track the "interest": the extra time debt adds to changes in each area.',
      'Pay debt where you are working anyway: leave code better than you found it.',
    ],
  },
  'margin-of-safety': {
    benefits: [
      'Absorbs the errors in your estimates and the surprises you didn’t foresee.',
      'Prevents small problems from becoming outages.',
      'Gives teams room to respond calmly.',
    ],
    howToRead: [
      'The margin is the gap between what you expect and what you can handle. The less certain your estimate, the bigger it needs to be.',
    ],
    variations: [
      ['Capacity headroom', 'Run systems well below their limits.'],
      ['Schedule buffer', 'Add time to plans in proportion to uncertainty.'],
      ['Error budgets', 'An agreed margin of unreliability that can be spent on change.'],
    ],
    tips: [
      'Base the margin on the worst you’ve seen, not the average.',
    ],
  },
  'abstraction': {
    benefits: [
      'Lets people work on one level without understanding everything below it.',
      'Makes systems easier to change, test and reuse.',
      'Reduces the cognitive load on teams.',
    ],
    howToRead: [
      'Each layer hides the details of the one below. Problems start when a lower layer leaks through, such as a network timeout surfacing in business logic.',
    ],
    variations: [
      ['Leaky abstractions', 'Joel Spolsky: all non-trivial abstractions leak to some degree.'],
      ['Platform as a product', 'A platform team provides a well-designed abstraction for other teams.'],
    ],
    tips: [
      'Make the escape hatch obvious for the cases the abstraction doesn’t cover.',
    ],
  },
  'redundancy': {
    benefits: [
      'Keeps the service running when a component fails.',
      'Allows maintenance without downtime.',
      'Turns many outages into non-events.',
    ],
    howToRead: [
      'If failures are independent, each extra copy multiplies availability. Shared dependencies (the same region, the same config) break that independence.',
    ],
    variations: [
      ['Active-active', 'All copies serve traffic.'],
      ['Active-passive', 'A standby takes over when the primary fails.'],
      ['N+1', 'One more instance than you need at peak.'],
    ],
    tips: [
      'Test failover regularly; untested redundancy often fails when needed.',
    ],
  },
  'murphys-law': {
    benefits: [
      'Encourages designs that assume failure.',
      'Leads to better rollback, alerting and runbooks.',
      'Reduces surprise during incidents.',
    ],
    howTo: [
      'For each step in a plan, ask "what if this goes wrong?"',
      'Design so that likely mistakes are hard to make or easy to undo.',
      'Add checks, safe defaults and rollback paths.',
      'Rehearse the failures that matter most.',
    ],
    tips: [
      'Make the safe action the easy action.',
    ],
  },
  'moores-law': {
    whenToUse: 'Long-term technology planning, build-vs-wait decisions and estimating when an expensive approach will become affordable.',
    benefits: [
      'Reminds you that today’s expensive compute will be cheap soon.',
      'Helps time investments in AI and data-heavy features.',
      'Explains why hardware-bound optimisations often lose to waiting.',
    ],
    howTo: [
      'Identify the cost driver of an idea: compute, storage, bandwidth, model inference.',
      'Look at how that cost has fallen over recent years.',
      'Project forward to see when the idea becomes affordable.',
      'Design so that you benefit from falling costs: avoid locking in prices or hardware.',
    ],
    howToRead: [
      'Exponential decline looks slow at first and then dramatic. A 30% fall a year halves the cost in about two years.',
    ],
    tips: [
      'Don’t over-optimise for today’s cost if it will fall tenfold in a few years.',
    ],
    watchOut: 'Not every cost falls. People, energy and some cloud prices don’t follow Moore’s Law.',
    related: ['compounding', 'power-laws', 'opportunity-costs'],
  },

  // ── Biology ───────────────────────────────────────────────────────────
  'adaptation': {
    benefits: [
      'Keeps teams and products fit as the environment changes.',
      'Encourages variation and learning over fixed plans.',
      'Explains why the strongest today can be the weakest tomorrow.',
    ],
    howTo: [
      'Watch the environment: customers, technology, competitors, regulation.',
      'Create variation: try several approaches in small experiments.',
      'Select what works, based on evidence.',
      'Keep and spread the successful changes.',
      'Repeat; the environment keeps moving.',
    ],
    tips: [
      'Keep some slack for experiments; a fully loaded team can’t adapt.',
    ],
  },
  'red-queen-effect': {
    benefits: [
      'Explains why keeping your position needs constant improvement.',
      'Justifies continuous investment in security, performance and skills.',
      'Warns against standing still.',
    ],
    howTo: [
      'Identify what is rising around you: customer expectations, attacker skill, competitor features.',
      'Measure your position relative to it, not in absolute terms.',
      'Budget for continuous improvement, not one-off projects.',
      'Look for moves that change the game rather than just keep pace.',
    ],
    howToRead: [
      'Both lines rise, but the gap stays the same. Running faster only keeps you in the same place.',
    ],
    tips: [
      'In security, assume attackers improve every month, and so must you.',
    ],
  },
  'ecosystems': {
    benefits: [
      'Shows how your team depends on and supports others.',
      'Helps platform teams think about their users and partners.',
      'Explains why the health of the whole matters for each part.',
    ],
    howTo: [
      'Map who depends on you and who you depend on.',
      'Identify the flows between them: data, money, attention, people.',
      'Find weak links that could harm the whole.',
      'Invest in the health of the ecosystem, not just your own part.',
    ],
    tips: [
      'A platform succeeds when others build on it. Make that easy.',
    ],
  },
  'dunbars-number': {
    benefits: [
      'Explains why teams and organisations change as they grow.',
      'Helps size teams and groups.',
      'Shows when you need more structure.',
    ],
    howTo: [
      'Count the people each person needs to coordinate with.',
      'Keep teams small: around 5 to 9.',
      'Design groups of teams around 50, and units around 150.',
      'Add structure and written communication as groups grow beyond those sizes.',
    ],
    howToRead: [
      'The rings are approximate: about 5 close relationships, 15 good friends, 50 friends, 150 meaningful contacts. Trust falls off as the circles widen.',
    ],
    tips: [
      'Above about 150, rely on written decisions and clear ownership, not personal relationships.',
    ],
  },
  'exaptation': {
    benefits: [
      'Finds new uses for tools and capabilities you already have.',
      'Encourages building flexible, general capabilities.',
      'Turns side projects into strategic assets.',
    ],
    howTo: [
      'List your capabilities, tools and data.',
      'Ask what else each could be used for.',
      'Look at how others are using them in unexpected ways.',
      'Try the most promising new use in a small experiment.',
    ],
    tips: [
      'Watch how users misuse your product; it often points to a new use.',
    ],
  },
  'niches': {
    benefits: [
      'Avoids head-on competition with stronger players.',
      'Focuses a team or product on where it can be best.',
      'Helps define a clear identity for a platform team.',
    ],
    howTo: [
      'List the needs of your users.',
      'Identify what you do better than others.',
      'Find needs that others don’t serve well.',
      'Focus where all three overlap.',
    ],
    tips: [
      'A narrow niche you own beats a broad market you share.',
    ],
  },

  // ── Model Thinking ────────────────────────────────────────────────────
  'markov-models': {
    benefits: [
      'Models systems that move between states with probabilities.',
      'Predicts long-run behaviour, such as availability or churn.',
      'Simple to build from historical data.',
    ],
    howTo: [
      'Define the states: healthy, degraded, down; or active, at risk, churned.',
      'Estimate the probability of moving between each pair of states from data.',
      'Calculate where the system tends to settle over time.',
      'Test changes, such as faster recovery, by changing the probabilities.',
    ],
    howToRead: [
      'The next state depends only on the current state, not on history. The probabilities on arrows from each state add up to 100%.',
    ],
    tips: [
      'Start with three or four states; add more only if they change decisions.',
    ],
  },

  // ── Physics ───────────────────────────────────────────────────────────
  'laws-of-thermodynamics': {
    benefits: [
      'Reminds you that systems decay without maintenance.',
      'Justifies regular maintenance budgets.',
      'Explains why "set and forget" rarely works.',
    ],
    howToRead: [
      'Without regular effort, disorder rises. With it, disorder is pushed back down each cycle, but never to zero.',
    ],
    tips: [
      'Budget maintenance as a regular percentage of capacity, not as one-off clean-ups.',
    ],
  },
  'activation-energy': {
    benefits: [
      'Explains why good changes don’t start, even when they’d pay off.',
      'Shows how to make new habits and tools easier to adopt.',
      'Helps prioritise removing friction.',
    ],
    howToRead: [
      'The hump is the effort needed to start. Even if the end state is better, people won’t get there unless the hump is lowered or someone helps them over it.',
    ],
    tips: [
      'Do the first step for people: pre-filled templates, a migration script, a working example.',
    ],
  },
  'catalysts': {
    benefits: [
      'Speeds up change without forcing it.',
      'Reduces the effort needed to adopt something new.',
      'Identifies the people and tools that make change happen.',
    ],
    howToRead: [
      'The catalyst lowers the hump without changing the start or end point. The same change happens, faster and with less effort.',
    ],
    tips: [
      'Champions in each team are catalysts. So are good defaults and templates.',
    ],
  },
  'leverage': {
    benefits: [
      'Multiplies the impact of a small team.',
      'Helps choose work with outsized return.',
      'Guides investment in automation and platforms.',
    ],
    howToRead: [
      'The same hour of effort can produce very different impact. Higher leverage usually means solving a problem once for many people.',
    ],
    tips: [
      'Ask "how many people benefit, and how often?" for each task.',
    ],
  },
  'inertia': {
    benefits: [
      'Explains why change is hard to start and hard to stop.',
      'Helps plan the extra push needed at the beginning.',
      'Shows the value of momentum once it exists.',
    ],
    howToRead: [
      'Effort is highest at the start. Once moving, less effort keeps things going, which also makes it hard to change direction.',
    ],
    tips: [
      'Use existing momentum: attach new practices to habits that already run.',
    ],
  },
  'critical-mass': {
    benefits: [
      'Shows the adoption level needed before something takes off.',
      'Helps focus effort until that point.',
      'Explains why many good tools fail to spread.',
    ],
    howToRead: [
      'Adoption is slow until critical mass, then grows quickly as each adopter brings in others, then levels off.',
    ],
    tips: [
      'Concentrate early effort on a few influential teams rather than spreading thinly.',
    ],
  },
  'half-life': {
    benefits: [
      'Explains why knowledge, documents and skills go stale.',
      'Helps plan how often to refresh them.',
      'Sets realistic expectations about how long things stay true.',
    ],
    howToRead: [
      'After one half-life, half the value is left; after two, a quarter; after three, an eighth.',
    ],
    tips: [
      'Put a "review by" date on runbooks and architecture docs.',
    ],
  },
  'heisenberg-uncertainty-principle': {
    benefits: [
      'Reminds you that observing a system can change it.',
      'Explains why bugs disappear under a debugger.',
      'Encourages low-impact measurement.',
    ],
    howTo: [
      'Ask whether your measurement could affect what you are measuring.',
      'Use low-overhead tools: sampling, tracing, passive monitoring.',
      'Compare behaviour with and without the measurement.',
      'Watch for people changing behaviour because they are being measured.',
    ],
    tips: [
      'Timing bugs often vanish when logging is added. Try sampling or tracing instead.',
    ],
  },

  // ── Networks ──────────────────────────────────────────────────────────
  'wisdom-of-crowds': {
    whenToUse: 'Estimating effort, forecasting dates or risks, and making judgements where no single person has all the information.',
    benefits: [
      'Often more accurate than the best individual expert.',
      'Uses the knowledge spread across a team.',
      'Reduces the influence of any one bias.',
    ],
    howTo: [
      'Ask a diverse group for estimates.',
      'Collect them independently, before discussion, so people don’t anchor on each other.',
      'Combine them: the average or median.',
      'Discuss the outliers; they may know something.',
    ],
    howToRead: [
      'Individual estimates scatter widely, but the errors cancel out in the average, which often lands close to the real value.',
    ],
    tips: [
      'Planning poker and silent voting protect independence.',
    ],
    watchOut: 'Crowds fail when people copy each other or share the same blind spot. Independence and diversity are essential.',
    related: ['anchoring', 'crowdsourcing', 'nominal-group-technique'],
  },
  'small-world-networks': {
    whenToUse: 'Finding experts, spreading a change across an organisation, or understanding how information travels.',
    benefits: [
      'Shows that anyone is reachable through a few people.',
      'Highlights the value of well-connected colleagues.',
      'Helps spread changes quickly.',
    ],
    howTo: [
      'Identify the well-connected people in your organisation.',
      'Ask them for introductions to experts.',
      'Use them to spread news and changes.',
      'Build a few long-range connections yourself across teams.',
    ],
    howToRead: [
      'Tight clusters (teams) plus a few long-range links (people who span teams) make the whole network small.',
    ],
    tips: [
      'Guilds, communities of practice and rotations create long-range links.',
    ],
    watchOut: 'Over-reliance on a few connectors makes them bottlenecks and single points of failure.',
    related: ['network-centrality', 'structural-holes', 'dunbars-number'],
  },
  'structural-holes': {
    whenToUse: 'Building cross-team collaboration, finding innovation opportunities, and planning your own career network.',
    benefits: [
      'Brokers see more ideas and spot problems early.',
      'Helps organisations connect teams that should talk.',
      'Explains why some people have outsized influence.',
    ],
    howTo: [
      'Map the groups you work with and how they connect.',
      'Find gaps where two groups should talk but don’t.',
      'Bridge them yourself or introduce people.',
      'Balance brokerage with closure: dense ties inside a team build trust.',
    ],
    howToRead: [
      'The broker sits in the overlap between two groups that otherwise don’t connect.',
    ],
    tips: [
      'Rotate people across teams to create more brokers.',
    ],
    watchOut: 'Brokers can hoard information. Encourage them to connect people directly, not only through themselves.',
    related: ['small-world-networks', 'network-centrality', 'conways-law'],
  },
  'network-centrality': {
    whenToUse: 'Finding key people, assessing knowledge risks, and planning communication.',
    benefits: [
      'Identifies influential people and single points of failure.',
      'Helps plan succession and knowledge sharing.',
      'Shows who to involve to spread a change.',
    ],
    howTo: [
      'Map who people go to for help, decisions and information.',
      'Identify the hubs (most connections) and bridges (on paths between others).',
      'Reduce risk: share their knowledge, pair others with them.',
      'Use them to spread changes, without overloading them.',
    ],
    howToRead: [
      'Degree: how many direct links. Closeness: how quickly you can reach everyone. Betweenness: how often you sit on others’ paths.',
    ],
    tips: [
      'Ask "who do you go to when stuck?" in a quick survey to map the network.',
    ],
    watchOut: 'Central people burn out. Protect their time and spread the load.',
    related: ['small-world-networks', 'structural-holes', 'redundancy'],
  },
  'givers-takers-and-matchers': {
    whenToUse: 'Building team culture, understanding collaboration styles, and managing your own time.',
    benefits: [
      'Explains why some helpful people thrive and others burn out.',
      'Encourages a culture of help without exploitation.',
      'Helps spot takers who harm teams.',
    ],
    howTo: [
      'Notice styles in yourself and others.',
      'Encourage giving, with boundaries: office hours, focus time.',
      'Recognise and reward help visibly.',
      'Address taking behaviour early; it spreads.',
    ],
    howToRead: [
      'Givers are found at both ends of success. The difference is whether they protect their time and focus their help.',
    ],
    tips: [
      'Five-minute favours: help that costs little and means a lot.',
    ],
    watchOut: 'Unlimited giving leads to burnout. Set limits.',
    related: ['trust', 'manage-energy-not-time', 'meaningful-relationships-and-meaningful-work-are-mutually-reinforcing'],
  },
};

export const FIGURES: Record<string, FigureSpec[]> = {
  'systems-thinking': [{
    kind: 'layers', label: 'The iceberg model applied to recurring incidents',
    caption: 'Illustrative iceberg: fix the structures and mental models, not just the events.',
    layers: [
      { title: 'Events', text: 'Another outage this week' },
      { title: 'Patterns', text: 'Outages cluster after Friday releases' },
      { title: 'Structures', text: 'Release cadence, no canaries, on-call rota' },
      { title: 'Mental models', text: '“Shipping fast means skipping checks”' },
    ],
    waterline: 1, above: 'Visible', below: 'Hidden',
  }, {
    kind: 'loop', label: 'A reinforcing loop between incidents and fixes',
    caption: 'Illustrative reinforcing loop: more incidents leave less time for fixes, which causes more incidents.',
    nodes: ['Incidents', 'On-call load', 'Time for fixes', 'Unfixed causes'],
    signs: ['+', '−', '−', '+'],
    loopType: 'R',
  }],
  'feedback-loops': [{
    kind: 'loop', label: 'A balancing loop: CI catching errors',
    caption: 'Illustrative balancing loop: tests catch defects, which keeps defects in production down.',
    nodes: ['Defects in changes', 'Failing tests', 'Fixes before merge', 'Defects in production'],
    signs: ['+', '+', '−', '+'],
    loopType: 'B',
  }, {
    kind: 'loop', label: 'A reinforcing loop: technical debt',
    caption: 'Illustrative reinforcing loop: debt slows delivery, which adds pressure to cut corners.',
    nodes: ['Technical debt', 'Time per change', 'Deadline pressure', 'Shortcuts taken'],
    signs: ['+', '+', '+', '+'],
    loopType: 'R',
  }],
  'antifragility': [{
    kind: 'spectrum', label: 'From fragile through robust to antifragile',
    caption: 'Illustrative examples of how systems respond to shocks.',
    left: { title: 'Fragile', text: 'A single hand-built server: breaks on the first failure' },
    right: { title: 'Antifragile', text: 'Chaos experiments and learning reviews: each failure makes it stronger' },
    marks: [{ at: 0.5, label: 'Robust: replicated service, survives failures unchanged' }],
  }],
  'tragedy-of-the-commons': [{
    kind: 'loop', label: 'A reinforcing loop on a shared CI cluster',
    caption: 'Illustrative reinforcing loop: each team acts sensibly, and the shared cluster gets worse for all.',
    nodes: ['Jobs on shared CI', 'Queue time', 'Teams add parallel jobs'],
    signs: ['+', '+', '+'],
    loopType: 'R',
  }],
  'technical-debt': [{
    kind: 'curve', label: 'Delivery speed over time with and without paying down debt',
    caption: 'Illustrative curves: ignoring debt is faster at first, then slower and slower.',
    xTitle: 'Time', yTitle: 'Delivery speed',
    series: [
      { label: 'Paying debt steadily', f: x => 0.68 + 0.04 * x },
      { label: 'Debt ignored', f: x => 0.85 - 0.65 * x * x, muted: true },
    ],
    yMax: 1,
  }],
  'margin-of-safety': [{
    kind: 'bars', label: 'Expected load, worst seen load and capacity',
    caption: 'Illustrative capacity plan: the margin covers the worst seen, plus room for error.',
    bars: [
      { label: 'Expected peak', value: 600 },
      { label: 'Worst peak seen', value: 850 },
      { label: 'Capacity', value: 1200, note: '40% above worst seen' },
    ],
    max: 1700,
    fmt: v => `${v} req/s`,
    highlight: [2],
  }],
  'abstraction': [{
    kind: 'layers', label: 'Layers of abstraction in a web service',
    caption: 'Illustrative layers: each hides the one below, until something leaks through.',
    layers: [
      { title: 'Business logic', text: 'Place an order' },
      { title: 'Framework', text: 'HTTP routing, database access' },
      { title: 'Runtime and OS', text: 'Threads, memory, file handles' },
      { title: 'Network', text: 'Packets, timeouts, DNS' },
      { title: 'Hardware', text: 'CPU, disks, machines in a data centre' },
    ],
  }],
  'chaos-dynamics': [{
    kind: 'curve', label: 'Two runs from almost the same start diverge',
    caption: 'Illustrative curves: two nearly identical starts track each other, then diverge.',
    xTitle: 'Time', yTitle: 'System state',
    series: [
      { label: 'Run A', f: x => 0.5 + 0.3 * Math.sin(12 * x) * Math.min(1, 0.4 + x) },
      { label: 'Run B, tiny change at start', f: x => 0.5 + 0.3 * Math.sin(12 * x + 6 * Math.max(0, x - 0.35) ** 2 * 8) * Math.min(1, 0.4 + x), muted: true },
    ],
    marks: [{ x: 0.4, label: 'Prediction breaks down' }],
    yMax: 1,
  }],
  'emergence': [{
    kind: 'flow', label: 'How local choices produce a system-wide pattern',
    caption: 'Illustrative example: nobody chose 50 logging formats; it emerged.',
    steps: [
      { title: 'Local rule', text: 'Each team picks its own logging library' },
      { title: 'Interactions', text: '200 services, 30 teams, five years' },
      { title: 'Emergent pattern', text: '50 log formats; no cross-service search' },
      { title: 'Change the rule', text: 'A paved-road template with structured logs' },
    ],
    highlight: 2,
  }],
  'adaptation': [{
    kind: 'cycle', label: 'The adaptation cycle applied to a product team',
    caption: 'Illustrative adaptation cycle.',
    steps: [
      { title: 'Sense change', text: 'Customers start asking for AI search' },
      { title: 'Vary', text: 'Try three small prototypes' },
      { title: 'Select', text: 'Keep the one users choose' },
      { title: 'Retain', text: 'Build it properly, share what you learned' },
    ],
    centre: 'The environment keeps moving',
  }],
  'red-queen-effect': [{
    kind: 'curve', label: 'Your capability and market expectations both rising',
    caption: 'Illustrative curves: both rise, so the gap stays the same.',
    xTitle: 'Time', yTitle: 'Capability',
    series: [
      { label: 'Market expectation', f: x => 0.25 + 0.6 * x },
      { label: 'Your capability', f: x => 0.12 + 0.6 * x, muted: true },
    ],
    yMax: 1,
  }],
  'ecosystems': [{
    kind: 'rings', label: 'A platform ecosystem',
    caption: 'Illustrative platform ecosystem: the health of each ring affects the others.',
    rings: [
      { title: 'Core platform', text: 'Compute, deploys, observability' },
      { title: 'Internal teams', text: 'Products built on the platform' },
      { title: 'Partners and vendors', text: 'Integrations, plugins, suppliers' },
    ],
  }],
  'markov-models': [{
    kind: 'tree', label: 'Transition probabilities from a healthy service state',
    caption: 'Illustrative Markov model: where a healthy service is likely to be tomorrow.',
    root: 'Healthy today',
    branches: [
      { label: 'Healthy tomorrow', edge: '95%' },
      { label: 'Degraded tomorrow', edge: '4%' },
      { label: 'Down tomorrow', edge: '1%' },
    ],
  }],
  'laws-of-thermodynamics': [{
    kind: 'curve', label: 'Disorder over time with and without maintenance',
    caption: 'Illustrative curves: without maintenance, disorder rises; with it, it’s pushed back each cycle.',
    xTitle: 'Time', yTitle: 'Disorder',
    series: [
      { label: 'No maintenance', f: x => 0.1 + 0.8 * x },
      { label: 'Regular maintenance', f: x => 0.12 + 0.18 * ((x * 5) % 1), muted: true },
    ],
    yMax: 1,
  }],
  'activation-energy': [{
    kind: 'curve', label: 'The effort hump between current and better state',
    caption: 'Illustrative curve: the end state is better, but you have to get over the hump first.',
    xTitle: 'Progress of the change', yTitle: 'Effort',
    series: [{ label: 'Effort', f: x => 0.35 - 0.2 * x + 0.6 * Math.exp(-0.5 * ((x - 0.4) / 0.12) ** 2) }],
    notes: [{ x: 0.08, y: 0.48, text: 'Current way' }, { x: 0.4, y: 0.98, text: 'Activation energy' }, { x: 0.9, y: 0.3, text: 'Better way' }],
    yMax: 1.1,
  }],
  'catalysts': [{
    kind: 'curve', label: 'A catalyst lowers the effort hump',
    caption: 'Illustrative curves: a migration script lowers the hump; the start and end don’t change.',
    xTitle: 'Progress of the change', yTitle: 'Effort',
    series: [
      { label: 'With a catalyst', f: x => 0.35 - 0.2 * x + 0.22 * Math.exp(-0.5 * ((x - 0.4) / 0.12) ** 2) },
      { label: 'Without', f: x => 0.35 - 0.2 * x + 0.6 * Math.exp(-0.5 * ((x - 0.4) / 0.12) ** 2), muted: true },
    ],
    yMax: 1.1,
  }],
  'leverage': [{
    kind: 'bars', label: 'Impact of one hour of effort spent in different ways',
    caption: 'Illustrative numbers: higher leverage solves a problem once for many people.',
    bars: [
      { label: 'Fix one bug by hand', value: 1 },
      { label: 'Write a script for your team', value: 8 },
      { label: 'Add a check to the shared pipeline', value: 60 },
    ],
    fmt: v => `${v}× impact`,
    highlight: [2],
  }],
  'inertia': [{
    kind: 'curve', label: 'Effort needed to start vs keep a change going',
    caption: 'Illustrative curve: most effort is needed at the start.',
    xTitle: 'Time', yTitle: 'Effort needed',
    series: [{ label: 'Effort', f: x => 0.15 + 0.8 * Math.exp(-5 * x) }],
    notes: [{ x: 0.12, y: 0.9, text: 'Getting started', anchor: 'start' }, { x: 0.7, y: 0.3, text: 'Momentum' }],
    yMax: 1.05,
  }],
  'critical-mass': [{
    kind: 'curve', label: 'Adoption over time with a critical-mass point',
    caption: 'Illustrative S-curve: adoption is slow, takes off at critical mass, then levels off.',
    xTitle: 'Time', yTitle: 'Teams using the platform',
    series: [{ label: 'Adoption', f: x => 0.05 + 0.85 * sigmoid((x - 0.5) * 12) }],
    marks: [{ x: 0.38, label: 'Critical mass' }],
    yMax: 1,
  }],
  'half-life': [{
    kind: 'curve', label: 'How the accuracy of a runbook decays',
    caption: 'Illustrative curve: with a half-life of six months, a runbook is a quarter right after a year.',
    xTitle: 'Months since last review', yTitle: 'Still accurate',
    series: [{ label: 'Accuracy', f: x => 0.95 * 0.5 ** (x / 0.25) }],
    marks: [{ x: 0.25, label: '6 months: 50%' }, { x: 0.5, label: '12: 25%' }],
    yMax: 1,
  }],
  'heisenberg-uncertainty-principle': [{
    kind: 'compare', label: 'How observation can change the system',
    caption: 'Illustrative example: what you see when measuring vs what happens otherwise.',
    left: { title: 'Under observation', items: ['Debugger slows threads', 'Race condition disappears', 'Verbose logging adds latency', 'Team works differently when measured'] },
    right: { title: 'Lower-impact measurement', items: ['Sampling profiler', 'Distributed tracing', 'Passive metrics', 'Measure outcomes, not activity'] },
    better: 'right',
  }],
  'dunbars-number': [{
    kind: 'rings', label: 'Dunbar’s layers of relationships',
    caption: 'Dunbar’s approximate layers, with what they mean for organisation design.',
    rings: [
      { title: '5', text: 'Closest collaborators' },
      { title: '15', text: 'A team you trust deeply' },
      { title: '50', text: 'A group of teams' },
      { title: '150', text: 'A unit where everyone knows everyone' },
    ],
  }],
  'exaptation': [{
    kind: 'flow', label: 'Feature flags reused for new purposes',
    caption: 'Illustrative example: a capability built for one purpose finds new uses.',
    steps: [
      { title: 'Built for', text: 'Hiding unfinished features' },
      { title: 'Reused for', text: 'A/B experiments' },
      { title: 'Reused for', text: 'Kill switches during incidents' },
    ],
    highlight: 2,
  }],
  'niches': [{
    kind: 'venn', label: 'Where a niche sits',
    caption: 'Illustrative Venn diagram for a platform team’s niche.',
    sets: ['What users need', 'What we do well', 'What others don’t serve'],
    centre: 'Your niche',
  }],
  'unintended-consequences': [{
    kind: 'tree', label: 'Intended and unintended effects of a ticket-closing target',
    caption: 'Illustrative example: one intended effect, several unintended ones.',
    root: 'Bonus for closing tickets fast',
    branches: [
      { label: 'Intended: faster closure' },
      { label: 'Unintended: closed without a fix' },
      { label: 'Unintended: hard tickets avoided' },
      { label: 'Unintended: tickets split to inflate counts' },
    ],
  }],
  'flywheel-effect': [{
    kind: 'cycle', label: 'An internal platform flywheel',
    caption: 'Illustrative flywheel: each step feeds the next.',
    steps: [
      { title: 'Better platform', text: 'Faster, easier deploys' },
      { title: 'More teams adopt', text: 'Fewer one-off setups' },
      { title: 'More feedback', text: 'And shared components' },
      { title: 'More investment', text: 'Justified by usage' },
    ],
    centre: 'Each turn gets easier',
  }],
  'complex-adaptive-systems': [{
    kind: 'compare', label: 'Complicated systems vs complex adaptive systems',
    caption: 'Illustrative comparison.',
    left: { title: 'Complicated (a build pipeline)', items: ['Parts behave predictably', 'Experts can design it', 'Plan, then execute', 'Same input, same output'] },
    right: { title: 'Complex adaptive (an organisation)', items: ['Parts adapt to each other', 'Nobody fully understands it', 'Experiment, sense, adjust', 'Same input, different outputs'] },
  }],
  'redundancy': [{
    kind: 'bars', label: 'Expected downtime per year with one, two or three instances',
    caption: 'Illustrative numbers assuming each instance is 99% available and failures are independent.',
    bars: [
      { label: '1 instance', value: 87.6, note: '99%' },
      { label: '2 instances', value: 0.876, note: '99.99%' },
      { label: '3 instances', value: 0.00876, note: '99.9999%' },
    ],
    fmt: v => (v >= 1 ? `${v} hours` : v * 60 >= 1 ? `${Math.round(v * 60)} minutes` : `${Math.round(v * 3600)} seconds`),
    highlight: [1, 2],
  }],
  'metcalfes-law': [{
    kind: 'curve', label: 'Value and cost of a network as users grow',
    caption: 'Illustrative curves: value grows with the square of users; cost grows in a straight line.',
    xTitle: 'Users', yTitle: 'Value or cost',
    series: [
      { label: 'Value (n²)', f: x => 0.95 * x * x },
      { label: 'Cost (n)', f: x => 0.45 * x, muted: true },
    ],
    yMax: 1,
  }],
  'murphys-law': [{
    kind: 'compare', label: 'Planning assuming success vs assuming failure',
    caption: 'Illustrative deploy plan.',
    left: { title: 'Assume it works', items: ['Deploy everywhere at once', 'Check after', 'Fix forward'] },
    right: { title: 'Assume it will fail', items: ['Canary to 5% first', 'Automatic rollback on errors', 'Runbook ready', 'Someone watching'] },
    better: 'right',
  }],
  'boiling-frog-symbol': [{
    kind: 'curve', label: 'Build time creeping up while tolerance adjusts',
    caption: 'Illustrative curves: build time quadruples over a year, and nobody raises it because each week looks like the last.',
    xTitle: 'Months', yTitle: 'Minutes',
    series: [
      { label: 'Build time', f: x => 0.2 + 0.6 * x },
      { label: 'Starting baseline', f: () => 0.2, muted: true },
    ],
    marks: [{ x: 0.33, label: 'Doubled: threshold should fire' }],
    notes: [{ x: 0.72, y: 0.42, text: 'Each week feels the same as the last' }],
    yMax: 1,
  }],
  'simulation': [{
    kind: 'bars', label: 'Monte Carlo forecast of when a project will finish',
    caption: 'Illustrative Monte Carlo forecast from 10,000 runs using past throughput.',
    bars: [
      { label: 'Done by week 8', value: 20 },
      { label: 'Done by week 10', value: 55 },
      { label: 'Done by week 12', value: 85 },
      { label: 'Done by week 14', value: 97 },
    ],
    fmt: v => `${v}%`,
    max: 100,
    highlight: [2],
  }],
  'conways-law': [{
    kind: 'compare', label: 'Team structure and the architecture it produces',
    caption: 'Illustrative example of Conway’s law.',
    left: { title: 'Organisation', items: ['Web team', 'API team', 'Database team', 'Hand-offs between each'] },
    right: { title: 'Architecture', items: ['Web front end', 'API layer', 'Shared database', 'Interfaces where teams meet'] },
  }],
  'multiple-causation': [{
    kind: 'venn', label: 'Three causes that together led to an outage',
    caption: 'Illustrative example: remove any one cause and the outage might not have happened.',
    sets: ['Bad deploy', 'Missing alert', 'Tired on-call'],
    centre: 'Outage',
  }],
  'top-down-vs-bottom-up-causation': [{
    kind: 'compare', label: 'Bottom-up vs top-down explanations of skipped tests',
    caption: 'Illustrative example.',
    left: { title: 'Bottom-up', items: ['A few engineers skip tests', 'Cause: habits, skills', 'Fix: coaching, pairing'] },
    right: { title: 'Top-down', items: ['Most engineers skip tests', 'Cause: deadlines, incentives', 'Fix: change the system'] },
  }],
  'tipping-point': [{
    kind: 'curve', label: 'Latency as CPU utilisation rises',
    caption: 'Illustrative queueing curve: latency is flat, then shoots up well before 100%.',
    xTitle: 'CPU utilisation', yTitle: 'Latency',
    series: [{ label: 'Latency', f: x => 0.03 / (1.04 - x) }],
    marks: [{ x: 0.8, label: 'Tipping point' }],
    yMax: 1,
  }],
  'leverage-points': [{
    kind: 'pyramid', label: 'Leverage points from weakest to strongest',
    caption: 'Simplified from Donella Meadows: higher levers are harder to pull but change more.',
    levels: [
      { title: 'Mindset', text: 'What the system believes' },
      { title: 'Goals', text: 'What it’s trying to achieve' },
      { title: 'Rules', text: 'Incentives, constraints' },
      { title: 'Information flows', text: 'Who sees what' },
      { title: 'Numbers', text: 'Budgets, headcount, targets' },
    ],
  }],
  'moores-law': [{
    kind: 'curve', label: 'Cost of compute over time',
    caption: 'Illustrative curve: exponential decline in the cost of computing.',
    xTitle: 'Years', yTitle: 'Cost per unit of compute',
    series: [{ label: 'Cost', f: x => 0.95 * Math.exp(-4 * x) }],
    yMax: 1,
  }],
  'wisdom-of-crowds': [{
    kind: 'bars', label: 'Individual estimates vs the average and the actual',
    caption: 'Illustrative estimates in days: individuals scatter, the average lands close.',
    bars: [
      { label: 'Estimator A', value: 30 },
      { label: 'Estimator B', value: 12 },
      { label: 'Estimator C', value: 22 },
      { label: 'Estimator D', value: 18 },
      { label: 'Average', value: 20.5 },
      { label: 'Actual', value: 21 },
    ],
    fmt: v => `${v} days`,
    highlight: [4],
  }],
  'small-world-networks': [{
    kind: 'flow', label: 'A short path to an expert through connectors',
    caption: 'Illustrative path: three steps to reach an expert in another division.',
    steps: [
      { title: 'You' },
      { title: 'Your tech lead' },
      { title: 'Architect who spans divisions' },
      { title: 'Payments expert' },
    ],
    highlight: 2,
  }],
  'structural-holes': [{
    kind: 'venn', label: 'A broker between two otherwise separate groups',
    caption: 'Illustrative example.',
    sets: ['Data science team', 'Platform team'],
    centre: 'Broker',
    notes: ['Sees both sets of problems and ideas'],
  }],
  'network-centrality': [{
    kind: 'tree', label: 'Three kinds of network centrality',
    caption: 'Three common measures of centrality.',
    root: 'Centrality',
    branches: [
      { label: 'Degree', leaves: ['Most direct links'] },
      { label: 'Closeness', leaves: ['Reaches everyone quickly'] },
      { label: 'Betweenness', leaves: ['Sits on others’ paths'] },
    ],
  }],
  'givers-takers-and-matchers': [{
    kind: 'spectrum', label: 'Takers, matchers and givers',
    caption: 'Adam Grant’s reciprocity styles.',
    left: { title: 'Takers', text: 'Get more than they give' },
    right: { title: 'Givers', text: 'Help without keeping score' },
    marks: [{ at: 0.5, label: 'Matchers: trade evenly' }],
  }],
};
