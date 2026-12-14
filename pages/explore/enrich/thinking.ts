/**
 * Ready-reckoner content for Core Thinking, Logic, Math and Probability models.
 * Examples are illustrative; any numbers in figures are made up to show the shape of the idea.
 */
import type { ModelDetail } from '../modelDetails';
import type { FigureSpec } from '../modelFigures';

const gauss = (x: number, mu: number, sd: number) => Math.exp(-0.5 * ((x - mu) / sd) ** 2);
const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));
// Deterministic wobble, so the prerendered page and the browser draw the same line.
const noise = (x: number) => 0.09 * Math.sin(37 * x) + 0.06 * Math.sin(91 * x + 1) + 0.04 * Math.sin(173 * x + 2);

export const DETAILS: Record<string, Partial<ModelDetail>> = {
  'inversion': {
    benefits: [
      'Surfaces risks that optimism hides: people find it easier to imagine failure than to imagine every step of success.',
      'Turns vague worries into concrete guardrails, tests and alerts.',
      'Works in minutes, with no special tools, in any planning meeting.',
    ],
    howTo: [
      'Write the goal plainly: "the migration finishes on time with no customer impact".',
      'Invert it: "what would guarantee this fails?" or "how could we take production down?"',
      'Collect every answer without debate; aim for quantity.',
      'Group the answers and pick the few that are most likely or most damaging.',
      'Turn each into a guardrail: a test, an alert, a checklist item or a design change.',
      'Review the list at each milestone; new failure modes appear as the work changes.',
    ],
    variations: [
      ['Pre-mortem', 'Imagine the project has already failed and write the story of why. Same idea, told as a narrative.'],
      ['Via negativa', 'Improve by removing the things that cause harm, rather than adding new things.'],
      ['Anti-goals', 'Write down what you refuse to trade away (on-call health, data safety) alongside the goal.'],
    ],
    tips: [
      'Ask "how would we make this worse?" in retrospectives; the answers often describe what is already happening.',
      'Do it with the people closest to the work. They know the failure modes the plan does not show.',
    ],
  },
  'arguing-from-first-principles': {
    benefits: [
      'Separates what is actually required from what is merely habit.',
      'Finds much cheaper or faster ways to meet the real need.',
      'Gives you an argument people can check, rather than an appeal to "best practice".',
    ],
    howTo: [
      'Name the practice or assumption you want to examine, and the outcome it is meant to protect.',
      'List the facts underneath it that you can verify: the risk, the cost, the physical or legal constraint.',
      'Throw away everything that is only "how it’s done here" or "how others do it".',
      'Rebuild: what is the simplest way to protect that outcome, designed from those facts alone?',
      'Compare the rebuilt design with the current one, openly, with the people who own it.',
      'Keep any part of the old practice that encodes a lesson you hadn’t found yet.',
    ],
    howToRead: [
      'Facts are things you could measure or look up. Opinions and conventions are not facts, however widely shared.',
      'If the rebuilt version looks like the original, good: now you know why it exists.',
    ],
    tips: [
      'Ask "why?" until you reach a physical, legal or economic constraint, then stop.',
      'Write the facts on one side of a page and the assumptions on the other. The second list is usually longer.',
    ],
  },
  'second-order-thinking': {
    benefits: [
      'Catches the cost that arrives months later: operations, upgrades, licences, skills.',
      'Exposes how other teams will react, which is often where a plan breaks.',
      'Makes trade-offs explicit, so the decision is made knowingly.',
    ],
    howTo: [
      'State the decision and the first-order effect you expect.',
      'Ask "and then what?" for the team that will run it.',
      'Ask it again for the teams that depend on it, and for the budget.',
      'Look one to two years ahead: on-call load, upgrades, skills, data gravity, licence growth.',
      'Mark the effects that are hard to undo and plan mitigations for the worst one.',
      'Decide, and write the second-order effects into the decision record so you can check them later.',
    ],
    howToRead: [
      'Read the tree left to right: each branch is an immediate effect, each leaf what follows from it.',
      'Leaves that land on another team, or on next year’s budget, are the ones first-order thinking misses.',
    ],
    tips: [
      'Second-order effects are often the opposite of the first: a feature that drives engagement also drives support load.',
      'Ask the team that will operate the thing; they see second-order effects first.',
    ],
  },
  'the-map-is-not-the-territory': {
    benefits: [
      'Stops decisions being made on a picture that has drifted from reality.',
      'Makes you ask what a dashboard, diagram or report leaves out.',
      'Keeps models useful by updating them when the territory changes.',
    ],
    howTo: [
      'Name the map you are relying on: a dashboard, a diagram, a plan, a summary.',
      'Ask what it leaves out, and when it was last checked against reality.',
      'Go and look at the territory: logs, real traffic, the actual pipeline, a conversation with users.',
      'Note where map and territory differ.',
      'Update the map, or add a warning to it, rather than explaining reality away.',
    ],
    variations: [
      ['Gemba walk', 'Lean’s version: go to the place where the work happens and watch it.'],
      ['Proxy metrics', 'A metric is a map of the outcome you care about. When people optimise the metric, map and territory drift apart.'],
    ],
    tips: [
      'Put a "last verified" date on architecture diagrams and runbooks.',
      'When two maps disagree, that is the cheapest place to find out what is really going on.',
    ],
  },
  'thought-experiments': {
    benefits: [
      'Explores risks and designs before anything is built or broken.',
      'Costs nothing but a whiteboard and an hour.',
      'Gives the team a shared picture of how the system behaves at its limits.',
    ],
    howTo: [
      'Pose a sharp "what if?": ten times the traffic, a region gone, an agent with admin rights, a key supplier lost.',
      'Walk through what happens first, then next, step by step.',
      'Note where the reasoning gets uncertain; those are the questions worth testing.',
      'Turn the insights into tests, limits, alerts or design changes.',
      'Confirm the important conclusions with data, a load test or a game day.',
    ],
    variations: [
      ['Game day', 'Run the thought experiment for real, in a controlled way, by injecting the failure.'],
      ['Tabletop exercise', 'Walk an incident scenario through with the people who would respond, without touching systems.'],
    ],
    tips: [
      'Push the scenario to an extreme first; the weak point shows up sooner.',
      'Write down the predicted outcome before testing, so you learn how good your mental model was.',
    ],
  },
  'occams-razor': {
    benefits: [
      'Speeds up debugging by testing the likeliest causes first.',
      'Keeps designs simpler and cheaper to run.',
      'Reduces arguments about elaborate theories with no evidence.',
    ],
    howTo: [
      'List the competing explanations or designs.',
      'For each, count the assumptions it needs to be true.',
      'Test the one with the fewest assumptions first, quickly.',
      'If it is ruled out, move to the next simplest.',
      'Keep evidence, not elegance, as the final judge.',
    ],
    howToRead: [
      'Shorter bars are better first guesses, not proven answers.',
      'If a simple explanation keeps failing tests, that is evidence the problem really is complex.',
    ],
    tips: [
      '"What changed?" is the simplest question in incident triage and the most often skipped.',
      'For designs, prefer the option with fewer moving parts unless you can name the need the extra parts meet.',
    ],
  },
  'hanlons-razor': {
    benefits: [
      'Keeps relationships between teams intact after something goes wrong.',
      'Points you at the system gap that made the mistake easy, which you can fix.',
      'Gets you to the facts faster, because people don’t become defensive.',
    ],
    howTo: [
      'Notice the moment you assume someone acted on purpose.',
      'List the simpler explanations: missing information, unclear ownership, time pressure, a confusing tool.',
      'Ask a curious question: "what did you see when you made that change?"',
      'Find the gap in the system that allowed it.',
      'Fix the gap: a check, a clearer owner, a better default.',
    ],
    tips: [
      'Assume good intent, but verify facts. The two are compatible.',
      'In security incidents, run a proper investigation as well; the razor is a default, not a conclusion.',
    ],
  },
  'falsification': {
    benefits: [
      'Protects you from confirmation bias, especially about your own ideas.',
      'Finds the weak point of a design before production does.',
      'Makes evaluations honest: a test that cannot fail tells you nothing.',
    ],
    howTo: [
      'State the claim precisely: "the new cache cuts p95 latency by 30% under peak load".',
      'Write down what result would prove it wrong.',
      'Design the test most likely to produce that result.',
      'Run it, ideally with someone sceptical choosing the cases.',
      'If the claim survives, trust it more. If not, change it.',
    ],
    variations: [
      ['Red team', 'Give a team the job of breaking the plan or the system.'],
      ['Holdout set', 'Evaluate an AI model on cases it has never seen, chosen by someone else.'],
    ],
    tips: [
      'Reward the person who finds the flaw, publicly.',
      'Be suspicious of any pilot where every result was positive.',
    ],
  },
  'compounding': {
    benefits: [
      'Justifies small, steady investments that never win a priority fight on their own.',
      'Shows why debt, flakiness and toil must be tackled early.',
      'Changes the question from "is this worth it this sprint?" to "what does this become in a year?"',
    ],
    howTo: [
      'Estimate the small gain or loss per week, per person or per change.',
      'Multiply it by the people and the frequency it affects.',
      'Project it over a year or three, compounding rather than adding.',
      'Compare with the one-off cost of the improvement.',
      'Start the compounding improvements first; their benefit grows the longer they run.',
    ],
    howToRead: [
      'The lines barely differ for the first months, then separate fast. That early sameness is why compounding is underrated.',
      'The bottom line is the same maths working against you.',
    ],
    tips: [
      'Learning compounds too: an hour a week on fundamentals is worth more than a crash course.',
      'Look for things that make the next improvement easier; those compound twice.',
    ],
  },
  'bayesian-updating': {
    benefits: [
      'Moves your confidence by the right amount as evidence arrives, no more and no less.',
      'Makes reasoning visible: everyone can see the prior and what shifted it.',
      'Stops both overreaction to one data point and stubbornness against strong evidence.',
    ],
    howTo: [
      'Write your prior: your honest starting probability, based on base rates.',
      'For each new piece of evidence, ask how much more likely it is if the hypothesis is true than if it is false.',
      'Strong evidence moves you a lot, weak evidence a little.',
      'Update and write down the new estimate.',
      'Repeat as evidence arrives, and stop when the decision would no longer change.',
    ],
    howToRead: [
      'Each bar is the confidence after one more piece of evidence. The size of each step reflects how telling that evidence was.',
    ],
    tips: [
      'Base rates matter: most incidents follow a change, so start there.',
      'Say numbers out loud ("about 70%"); it makes updating easier than "probably".',
    ],
  },
  'regression-to-the-mean': {
    benefits: [
      'Stops you crediting a change for an improvement that would have happened anyway.',
      'Prevents unfair praise and blame after one unusual period.',
      'Leads to fairer experiments with baselines and controls.',
    ],
    howTo: [
      'Notice when you are reacting to an extreme result: best month, worst week.',
      'Expect the next period to be closer to average, whatever you do.',
      'Compare with a baseline, or a group that did not get the change.',
      'Look at several periods before and after, not one.',
      'Only then credit or blame the intervention.',
    ],
    howToRead: [
      'The spike falls back to the average line on its own. A fix shipped at the peak will look like it worked.',
    ],
    tips: [
      'Be wary of any process introduced right after a disaster; it will look effective.',
      'Rank teams on several periods, not their best or worst.',
    ],
  },
  'law-of-large-numbers': {
    benefits: [
      'Tells you when a result is solid enough to act on.',
      'Prevents rollouts based on a lucky pilot.',
      'Sets sensible sample sizes for tests, evaluations and surveys.',
    ],
    howTo: [
      'Before trusting a rate or average, check how many cases it rests on.',
      'Decide in advance how many samples you need for the decision.',
      'Plot the running result as data arrives and watch it settle.',
      'Act once it has stabilised, not on the first swing.',
    ],
    howToRead: [
      'Early results swing wildly around the true rate, then settle. Decisions taken on the left of the chart are mostly luck.',
    ],
    tips: [
      'Hundreds of evaluation cases, not tens, for AI models.',
      'Small teams have noisy metrics; compare over longer periods.',
    ],
  },
  'reductio-ad-absurdum': {
    benefits: [
      'Finds the hidden limit in a rule before reality does.',
      'Turns vague disagreements into specific, testable boundaries.',
      'Improves policies by showing where they stop making sense.',
    ],
    howTo: [
      'State the rule or claim exactly.',
      'Apply it to a bigger, smaller or more extreme case.',
      'Keep going until the result is clearly absurd or impossible.',
      'Find the point where it broke; that is the rule’s real limit.',
      'Rewrite the rule with that limit built in.',
    ],
    tips: [
      'Use it on your own proposals first; it is gentler than having others do it.',
      'Aim at the idea, never the person who proposed it.',
    ],
  },
  'rapoports-rules': {
    benefits: [
      'Gets your critique heard rather than defended against.',
      'Proves you understood the proposal, which often reveals you didn’t.',
      'Keeps reviews constructive and relationships intact.',
    ],
    howTo: [
      'Restate the other position so well its author says "I wish I’d put it that way".',
      'List the points you agree with.',
      'Say what you learned from it.',
      'Only then raise your concerns, specifically and with reasons.',
    ],
    tips: [
      'In written reviews, open with a one-line summary of the design in your own words.',
      'If you can’t do step one, ask questions until you can.',
    ],
  },
  'sturgeons-law': {
    benefits: [
      'Sets realistic expectations when scanning tools, ideas or candidates.',
      'Encourages fast, cheap screening so effort goes to the few good options.',
      'Reduces disappointment and cynicism when most options are mediocre.',
    ],
    howTo: [
      'Agree a few clear quality criteria before you look.',
      'Screen quickly against them; most options drop out.',
      'Spend real evaluation time only on the survivors.',
      'Trial the best one or two in real conditions.',
    ],
    howToRead: [
      'Each stage of the funnel is cheaper per item than the next. Put the cheap filters first.',
    ],
    tips: [
      'It applies to your own backlog too: most ideas on it will never be worth doing.',
      'Don’t dismiss a whole category; the good tenth can be excellent.',
    ],
  },
  'normal-distribution': {
    benefits: [
      'Tells you when an average and a standard deviation describe data well.',
      'Gives quick rules of thumb: about 68% within one standard deviation, 95% within two.',
      'Helps you spot data that is not normal, which matters even more.',
    ],
    howTo: [
      'Plot the data as a histogram before summarising it.',
      'Check it is roughly symmetric and single-peaked.',
      'If so, report the mean and standard deviation.',
      'If not (skewed, fat-tailed, two peaks), report percentiles and investigate the shape.',
    ],
    howToRead: [
      'Most values sit near the middle; extreme values are rare and fall away fast on both sides.',
      'Latency, cost and incident impact rarely look like this; they have long right tails.',
    ],
    tips: [
      'Averages of many samples tend to be normal even when the raw data isn’t (the central limit theorem).',
    ],
  },
  'power-laws': {
    benefits: [
      'Shows where effort pays most: the few biggest items.',
      'Explains why averages mislead for spend, traffic and incidents.',
      'Helps you design for the extremes that actually break systems.',
    ],
    howTo: [
      'Sort the items by size: services by cost, customers by traffic, causes by incidents.',
      'Plot them; a power law shows a few giants and a long tail.',
      'Focus on the head first.',
      'Design limits and capacity for the largest item, not the average.',
      'Revisit regularly; the head changes over time.',
    ],
    howToRead: [
      'The first bar is bigger than the last several combined. That is the signature of a power law.',
    ],
    tips: [
      'Use a log scale when the tail is too small to see.',
      'Your largest tenant will grow faster than you plan for.',
    ],
  },
  'fat-tailed-processes': {
    benefits: [
      'Makes you plan for the rare, huge event that dominates outcomes.',
      'Explains why the worst outage, not the average one, defines your reputation.',
      'Pushes you to cap exposure rather than predict.',
    ],
    howTo: [
      'Look at the extremes in your data: worst latency, biggest bill, longest outage.',
      'Ask how much worse the next extreme could be; assume it can exceed the record.',
      'Cap the downside: limits, budgets, circuit breakers, blast-radius boundaries.',
      'Keep headroom for the tail, not the average.',
      'Rehearse the extreme case.',
    ],
    howToRead: [
      'Far to the right, the bell curve says "almost never". The fat tail says "now and then", and those events are huge.',
    ],
    tips: [
      'Percentiles (p99, p99.9) are a better guide than averages here.',
      'Ask "what is the worst that can happen?" before "what usually happens?"',
    ],
  },
  'central-limit-theorem': {
    benefits: [
      'Explains why averages over many samples are stable and roughly normal.',
      'Lets you estimate how reliable an average is from the sample size.',
      'Reminds you that a stable average says nothing about the tail.',
    ],
    howTo: [
      'Take many independent samples and average each group.',
      'Expect those averages to cluster in a bell shape, even if raw values are skewed.',
      'Use the spread of the averages to put a margin of error on the result.',
      'Check the raw distribution separately for tail risk.',
    ],
    howToRead: [
      'The skewed dashed curve is the raw data. The narrow bell is the distribution of averages of many samples.',
    ],
    tips: [
      'The margin of error shrinks with the square root of the sample size: four times the data halves it.',
    ],
  },
  'six-sigma': {
    benefits: [
      'Gives a common language and toolkit for reducing defects.',
      'Focuses on variation, the usual root of quality problems.',
      'Measures improvement in a way everyone can check.',
    ],
    howTo: [
      'Define the defect and the customer requirement it violates.',
      'Measure how often it happens and how much the process varies.',
      'Analyse the sources of variation with data.',
      'Improve the process to remove or reduce them.',
      'Control: put checks in place so it stays improved.',
    ],
    howToRead: [
      'Both processes are centred on target. The narrow one fits many standard deviations inside the limits, so defects are vanishingly rare.',
    ],
    variations: [
      ['DMAIC', 'Define, Measure, Analyse, Improve, Control: the improvement cycle for an existing process.'],
      ['Lean Six Sigma', 'Combines variation reduction with Lean’s focus on flow and waste.'],
    ],
    tips: [
      'Use it for stable, repeatable work, not exploration.',
      'Start with a control chart to see whether the process is stable at all.',
    ],
  },
  'simpsons-paradox': {
    benefits: [
      'Prevents wrong conclusions from aggregated comparisons.',
      'Makes comparisons between teams and models fair.',
      'Points to the hidden factor that actually drives the result.',
    ],
    howTo: [
      'Before comparing aggregates, ask what groups the data contains.',
      'Split it by the factor most likely to differ: difficulty, size, segment, region.',
      'Compare within each group.',
      'If the within-group answer differs from the total, report both and explain the mix.',
    ],
    howToRead: [
      'Team A wins in each segment but loses overall, because it takes on far more hard tickets.',
    ],
    tips: [
      'Always ask "compared on what mix of work?"',
      'Record the segment with each data point so you can split it later.',
    ],
  },
  'paradigm-shift': {
    benefits: [
      'Helps you recognise when the old rules have stopped working.',
      'Encourages experiments with the new model before the old one collapses.',
      'Explains why experts often adopt last: their expertise is in the old paradigm.',
    ],
    howTo: [
      'Notice anomalies: problems the old approach keeps failing to solve.',
      'Write down the assumptions the current approach depends on.',
      'Ask which of them a new technology or economics has broken.',
      'Run small experiments with the new model alongside the old.',
      'Shift investment once the new curve clearly overtakes the old.',
    ],
    howToRead: [
      'Each approach follows an S-curve: slow start, rapid gains, plateau. The new one usually starts below the old.',
    ],
    tips: [
      'Be sceptical of hype; most trends are not paradigm shifts.',
      'Listen to newcomers; they don’t carry the old assumptions.',
    ],
  },
  'lateral-thinking': {
    benefits: [
      'Breaks out of the usual solution when logic keeps returning to it.',
      'Finds cheap fixes by changing the problem rather than solving it head-on.',
      'Brings in ideas from other fields.',
    ],
    howTo: [
      'State the problem and the obvious solution.',
      'Challenge an assumption: what if we didn’t need this at all?',
      'Reframe: what is the person really trying to achieve?',
      'Borrow from an unrelated field or use a random prompt.',
      'Collect the ideas, then evaluate them logically as a separate step.',
    ],
    tips: [
      'Ask "how would a different industry solve this?"',
      'The best lateral ideas often change perception, not performance.',
    ],
  },
  'divergent-vs-convergent-thinking': {
    benefits: [
      'Produces more and better options before choosing.',
      'Prevents early criticism from killing good ideas.',
      'Ends sessions with a decision, not just a list.',
    ],
    howTo: [
      'Frame the question clearly.',
      'Diverge: generate many options without judging them.',
      'Pause, and announce the switch.',
      'Converge: group, compare against agreed criteria, and choose.',
      'Record what was chosen and why.',
    ],
    howToRead: [
      'The number of options in play widens, then narrows. The switch point should be deliberate and visible.',
    ],
    variations: [
      ['Double diamond', 'Two rounds: diverge and converge on the problem, then on the solution.'],
    ],
    tips: [
      'Time-box each phase.',
      'Use silent writing for divergence so quieter people contribute.',
    ],
  },
  'binary-search': {
    benefits: [
      'Finds the culprit in a handful of steps, even across hundreds of changes.',
      'Replaces guesswork with a procedure anyone can follow.',
      'Can be fully automated.',
    ],
    howTo: [
      'Find a known good point and a known bad point.',
      'Write a quick, reliable test that tells good from bad.',
      'Test the midpoint.',
      'Keep the half that contains the change from good to bad.',
      'Repeat until one change is left.',
      'Automate with git bisect and the test script.',
    ],
    howToRead: [
      'Each test halves the search space: 200 suspects need only about 8 tests.',
    ],
    tips: [
      'A flaky test ruins a bisect; make the check deterministic first.',
      'It works for configs, feature flags and data ranges as well as commits.',
    ],
  },
  'divide-and-conquer': {
    benefits: [
      'Makes overwhelming problems manageable.',
      'Lets teams work in parallel.',
      'Delivers value in pieces rather than all at the end.',
    ],
    howTo: [
      'Define the whole problem and the outcome.',
      'Split it into parts with clear boundaries and few dependencies.',
      'Split again until each part fits a small team and a short time.',
      'Solve and deliver the parts independently.',
      'Integrate early and often; test the joins.',
    ],
    tips: [
      'Split along boundaries that will stay stable, or the parts will keep colliding.',
      'Make one person responsible for the integration.',
    ],
  },
  'making-mistakes': {
    benefits: [
      'Makes people report problems early, while they are cheap.',
      'Turns failures into shared learning instead of hidden shame.',
      'Encourages sensible experiments.',
    ],
    howTo: [
      'Classify the mistake: where does it sit between blameworthy and praiseworthy?',
      'For deviations from known practice, coach and clarify expectations.',
      'For process or task failures, fix the system.',
      'For intelligent failures from planned experiments, share what was learned.',
      'Make small mistakes cheap: feature flags, sandboxes, staged rollouts.',
    ],
    howToRead: [
      'Most failures sit in the middle of the spectrum: caused by systems and complexity, not carelessness.',
    ],
    tips: [
      'Leaders go first: share your own mistakes.',
      'Celebrate the learning, not the failure.',
    ],
  },
  'sensitivity-analysis': {
    benefits: [
      'Shows which assumptions actually drive the result.',
      'Focuses research and validation where it matters.',
      'Reveals fragile decisions before you commit.',
    ],
    howTo: [
      'Build the simple model: cost, capacity, benefit.',
      'List every key assumption.',
      'Vary each one up and down by a realistic amount, one at a time.',
      'Record how much the result moves.',
      'Rank the assumptions by impact and validate the top ones.',
    ],
    howToRead: [
      'Longer bars are the assumptions that move the answer most. Spend your research time there.',
    ],
    variations: [
      ['Tornado chart', 'The bars sorted from biggest to smallest swing; it looks like a tornado.'],
      ['Scenario analysis', 'Change several assumptions together to describe coherent futures.'],
    ],
    tips: [
      'If a small change flips the decision, prefer the option that is robust either way.',
    ],
  },
  'randomness': {
    benefits: [
      'Stops teams chasing noise.',
      'Saves effort for real signals.',
      'Encourages deliberate use of randomness where it helps.',
    ],
    howTo: [
      'Learn the normal range of the metric by plotting several weeks.',
      'React only to points outside that range, or to sustained patterns.',
      'Treat clusters inside the range as noise until proven otherwise.',
      'Use randomness on purpose: random sampling, jitter, randomised tests.',
    ],
    howToRead: [
      'The line wanders and even clusters, yet never leaves the normal band. That is what randomness looks like.',
    ],
    tips: [
      'Random data has more streaks and clusters than people expect.',
      'Control charts formalise this; see common-cause variation.',
    ],
  },
  'probabilistic-thinking': {
    whenToUse: 'Forecasting dates and costs, assessing risk, and any decision made under uncertainty.',
    benefits: [
      'Communicates uncertainty honestly instead of false precision.',
      'Lets people plan around risk rather than be surprised by it.',
      'Makes forecasts checkable, so you can get better at them.',
    ],
    howTo: [
      'Replace single answers with ranges and probabilities.',
      'Start from base rates: how did similar work go before?',
      'Adjust for what is different this time.',
      'Name the main risks driving the uncertainty.',
      'Update as evidence arrives, and say so.',
      'Track how your forecasts turned out to calibrate.',
    ],
    howToRead: [
      'Each bar is the chance of finishing by that date. The forecast is the whole curve, not one date.',
    ],
    tips: [
      'Say "70% by the 30th" rather than "the 30th".',
      'Pick the date that matches the risk you can accept, not the most likely one.',
    ],
    watchOut: 'Precise-sounding probabilities can hide guesses. Show your reasoning and update openly.',
    related: ['bayesian-updating', 'expected-value', 'confidence-interval'],
  },
};

export const FIGURES: Record<string, FigureSpec[]> = {
  'inversion': [{
    kind: 'tree', label: 'Inversion: ways to guarantee a migration fails, each turned into a guardrail',
    caption: 'Illustrative inversion: ask how to guarantee failure, then turn each answer into a guardrail.',
    root: 'How would we guarantee the migration fails?',
    branches: [
      { label: 'No way to roll back', leaves: ['Rehearse rollback in staging'] },
      { label: 'Cut over everything at once', leaves: ['Migrate in waves of 10%'] },
      { label: 'Nobody watching the right metrics', leaves: ['Agree dashboards and alerts first'] },
      { label: 'Data drifts between old and new', leaves: ['Run reconciliation checks nightly'] },
    ],
  }],
  'arguing-from-first-principles': [{
    kind: 'flow', label: 'First principles applied to a weekly change board',
    caption: 'Illustrative example: rebuilding a weekly change-approval board from first principles.',
    steps: [
      { title: 'Current practice', text: 'Every change waits for a weekly board' },
      { title: 'Strip to facts', text: 'Risk comes from untested, large, irreversible changes' },
      { title: 'Rebuild', text: 'Automated tests, small changes, instant rollback; board only for one-way doors' },
      { title: 'Compare openly', text: 'Same risk protected, days of waiting removed' },
    ],
    highlight: 2,
  }],
  'second-order-thinking': [{
    kind: 'tree', label: 'First and second-order effects of adopting a service mesh',
    caption: 'Illustrative example: first-order effects (middle) and what follows from them (right).',
    root: 'Adopt a service mesh',
    branches: [
      { label: '1st: mutual TLS everywhere', leaves: ['2nd: certificate rotation becomes on-call work', '2nd: compliance audit gets easier'] },
      { label: '1st: traffic shifting for releases', leaves: ['2nd: canary releases become routine'] },
      { label: '1st: a new control plane to run', leaves: ['2nd: upgrades every quarter', '2nd: new skills to hire for'] },
    ],
  }],
  'the-map-is-not-the-territory': [{
    kind: 'compare', label: 'The map compared with the territory',
    caption: 'Illustrative: what an architecture diagram shows, and what the running system actually holds.',
    left: { title: 'The map: architecture diagram', items: ['Five services, neat arrows', 'One database', 'Traffic flows left to right', 'Last updated 18 months ago'] },
    right: { title: 'The territory: the running system', items: ['Seven services, one nobody owns', 'A second database for reports', 'A cron job calling the API every minute', 'Retries doubling load at peak'] },
    better: 'right',
  }],
  'thought-experiments': [{
    kind: 'flow', label: 'A thought experiment about ten times the traffic',
    caption: 'Illustrative thought experiment, walked step by step and ending in a test.',
    steps: [
      { title: 'What if traffic grew 10×?' },
      { title: 'Database connections run out first', text: 'Pool is sized for 2× peak' },
      { title: 'Queue backs up; retries amplify load', text: 'A small slowdown becomes an outage' },
      { title: 'Test it', text: 'Load test at 3×; add pooling and retry budgets' },
    ],
    highlight: 3,
  }],
  'occams-razor': [{
    kind: 'bars', label: 'Assumptions needed by each explanation of an outage',
    caption: 'Illustrative triage: the number of extra assumptions each explanation needs. Test the shortest bar first.',
    bars: [
      { label: 'Config change deployed at 14:02', value: 1 },
      { label: 'Expired certificate', value: 1 },
      { label: 'Kernel bug in the new image', value: 3 },
      { label: 'Cloud provider fault in one zone', value: 4 },
      { label: 'Coordinated attack', value: 6 },
    ],
    fmt: v => `${v} ${v === 1 ? 'assumption' : 'assumptions'}`, highlight: [0, 1],
  }],
  'hanlons-razor': [{
    kind: 'compare', label: 'Assuming malice compared with assuming a system gap',
    caption: 'Illustrative: two readings of the same broken dependency, and where each leads.',
    left: { title: 'Assume malice', items: ['"They broke our API on purpose"', 'Escalate to managers', 'People get defensive; facts get hidden', 'Same thing happens next quarter'] },
    right: { title: 'Assume a gap in the system', items: ['"What did they know when they changed it?"', 'Find the missing contract test', 'Add the test and an owner', 'The whole class of breakage stops'] },
    better: 'right',
  }],
  'falsification': [{
    kind: 'compare', label: 'A confirming test compared with a falsifying test',
    caption: 'Illustrative: two ways to test the claim "the new cache cuts latency by 30%".',
    left: { title: 'Confirming (a demo)', items: ['Warm cache, favourite endpoint', 'Quiet afternoon traffic', 'Result: 45% faster', 'Learned: almost nothing'] },
    right: { title: 'Falsifying (a real test)', items: ['Cold start, mixed endpoints', 'Replayed peak traffic', 'Result: 18% faster, worse on writes', 'Learned: where it helps and where it doesn’t'] },
    better: 'right',
  }],
  'compounding': [{
    kind: 'curve', label: 'One percent better each week compared with linear gains and one percent worse',
    caption: 'Illustrative: three years of 1% a week, compounding, compared with adding the same 1% of the start each week, and with 1% decay.',
    xTitle: 'Weeks (three years)', yTitle: 'Capability vs today', yMax: 5,
    series: [
      { label: '1% better each week (≈4.7×)', f: x => 1.01 ** (156 * x) },
      { label: 'Linear: +1% of start (≈2.6×)', f: x => 1 + 1.56 * x, muted: true },
      { label: '1% worse each week (≈0.2×)', f: x => 0.99 ** (156 * x), muted: true },
    ],
  }],
  'bayesian-updating': [{
    kind: 'bars', label: 'Confidence that a deploy caused an incident, updated with each piece of evidence',
    caption: 'Illustrative incident diagnosis: confidence that the 14:00 deploy caused the errors, after each piece of evidence.',
    bars: [
      { label: 'Prior: most incidents follow a change', value: 40 },
      { label: '+ errors began 3 minutes after deploy', value: 70 },
      { label: '+ the diff touches the failing endpoint', value: 85 },
      { label: '+ rollback in staging clears the error', value: 96 },
    ],
    unit: '%', max: 100,
  }],
  'regression-to-the-mean': [{
    kind: 'curve', label: 'An unusual spike returning to the average on its own',
    caption: 'Illustrative weekly error counts. The spike falls back without help, so a fix shipped at the peak looks more effective than it was.',
    xTitle: 'Weeks', yTitle: 'Errors per week',
    series: [
      { label: 'Weekly errors', f: x => 0.42 + 0.55 * noise(x) + 0.42 * gauss(x, 0.45, 0.022) },
      { label: 'Long-run average', f: () => 0.42, muted: true },
    ],
    marks: [{ x: 0.47, label: 'Fix shipped here' }],
  }],
  'law-of-large-numbers': [{
    kind: 'curve', label: 'An observed success rate settling to the true rate as samples grow',
    caption: 'Illustrative: the running success rate of an AI evaluation as cases are added. Early swings are luck; the line settles near the true rate.',
    xTitle: 'Number of cases evaluated', yTitle: 'Observed success rate',
    series: [
      { label: 'Running rate', f: x => 0.6 + 0.34 * Math.sin(34 * x) * Math.exp(-6 * x) },
      { label: 'True rate (60%)', f: () => 0.6, muted: true },
    ],
    notes: [{ x: 0.12, y: 0.1, text: 'Ten cases: anywhere from 30% to 90%', anchor: 'start' }],
  }],
  'reductio-ad-absurdum': [{
    kind: 'flow', label: 'Following "more developers make us faster" to its extreme',
    caption: 'Illustrative: taking a rule to its extreme to find its real limit.',
    steps: [
      { title: 'Rule', text: 'More developers make the project faster' },
      { title: 'Ten developers', text: 'Faster, if the work splits cleanly' },
      { title: 'A thousand developers', text: 'Coordination swamps the work; nothing ships' },
      { title: 'Bounded rule', text: 'Add people only to work that can be split' },
    ],
    highlight: 3,
  }],
  'rapoports-rules': [{
    kind: 'flow', label: "Rapoport’s four rules in order",
    caption: 'The four steps, in order. Most critique skips straight to the last one.',
    steps: [
      { title: 'Restate', text: 'So well the author wishes they’d said it' },
      { title: 'Agree', text: 'List the points you agree with' },
      { title: 'Learn', text: 'Say what you learned from it' },
      { title: 'Then rebut', text: 'Raise your concerns, specifically' },
    ],
    highlight: 3,
  }],
  'sturgeons-law': [{
    kind: 'pyramid', funnel: true, label: 'Screening a hundred options down to two',
    caption: 'Illustrative screening of observability tools: cheap filters first, real trials only for the few that remain.',
    levels: [
      { title: '100 found', text: 'A search and a few recommendations' },
      { title: '30 pass a quick screen', text: 'Meets must-haves: SSO, data residency, pricing model' },
      { title: '8 worth a closer look', text: 'Docs, demo, a reference call' },
      { title: '2 trialled', text: 'Two weeks on real services' },
    ],
  }],
  'normal-distribution': [{
    kind: 'curve', label: 'A normal distribution with the mean and one standard deviation marked',
    caption: 'The bell curve: symmetric, with about 68% of values within one standard deviation of the mean and 95% within two.',
    xTitle: 'Value', yTitle: 'How often', yMax: 1.2,
    series: [{ label: 'Normal distribution', f: x => gauss(x, 0.5, 0.13) }],
    marks: [{ x: 0.37, label: '−1σ' }, { x: 0.5, label: 'mean' }, { x: 0.63, label: '+1σ' }],
    notes: [{ x: 0.5, y: 0.3, text: '≈68% of values' }],
  }],
  'power-laws': [{
    kind: 'bars', label: 'Monthly cloud spend by service, showing a power law',
    caption: 'Illustrative monthly cloud spend by service: one service is bigger than the rest combined, then a long tail.',
    bars: [
      { label: 'Data platform', value: 46 }, { label: 'Search', value: 17 }, { label: 'API gateway', value: 9 },
      { label: 'Notifications', value: 6 }, { label: 'Billing', value: 4 }, { label: '23 other services', value: 18 },
    ],
    unit: '%', highlight: [0],
  }],
  'fat-tailed-processes': [{
    kind: 'curve', label: 'A fat-tailed distribution compared with a normal one',
    caption: 'Illustrative: how often events of each size occur. Far to the right the bell curve says "never"; the fat tail says "now and then".',
    xTitle: 'Size of event', yTitle: 'How often',
    series: [
      { label: 'Fat-tailed', f: x => 0.95 / (1 + ((x - 0.12) / 0.09) ** 2) },
      { label: 'Normal', f: x => gauss(x, 0.12, 0.09), muted: true },
    ],
    marks: [{ x: 0.7, label: 'Rare but real' }],
  }],
  'central-limit-theorem': [{
    kind: 'curve', label: 'A skewed distribution and the narrow bell of its sample averages',
    caption: 'Illustrative: raw build times are skewed (dashed); averages of 30 builds at a time form a narrow bell around the true mean.',
    xTitle: 'Build time', yTitle: 'How often', yMax: 1.15,
    series: [
      { label: 'Averages of 30 builds', f: x => gauss(x, 0.3, 0.035) },
      { label: 'Individual builds', f: x => 2.6 * (x / 0.18) * Math.exp(-x / 0.18) * 0.36, muted: true },
    ],
  }],
  'six-sigma': [{
    kind: 'curve', label: 'A three-sigma and a six-sigma process against the same limits',
    caption: 'Illustrative: two processes centred on target. The six-sigma one is so narrow that almost nothing falls outside the limits.',
    xTitle: 'Measured value', yTitle: 'How often', yMax: 1.2,
    series: [
      { label: 'Six-sigma process', f: x => gauss(x, 0.5, 0.05) },
      { label: 'Three-sigma process', f: x => 0.5 * gauss(x, 0.5, 0.1), muted: true },
    ],
    marks: [{ x: 0.2, label: 'Lower limit' }, { x: 0.8, label: 'Upper limit' }],
  }],
  'simpsons-paradox': [{
    kind: 'bars', label: 'Resolution rates by segment and overall for two teams',
    caption: 'Illustrative support data. Team A resolves more in both segments but less overall, because 80% of its tickets are hard ones.',
    bars: [
      { label: 'Team A, simple tickets', value: 90 }, { label: 'Team B, simple tickets', value: 85 },
      { label: 'Team A, hard tickets', value: 60 }, { label: 'Team B, hard tickets', value: 55 },
      { label: 'Team A, overall', value: 66 }, { label: 'Team B, overall', value: 79 },
    ],
    unit: '%', max: 100, highlight: [0, 2, 4],
  }],
  'paradigm-shift': [{
    kind: 'curve', label: 'Two S-curves: an old approach plateauing and a new one overtaking it',
    caption: 'Illustrative S-curves: the new approach starts below the old one, then overtakes it once the old rules stop paying off.',
    xTitle: 'Time', yTitle: 'Results',
    series: [
      { label: 'New paradigm', f: x => sigmoid((x - 0.62) * 13) * 0.95 },
      { label: 'Old paradigm', f: x => sigmoid((x - 0.22) * 13) * 0.55, muted: true },
    ],
    marks: [{ x: 0.6, label: 'Old rules start failing' }],
  }],
  'lateral-thinking': [{
    kind: 'compare', label: 'A vertical and a lateral answer to a slow lift',
    caption: 'The classic slow-lift story, and a software version of the same move.',
    left: { title: 'Vertical: solve it head-on', items: ['Make the lift faster', 'Expensive and slow to deliver', 'Software: buy a bigger database for a slow report'] },
    right: { title: 'Lateral: change the problem', items: ['Put mirrors by the lift; the wait feels shorter', 'Cheap and immediate', 'Software: email the report overnight; nobody waits'] },
    better: 'right',
  }],
  'divergent-vs-convergent-thinking': [{
    kind: 'curve', label: 'Options in play widening and then narrowing',
    caption: 'The number of options in play rises while diverging, then falls while converging. The switch should be announced, not drifted into.',
    xTitle: 'Time in the session', yTitle: 'Options in play',
    series: [{ label: 'Options in play', f: x => (x < 0.5 ? 0.08 + 1.7 * x : 0.08 + 1.7 * (1 - x)) }],
    marks: [{ x: 0.5, label: 'Switch: diverge → converge' }],
    notes: [{ x: 0.22, y: 0.75, text: 'Diverge: no judging' }, { x: 0.78, y: 0.75, text: 'Converge: criteria' }],
  }],
  'binary-search': [{
    kind: 'flow', label: 'Binary search through two hundred commits',
    caption: 'Illustrative bisect: each test halves the suspects, so 200 commits need about eight tests.',
    steps: [
      { title: '200 commits between good and bad' },
      { title: 'Test commit 100: good', text: '100 suspects left' },
      { title: 'Test commit 150: bad', text: '50 left' },
      { title: 'Test commit 125: good', text: '25 left' },
      { title: '…four more tests…' },
      { title: 'Commit 131 is the culprit', text: 'Found in 8 tests' },
    ],
    highlight: 5,
  }],
  'divide-and-conquer': [{
    kind: 'tree', label: 'A cloud migration divided into independent parts',
    caption: 'Illustrative breakdown of a cloud migration into parts that teams can deliver separately.',
    root: 'Migrate to the cloud',
    branches: [
      { label: 'Foundations', leaves: ['Accounts and networking', 'Identity and access'] },
      { label: 'Stateless services', leaves: ['Wave 1: internal tools', 'Wave 2: customer APIs'] },
      { label: 'Data', leaves: ['Replicate databases', 'Cut over with a freeze'] },
    ],
  }],
  'making-mistakes': [{
    kind: 'spectrum', label: 'A spectrum of failure from blameworthy to praiseworthy',
    caption: 'Illustrative spectrum of reasons for failure. Most real failures sit in the middle, caused by systems and complexity.',
    left: { title: 'Blameworthy', text: 'Ignored a known rule. Coach and clarify.' },
    right: { title: 'Praiseworthy', text: 'A planned experiment that failed. Share the learning.' },
    marks: [{ at: 0.08, label: 'Skipped review' }, { at: 0.34, label: 'Unclear process' }, { at: 0.58, label: 'Hard task' }, { at: 0.92, label: 'Experiment' }],
  }],
  'sensitivity-analysis': [{
    kind: 'bars', label: 'Swing in a project budget from each assumption',
    caption: 'Illustrative tornado chart: how far a one-year platform budget moves when each assumption changes by a realistic amount.',
    bars: [
      { label: 'User growth ±20%', value: 140 }, { label: 'Storage price ±10%', value: 60 },
      { label: 'Engineer cost ±10%', value: 35 }, { label: 'Support hours ±20%', value: 10 },
    ],
    unit: 'k swing', highlight: [0],
  }],
  'randomness': [{
    kind: 'curve', label: 'A noisy metric wandering inside its normal range',
    caption: 'Illustrative daily error rate. It wanders and even clusters, but never leaves the normal band: nothing here needs investigating.',
    xTitle: 'Days', yTitle: 'Error rate',
    series: [
      { label: 'Daily error rate', f: x => 0.5 + 1.25 * noise(x) },
      { label: 'Top of normal range', f: () => 0.78, muted: true },
      { label: 'Bottom of normal range', f: () => 0.22, muted: true },
    ],
  }],
  'probabilistic-thinking': [{
    kind: 'bars', label: 'Probability of shipping by each date',
    caption: 'Illustrative forecast for a release, as chances rather than a single date. Commit to the date that matches the risk you can accept.',
    bars: [
      { label: 'By 15 June', value: 20 }, { label: 'By 30 June', value: 55 },
      { label: 'By 15 July', value: 80 }, { label: 'By 31 July', value: 95 },
    ],
    unit: '%', max: 100, highlight: [2],
  }],
};
