/**
 * Ready-reckoner content for Decision Making, Problem Solving and Creative Thinking models.
 * Examples are illustrative; any numbers in figures are made up to show the shape of the idea.
 */
import type { ModelDetail } from '../modelDetails';
import type { FigureSpec } from '../modelFigures';

const gauss = (x: number, mu: number, sd: number) => Math.exp(-0.5 * ((x - mu) / sd) ** 2);

export const DETAILS: Record<string, Partial<ModelDetail>> = {
  // ── Decision Making ───────────────────────────────────────────────────
  'circle-of-competence': {
    benefits: [
      'Stops confident mistakes in areas you only half understand.',
      'Shows you exactly who to ask, and when.',
      'Makes it safe for leaders to say "I don’t know", which builds trust.',
    ],
    howTo: [
      'Write down the decision and the knowledge it really depends on: the technology, the domain, the regulation, the people.',
      'For each, mark honestly: I know this deeply, I know some of it, or I don’t know it.',
      'Inside the circle, decide and own it.',
      'At the edge, decide with a second opinion from someone who works there every day.',
      'Outside it, hand the decision to the expert or pair with them, and look for someone who disagrees.',
      'Pick one edge area to grow into each quarter through hands-on work.',
    ],
    howToRead: [
      'The inner ring is where your track record is good and you could teach it. The edge is where you can follow the conversation but not predict the answer.',
      'Your circle is narrower than your job title. Seniority widens what you are responsible for, not what you know.',
    ],
    variations: [
      ['Believability weighting', 'Weight opinions by each person’s track record in that specific area.'],
      ['Know-what-you-don’t-know list', 'Keep a written list of areas you defer on; review it with your team.'],
    ],
    tips: [
      'Ask "have I been right about this kind of thing before, and how would I know?"',
      'Fluency is not competence. AI tools make it easy to sound expert outside your circle.',
    ],
  },
  'expected-value': {
    benefits: [
      'Puts different options on one scale, even when outcomes are uncertain.',
      'Makes the assumptions visible so others can challenge the probabilities.',
      'Stops a vivid best case or worst case from dominating the decision.',
    ],
    howTo: [
      'List the options, including "do nothing".',
      'For each option, list the two to four outcomes that matter.',
      'Give each outcome a rough probability (they should add to 100%) and a value: hours, money or incidents.',
      'Multiply probability by value and add them up for each option.',
      'Check the worst case separately: discard any option whose downside you could not survive.',
      'Decide, and note the probabilities so you can check them later.',
    ],
    howToRead: [
      'Expected value is the average result if you made this choice many times. You only make it once, so look at the spread too.',
      'If a small change in one probability flips the answer, the options are close; decide on other grounds or get more information.',
    ],
    variations: [
      ['Decision tree', 'Draw the choices and chance events as branches when outcomes lead to further decisions.'],
      ['Expected value of information', 'Estimate how much better the decision gets if you learn something first.'],
    ],
    tips: [
      'Rough numbers beat none. Ranges such as 20–40% are fine.',
      'Ask two people to estimate independently, then compare; the gaps show where the real uncertainty is.',
    ],
  },
  'prioritize-by-value-of-information': {
    benefits: [
      'Stops research and spikes that would not change the decision.',
      'Points the team at the one question that matters most.',
      'Shortens the path to a confident decision.',
    ],
    howTo: [
      'Write down the decision and the option you would pick today.',
      'List the uncertainties behind it.',
      'For each, ask: if we learned the answer, could it change our choice? How much would that be worth?',
      'Estimate how long it would take to find out.',
      'Do the high-impact, cheap questions first, often as a one-day spike or a quick test.',
      'Stop researching when no remaining question would change the decision.',
    ],
    howToRead: [
      'Top left of the matrix is where to start: cheap to answer and could change the decision.',
      'Bottom row is curiosity, not research. Park it.',
    ],
    tips: [
      'Write the "if we learn X, we will do Y" rule before running the spike.',
      'Time-box spikes. A spike without a deadline becomes a project.',
    ],
  },
  'simplify': {
    benefits: [
      'Fewer parts means fewer failures and faster changes.',
      'New people understand the system sooner.',
      'Removes running cost and on-call load for things nobody uses.',
    ],
    howTo: [
      'Write the purpose of the system or process in one sentence.',
      'List every part: features, steps, services, configuration options, meetings.',
      'Use data to find what is actually used: traffic, logs, attendance.',
      'Remove, merge or automate the parts that don’t serve the purpose.',
      'Check that a new joiner can explain the result in a few sentences.',
      'Repeat each quarter; complexity grows back.',
    ],
    variations: [
      ['Via negativa', 'Improve by subtracting rather than adding.'],
      ['KISS', 'Keep it simple: choose the simplest design that works.'],
      ['Feature sunsetting', 'Announce, measure and remove features with low use.'],
    ],
    tips: [
      'Deleting code is a feature. Celebrate it in reviews.',
      'Count the steps in a process before and after; the number makes the case.',
    ],
  },
  'local-vs-global-optimum': {
    benefits: [
      'Explains why each team improving its own metric can make the whole slower.',
      'Tells you when to stop tuning and try a different design.',
      'Focuses effort on the end-to-end outcome customers feel.',
    ],
    howTo: [
      'Define the global outcome: lead time to customer, total cost, reliability end to end.',
      'Map the steps that contribute to it and who owns each.',
      'Check whether a local gain moved the bottleneck or just created a queue elsewhere.',
      'When repeated tuning brings smaller and smaller gains, list a few very different designs.',
      'Test the most promising one small before committing.',
    ],
    howToRead: [
      'On the curve, small steps uphill from the left peak can never reach the higher peak on the right: you have to go downhill first.',
      'A local optimum often feels like success. The signal is that every improvement is getting smaller.',
    ],
    tips: [
      'Give teams a shared end-to-end metric, not only their own.',
      'Budget for a temporary dip when switching to a better design, and tell people about it upfront.',
    ],
  },
  'regret-minimization-framework': {
    benefits: [
      'Cuts through analysis paralysis on decisions that numbers can’t settle.',
      'Brings long-term values into a short-term decision.',
      'Makes it easier to accept the risk of failing at something worthwhile.',
    ],
    howTo: [
      'Write the decision and the realistic options.',
      'Picture yourself, or your team, years from now looking back.',
      'For each option, ask: would I regret doing this and failing? Would I regret never trying?',
      'Check the downside: can you afford it if it goes wrong?',
      'Combine the answer with the analysis and decide.',
    ],
    howToRead: [
      'Research on regret suggests that in the short term people regret what they did; over the long term they regret what they didn’t do.',
    ],
    tips: [
      'Use it for career moves, big bets and long projects, not for daily choices.',
      'Pair it with a reversible-vs-irreversible check before acting.',
    ],
  },
  'return-on-investment': {
    benefits: [
      'Lets very different initiatives compete for the same budget.',
      'Gives leadership a number they recognise.',
      'Creates a target to check after delivery.',
    ],
    howTo: [
      'State the investment: what you will build or change, and over what period.',
      'Estimate the full cost: people’s time, licences, infrastructure and ongoing running cost.',
      'Estimate the gain: hours saved, incidents avoided, revenue enabled, cost removed.',
      'Calculate ROI = (gain − cost) ÷ cost, and the payback period.',
      'Use conservative numbers, and show the range.',
      'Measure the actual return after delivery and share what you learned.',
    ],
    howToRead: [
      'The curve dips first (you spend before you gain); the payback point is where it crosses zero.',
      'A long payback is not bad by itself, but it carries more risk that priorities will change first.',
    ],
    variations: [
      ['Payback period', 'How long until the gain covers the cost. Easy to explain.'],
      ['Net present value', 'Discounts future gains, for multi-year investments.'],
    ],
    tips: [
      'Include running costs. Most ROI cases forget the cost of keeping the thing alive.',
      'Count risk reduction even if you have to estimate it: an avoided outage has a value.',
    ],
  },
  'confidence-determines-speed-vs-quality': {
    benefits: [
      'Matches the amount of care to the actual risk.',
      'Speeds up routine work without making risky work careless.',
      'Gives teams a shared language for "how careful should we be here?"',
    ],
    howTo: [
      'Ask two questions: how confident are we in this approach, and how bad is it if we are wrong?',
      'Place the work in the matrix.',
      'High confidence, low impact: ship fast with light review.',
      'Low confidence or high impact: slow down, test more, release gradually, prepare a rollback.',
      'Re-check confidence as evidence arrives, and change speed accordingly.',
    ],
    howToRead: [
      'Top right of the matrix is the danger zone: you feel sure about something that would hurt if you were wrong. Verify before trusting the feeling.',
    ],
    tips: [
      'Base confidence on evidence (tests, past changes, metrics), not familiarity.',
      'For AI-generated changes, treat confidence as low until tests and review say otherwise.',
    ],
  },
  'cost-benefit-analysis': {
    benefits: [
      'Makes the case for an investment checkable by others.',
      'Brings hidden costs, such as running and people time, into view.',
      'Compares options such as build vs buy on the same basis.',
    ],
    howTo: [
      'Define the options, including doing nothing.',
      'List one-off and ongoing costs for each: build, licences, infrastructure, people, risk.',
      'List the benefits: time saved, incidents avoided, revenue, risk reduced.',
      'Put numbers on both over the same period, usually two or three years.',
      'Compare the net benefit and test how sensitive it is to the biggest assumptions.',
      'Decide, and write down the assumptions to check later.',
    ],
    howToRead: [
      'If one option only wins under optimistic assumptions, it doesn’t really win.',
    ],
    variations: [
      ['Build vs buy', 'A common case: include integration, upgrade and exit costs for "buy", and maintenance for "build".'],
      ['Total cost of ownership', 'Counts the full lifetime cost, not just the purchase.'],
    ],
    tips: [
      'Ask the people who will run the thing to estimate the running cost.',
      'Keep the analysis to one page; detail can live in an appendix.',
    ],
  },
  'kepner-tregoe-decision-analysis': {
    benefits: [
      'Removes options that fail a hard requirement before anyone gets attached to them.',
      'Makes trade-offs between WANTs explicit and weighted.',
      'Includes a risk check on the winner, which most scoring methods skip.',
    ],
    howTo: [
      'Write the decision statement: "Choose an observability platform for all services by Q3".',
      'Split the criteria into MUSTs (pass or fail) and WANTs (weighted 1–10).',
      'Drop any option that fails a MUST.',
      'Score the remaining options against each WANT and multiply by the weight.',
      'For the top one or two, list what could go wrong and how likely and serious each risk is.',
      'Choose, and record the reasons.',
    ],
    howToRead: [
      'A high WANT score with serious risks can lose to a slightly lower score with manageable risks.',
    ],
    tips: [
      'Agree MUSTs and weights before looking at options, so nobody tunes them to a favourite.',
      'Keep MUSTs few and truly non-negotiable.',
    ],
  },
  'swot-analysis': {
    benefits: [
      'Brings internal and external views together on one page.',
      'Quick to run with a team and easy to explain to leaders.',
      'A good starting point for strategy and planning.',
    ],
    howTo: [
      'Agree the scope: a team, a platform, a product or a strategic option.',
      'Collect Strengths and Weaknesses (internal, within your control).',
      'Collect Opportunities and Threats (external, outside your control).',
      'Back each item with evidence, and cut anything vague.',
      'Cross the quadrants: use strengths to seize opportunities, fix weaknesses that threats would exploit.',
      'Turn the top items into owned actions.',
    ],
    howToRead: [
      'Left column helps you, right column hurts you. Top row is inside your control, bottom row isn’t.',
    ],
    variations: [
      ['TOWS matrix', 'Crosses the quadrants to generate strategies: S-O, W-O, S-T and W-T.'],
      ['SOAR', 'Strengths, Opportunities, Aspirations, Results: a more forward-looking version.'],
    ],
    tips: [
      'Limit each quadrant to five items. Long lists hide what matters.',
      'Ask customers or other teams for the weaknesses; you won’t see all of yours.',
    ],
  },
  'cynefin-framework': {
    benefits: [
      'Stops teams using the wrong approach, such as a big plan for a problem that needs experiments.',
      'Gives a shared language for how certain a situation really is.',
      'Helps leaders change style as situations change.',
    ],
    howToRead: [
      'Clear and Complicated (right) are ordered: cause and effect can be known in advance. Complex and Chaotic (left) are not.',
      'The boundary between Clear and Chaotic is a cliff: complacency in a "simple" area can tip it into crisis.',
      'Situations move between domains. An outage starts Chaotic and becomes Complicated once stable.',
    ],
    variations: [
      ['Estuarine mapping', 'Snowden’s later method for mapping constraints and what is easy or hard to change.'],
      ['Stacey matrix', 'A similar 2×2 using agreement and certainty.'],
    ],
    tips: [
      'Ask "could an expert predict the outcome?" If yes, it is Complicated; if no, it is Complex.',
      'In Complex situations, run several small experiments in parallel and keep the ones that work.',
    ],
  },
  'ooda-loop': {
    benefits: [
      'Keeps teams acting during fast-moving situations instead of waiting for certainty.',
      'Puts orientation, the team’s shared picture, at the centre.',
      'Shortens the time from signal to action.',
    ],
    howToRead: [
      'Speed comes from short loops, not rushing each step. Orientation is where experience and mental models shape what you see.',
      'If you keep acting without the situation improving, your orientation is wrong: step back and rethink.',
    ],
    variations: [
      ['Incident command', 'Roles (lead, scribe, comms) keep the loop running in a big incident.'],
      ['Build–measure–learn', 'The same idea applied to product discovery.'],
    ],
    tips: [
      'Prefer small, reversible actions; they make each loop safe and quick.',
      'Have a scribe record what was observed and tried, so the loop doesn’t repeat itself.',
    ],
  },
  'satisficing-vs-maximising': {
    whenToUse: 'Choosing tools, libraries, vendors or designs where many options would do, and the cost of searching is real.',
    benefits: [
      'Saves time and energy on decisions that don’t deserve them.',
      'Reduces regret and second-guessing after the choice.',
      'Frees attention for the few decisions where the best option really matters.',
    ],
    howTo: [
      'Write down what "good enough" means: the requirements that must be met.',
      'Set a search budget: a day, three options, one meeting.',
      'Take the first option that meets the bar within the budget.',
      'Maximise only when the decision is high-stakes, hard to reverse, and options really differ.',
      'Review later only if the choice falls short of the bar, not because something shinier appeared.',
    ],
    howToRead: [
      'The value of searching grows quickly at first, then flattens. The cost of searching keeps rising. Stop where the gap is widest.',
    ],
    tips: [
      'Agree the bar before looking, so new options don’t keep moving it.',
      'Most tooling choices are two-way doors. Satisfice, then revisit if needed.',
    ],
    watchOut: 'Satisficing on a one-way door, such as a core database or a security model, can be very expensive. Raise the bar for irreversible decisions.',
    related: ['reversible-vs-irreversible-decisions', 'opportunity-costs', 'paradox-of-choice'],
  },

  // ── Problem Solving ───────────────────────────────────────────────────
  'root-cause-analysis': {
    benefits: [
      'Stops the same problem coming back.',
      'Fixes the system, so the next person can’t make the same mistake.',
      'Builds a shared, evidence-based understanding of how things fail.',
    ],
    howToRead: [
      'Above the waterline is what everyone sees. The causes that need fixing are below it.',
      'A good RCA ends with several contributing causes and system-level fixes, not one name or one line of code.',
    ],
    variations: [
      ['5 Whys', 'A single chain of causes; fast for simple problems.'],
      ['Fishbone diagram', 'Many causes grouped by category; good for complex problems.'],
      ['Fault tree analysis', 'AND/OR logic for failures that need a combination of events.'],
    ],
    tips: [
      'Ask "what made this possible?" and "what made it hard to detect?" as well as "what caused it?"',
      'Schedule a check a few weeks later to confirm the fix worked.',
    ],
  },
  '5-whys': {
    benefits: [
      'Fast: a good 5 Whys takes 15 minutes.',
      'Needs no tools, so anyone can run it.',
      'Pushes past the first easy answer towards something you can actually fix.',
    ],
    howToRead: [
      'Read the chain from the bottom up: "because of the last cause, the one above happened". If a step doesn’t follow, the chain is broken.',
      'Stop when the answer is something the team can change. Going further often reaches "budget" or "human nature", which nobody can act on.',
    ],
    variations: [
      ['Branching whys', 'When a "why" has several answers, follow each branch; it becomes a cause tree.'],
      ['5 Hows', 'After finding the cause, ask "how" repeatedly to work out the fix.'],
    ],
    tips: [
      'Write each answer as a fact you can check, not a judgement ("the test had no timeout", not "the test was bad").',
      'If an answer names a person, ask why the system let it happen.',
    ],
  },
  'fault-tree-analysis': {
    benefits: [
      'Shows which single failures can bring down a critical path.',
      'Shows where redundancy helps: an AND gate means both must fail.',
      'Gives a clear picture to discuss reliability with non-specialists.',
    ],
    howToRead: [
      'OR: any one of the children is enough to cause the parent. AND: all children must happen together.',
      'An OR gate near the top is a single point of failure. Turning it into an AND, by adding a fallback, removes a whole branch of risk.',
    ],
    variations: [
      ['Event tree analysis', 'Works forward from a starting event to its possible outcomes.'],
      ['Attack trees', 'The same logic for security: how could an attacker reach this goal?'],
    ],
    tips: [
      'Build the tree with the people who run the system; they know the hidden dependencies.',
      'Add rough probabilities to basic events to see which branch matters most.',
    ],
  },
  'fmea': {
    benefits: [
      'Finds failure modes before customers do.',
      'Ranks risks so effort goes where it matters most.',
      'Leaves a reusable record of how the system can fail.',
    ],
    howToRead: [
      'RPN = Severity × Occurrence × Detection, each 1–10. Detection is scored so that 10 means "we wouldn’t notice".',
      'A very high severity deserves attention even with a low RPN: a rare data-loss bug matters.',
    ],
    variations: [
      ['Design FMEA', 'Applied to a design before it is built.'],
      ['Process FMEA', 'Applied to the steps of a process, such as a release or an on-call handover.'],
    ],
    tips: [
      'Keep the scoring scale on the wall so people score consistently.',
      'Re-score after the fixes to show the risk has really dropped.',
    ],
  },
  'pre-mortem': {
    benefits: [
      'Makes it safe to name risks, because failure is assumed rather than predicted.',
      'Finds more risks than asking "what could go wrong?"',
      'Turns worries into plan changes before work starts.',
    ],
    howToRead: [
      'The most useful reasons are specific and slightly uncomfortable: "we didn’t test rollback", not "communication".',
    ],
    variations: [
      ['Inversion', 'Ask "how would we guarantee failure?" instead of telling a failure story.'],
      ['Pre-parade', 'Imagine huge success and ask what made it happen, to find what to double down on.'],
    ],
    tips: [
      'Do the writing alone and in silence, then share; groups converge too fast when talking.',
      'Keep the list and review it at the retrospective: which risks happened?',
    ],
  },
  'blameless-post-mortem': {
    benefits: [
      'People tell the full story, so you learn what really happened.',
      'Fixes go into the system, where they protect everyone.',
      'Builds a culture where problems are raised early.',
    ],
    howToRead: [
      'The question changes from "who made the mistake?" to "what made the mistake easy, and what would have caught it?"',
    ],
    variations: [
      ['Learning review', 'Runs the same way for near misses and successes, not only failures.'],
      ['Incident review database', 'Tag reviews by cause so patterns across incidents show up.'],
    ],
    tips: [
      'Assume everyone acted reasonably given what they knew at the time; find out what they knew.',
      'Leaders model it: when a leader’s decision contributed, say so openly.',
    ],
  },
  'swiss-cheese-model': {
    benefits: [
      'Explains why serious failures are rare and why they still happen.',
      'Moves analysis from "who" to "which defences had gaps".',
      'Helps design layered protection rather than relying on one perfect control.',
    ],
    howToRead: [
      'Each layer catches most problems but has holes. A failure reaches customers only when holes line up across every layer.',
      'Holes move: a layer may be strong on Monday and weak on Friday afternoon.',
    ],
    variations: [
      ['Defence in depth', 'The security version: several independent controls, each assuming the others may fail.'],
    ],
    tips: [
      'Check that layers are independent. Two layers that use the same test data share the same holes.',
      'Measure each layer: how many problems did it catch last quarter?',
    ],
  },
  'dmaic': {
    benefits: [
      'Gives a disciplined path from a vague problem to a lasting fix.',
      'Insists on data, which stops fixing the wrong thing.',
      'The Control phase keeps the gain from fading.',
    ],
    howToRead: [
      'Define and Measure are about the problem; Analyse is about the cause; Improve and Control are about the fix.',
    ],
    variations: [
      ['DMADV', 'Define, Measure, Analyse, Design, Verify: for building a new process rather than fixing one.'],
      ['PDCA', 'A lighter, faster cycle for smaller improvements.'],
    ],
    tips: [
      'Write a one-line problem statement with a number in it in Define.',
      'In Control, decide who looks at the chart and what triggers action.',
    ],
  },
  'a3-problem-solving': {
    benefits: [
      'Fits the whole story on one page, so it is easy to review and share.',
      'The space limit forces clear, data-backed thinking.',
      'Builds a habit of checking whether fixes worked.',
    ],
    howToRead: [
      'Read the left side as the problem (background, current state, target, causes) and the right side as the response (countermeasures, plan, follow-up).',
    ],
    tips: [
      'Write it in pencil first. The A3 should change after each conversation.',
      'Use charts and sketches rather than paragraphs.',
    ],
  },
  'rubber-duck-debugging': {
    benefits: [
      'Breaks you out of a loop without needing anyone’s time.',
      'Exposes hidden assumptions by forcing you to state them.',
      'Often solves the problem before you finish explaining it.',
    ],
    variations: [
      ['Write the question', 'Draft the help-channel message in full; you often solve it before you send it.'],
      ['AI as a duck', 'Explain it to an AI assistant and ask it to challenge each assumption.'],
    ],
    tips: [
      'Explain what the code actually does, line by line, not what you meant it to do.',
      'If you skip over a line because "that part’s fine", look at it again.',
    ],
  },
  'proximate-vs-root-cause': {
    whenToUse: 'Incident reviews, recurring bugs and any problem where the first explanation feels like the whole story.',
    benefits: [
      'Stops "fixed the trigger" being mistaken for "fixed the problem".',
      'Helps teams find the system changes that prevent a whole class of failures.',
      'Makes incident reports more useful to other teams.',
    ],
    howTo: [
      'Write down the proximate cause: the immediate trigger, such as "a bad config was pushed".',
      'Ask what made that trigger possible: why could a bad config be pushed?',
      'Ask what made it spread or go unnoticed: why did it reach every region, and why did nobody notice for 20 minutes?',
      'List these deeper conditions as root and contributing causes.',
      'Fix the trigger for now, and the root causes for good.',
    ],
    howToRead: [
      'The proximate cause is above the waterline; the root causes are the conditions under it that let it happen.',
    ],
    tips: [
      'If the fix is "be more careful", you have stopped at the proximate cause.',
    ],
    watchOut: 'There is rarely one root cause. Expect several contributing conditions, and don’t argue about which is the "real" one.',
    related: ['root-cause-analysis', '5-whys', 'swiss-cheese-model'],
  },
  'problem-framing': {
    whenToUse: 'At the start of any significant piece of work, and whenever a request arrives already phrased as a solution.',
    benefits: [
      'Opens up cheaper and better solutions that the first framing hid.',
      'Gets agreement on what success looks like before work starts.',
      'Stops teams building the right thing for the wrong problem.',
    ],
    howTo: [
      'Write the request as it arrived, such as "we need Kubernetes".',
      'Ask who is affected, what is happening to them, and how you know: "teams wait two weeks for an environment".',
      'Ask why it matters: the cost, the risk, the missed opportunity.',
      'Define success as an outcome you can measure: "an environment in under a day".',
      'Write two or three alternative framings and check which one the evidence supports.',
      'Agree the frame with the people who raised the problem before choosing a solution.',
    ],
    howToRead: [
      'A frame that names a solution allows one answer. A frame that names an outcome allows many.',
    ],
    variations: [
      ['How Might We', 'Rewrite the problem as a "How might we…?" question.'],
      ['Problem statement', 'Who has the problem, what it is, the impact, and how you will know it is solved.'],
    ],
    tips: [
      'Ask "what would you do if you had it already?" to find the outcome behind a requested solution.',
    ],
    watchOut: 'Reframing can feel like stalling to the person who asked. Do it quickly and together, and show how it widens their options.',
    related: ['how-might-we', 'jobs-to-be-done', 'arguing-from-first-principles'],
  },

  // ── Creative Thinking ─────────────────────────────────────────────────
  'six-thinking-hats': {
    benefits: [
      'Stops the loudest or most senior voice setting the tone.',
      'Gives caution and optimism each a fair turn.',
      'Makes meetings shorter, because people aren’t arguing from different angles at once.',
    ],
    howToRead: [
      'Everyone wears the same hat at the same time. The hats are modes of thinking, not roles for particular people.',
    ],
    variations: [
      ['Single-hat check', 'Use one hat mid-meeting: "let’s do two minutes of Black hat on this".'],
      ['Written hats', 'Each person writes under each hat before the meeting, for remote or quiet groups.'],
    ],
    tips: [
      'Put Black hat after Yellow and Green, so ideas get a chance before the critique.',
      'Keep Red hat short and without justification: it is for gut feeling.',
    ],
  },
  'scamper': {
    benefits: [
      'Turns "we need new ideas" into concrete prompts.',
      'Works on anything that already exists: a process, a product, a meeting.',
      'Produces many options quickly, before you narrow down.',
    ],
    howToRead: [
      'Each letter is a different way to change what exists. Not every letter will fit; skip the ones that don’t.',
    ],
    tips: [
      'Do it with people from different roles; each sees different substitutions.',
      'Spend no more than three or four minutes per letter.',
    ],
  },
  'mind-mapping': {
    benefits: [
      'Captures ideas as fast as they come, without forcing an order.',
      'Shows gaps and links that lists hide.',
      'Makes a large topic easy to see on one page.',
    ],
    howTo: [
      'Write the central topic in the middle of the page or whiteboard.',
      'Add main branches for the big themes, using one or two words each.',
      'Add sub-branches for ideas, details and questions, without editing as you go.',
      'Draw links between branches that affect each other.',
      'Mark gaps (a branch with no owner or no detail) and overlaps.',
      'Turn the map into a plan or outline.',
    ],
    variations: [
      ['Concept map', 'Labels the links between ideas, such as "depends on" or "causes".'],
      ['Impact mapping', 'Goal → actors → impacts → deliverables, for product planning.'],
    ],
    tips: [
      'Use a whiteboard or digital canvas so the map can grow in any direction.',
      'Keep each label short; the structure carries the meaning.',
    ],
  },
  'crazy-8s': {
    benefits: [
      'Gets past the first idea in minutes.',
      'Gives quieter people an equal voice, because everyone sketches.',
      'Produces many concrete options to combine.',
    ],
    tips: [
      'Do a warm-up round of two minutes first so people relax about drawing.',
      'It’s fine to repeat an idea with a twist; the goal is variety, not eight masterpieces.',
    ],
  },
  'how-might-we': {
    benefits: [
      'Turns complaints into questions a team can work on.',
      'Sets the right scope for brainstorming.',
      'Keeps the focus on outcomes, not a solution someone already has in mind.',
    ],
    howToRead: [
      'Too broad ("How might we improve developer experience?") gives vague ideas. Too narrow ("How might we add a button for X?") already contains the answer. Aim for the middle.',
    ],
    tips: [
      'Write five or six versions and pick the one that gets the most varied ideas.',
      'Include who it is for: "How might we help a new joiner ship their first change in a week?"',
    ],
  },
  'design-thinking': {
    benefits: [
      'Builds things people actually use.',
      'Finds the real problem before money is spent on a solution.',
      'Reduces risk by testing cheap prototypes early.',
    ],
    howToRead: [
      'The stages overlap and loop. A test often sends you back to Define, which is a sign the process is working.',
    ],
    variations: [
      ['Double Diamond', 'Discover and Define (the problem), then Develop and Deliver (the solution).'],
      ['Design sprint', 'A five-day version: map, sketch, decide, prototype, test.'],
    ],
    tips: [
      'Talk to at least five users before defining the problem.',
      'Prototype with the cheapest thing that answers the question: a sketch, a slide or a fake screen.',
    ],
  },
  'crowdsourcing': {
    whenToUse: 'Finding the most painful problems, gathering ideas across a large organisation, or getting many eyes on a hard question.',
    benefits: [
      'Reaches knowledge and ideas a small group would never see.',
      'Gives people a voice and a stake in the outcome.',
      'Finds problems that management can’t see from the top.',
    ],
    howTo: [
      'Pose a clear, specific question or challenge.',
      'Choose the channel: an idea board, a survey, a hackathon or an open issue tracker.',
      'Make it easy to contribute and to build on other people’s ideas.',
      'Group and vote to find the strongest contributions.',
      'Act on a few visibly, and tell everyone what happened to their ideas.',
    ],
    howToRead: [
      'Most contributions will be filtered out. That is expected: the value is in the few you couldn’t have found alone.',
    ],
    variations: [
      ['Hackathon', 'A time-boxed event where people build ideas, not just suggest them.'],
      ['Bug bounty', 'Crowdsourcing security testing from outside researchers.'],
    ],
    tips: [
      'Close the loop. If ideas disappear, people stop contributing.',
    ],
    watchOut: 'Popularity is not the same as value: voting favours familiar ideas. Add expert review for the final choice.',
    related: ['brainstorming', 'wisdom-of-crowds', 'multivoting'],
  },
};

export const FIGURES: Record<string, FigureSpec[]> = {
  'circle-of-competence': [{
    kind: 'rings', label: 'Circle of competence for an engineering manager',
    caption: 'Illustrative example: decide inside the circle, ask at the edge, hand over outside it.',
    rings: [
      { title: 'Know deeply', text: 'Backend services, incident response: decide' },
      { title: 'Know some', text: 'Front-end, data pipelines: decide with a second opinion' },
      { title: 'Don’t know', text: 'Tax law, ML model training: ask the expert' },
    ],
  }],
  'expected-value': [{
    kind: 'bars', label: 'Expected hours saved per week for three options',
    caption: 'Illustrative example: expected value = sum of (probability × hours saved) for each option.',
    bars: [
      { label: 'Cache layer', value: 22, note: '60% × 40h, 40% × −5h' },
      { label: 'Query tuning', value: 15, note: '90% × 17h, 10% × 0h' },
      { label: 'Do nothing', value: 0, note: '100% × 0h' },
    ],
    fmt: v => `${v} h/week`,
    max: 40,
    highlight: [0],
  }],
  'prioritize-by-value-of-information': [{
    kind: 'matrix', label: 'Which uncertainty to investigate first',
    caption: 'Illustrative example: investigate what is cheap to find out and could change the decision.',
    xTitle: 'Cost to find out', xAxis: ['Low', 'High'],
    yTitle: 'Could it change the decision?', yAxis: ['Unlikely', 'Likely'],
    cells: [
      { title: 'Do first', text: 'One-day spike: can the vendor API handle our peak load?' },
      { title: 'Plan carefully', text: 'Six-week pilot to compare developer productivity' },
      { title: 'Answer if free', text: 'Check the licence wording' },
      { title: 'Skip', text: 'Benchmark every library option in depth' },
    ],
    highlight: 0,
  }],
  'simplify': [{
    kind: 'compare', label: 'A release process before and after simplifying',
    caption: 'Illustrative example: same safety, fewer steps.',
    left: { title: 'Before: 9 steps', items: ['Ticket', 'Change request form', 'Weekly approval board', 'Manual test checklist', 'Deploy window booking', 'Manual deploy', 'Manual smoke test', 'Sign-off email', 'Close ticket'] },
    right: { title: 'After: 4 steps', items: ['Pull request with review', 'Automated tests', 'Automatic canary deploy', 'Automatic rollback on alert'] },
    better: 'right',
  }],
  'local-vs-global-optimum': [{
    kind: 'curve', label: 'A landscape with a local peak and a higher global peak',
    caption: 'Illustrative curve: small steps up the left hill can never reach the higher peak.',
    xTitle: 'Design choices', yTitle: 'Outcome',
    series: [{ label: 'Outcome', f: x => 0.55 * gauss(x, 0.25, 0.11) + 0.9 * gauss(x, 0.72, 0.12) + 0.05 }],
    marks: [{ x: 0.25, label: 'Local optimum' }, { x: 0.72, label: 'Global optimum' }],
    notes: [{ x: 0.44, y: 0.82, text: 'You have to get worse first' }],
    yMax: 1.15,
  }],
  'regret-minimization-framework': [{
    kind: 'curve', label: 'How regret for action and inaction changes over time',
    caption: 'Illustrative curves based on research on regret: regrets of action fade; regrets of inaction grow.',
    xTitle: 'Time since the decision', yTitle: 'Regret',
    series: [
      { label: 'Didn’t try', f: x => 0.2 + 0.7 * (1 - Math.exp(-2.5 * x)) },
      { label: 'Tried and failed', f: x => 0.25 + 0.6 * Math.exp(-3 * x), muted: true },
    ],
    yMax: 1.05,
  }],
  'return-on-investment': [{
    kind: 'curve', label: 'Cumulative net value of an automation project over 12 months',
    caption: 'Illustrative example: build cost first, then savings each month; payback in month 4.',
    xTitle: 'Months', yTitle: 'Cumulative net value',
    series: [
      { label: 'Net value', f: x => (x < 0.15 ? 0.3 - (0.25 * x) / 0.15 : 0.05 + 1.39 * (x - 0.15)) },
      { label: 'Break-even', f: () => 0.3, muted: true },
    ],
    marks: [{ x: 0.33, label: 'Payback, month 4' }],
    notes: [{ x: 0.08, y: 0.5, text: 'Spend first' }],
    yMax: 1.3,
  }],
  'confidence-determines-speed-vs-quality': [{
    kind: 'matrix', label: 'How fast to move, by confidence and impact',
    caption: 'Illustrative guide: match the care to the confidence and the cost of being wrong.',
    xTitle: 'Impact if wrong', xAxis: ['Low', 'High'],
    yTitle: 'Confidence', yAxis: ['Low', 'High'],
    cells: [
      { title: 'Move fast', text: 'Copy change, small UI tweak: light review, ship' },
      { title: 'Verify, then go', text: 'Familiar schema change: test, canary, rollback ready' },
      { title: 'Experiment cheaply', text: 'New library in a side project: learn fast, low stakes' },
      { title: 'Slow down', text: 'First database migration of its kind: rehearse, stage, gate' },
    ],
    highlight: 3,
  }],
  'cost-benefit-analysis': [{
    kind: 'bars', label: 'Three-year cost of building vs buying a feature-flag tool',
    caption: 'Illustrative example: total cost over three years, including running and people time.',
    bars: [
      { label: 'Build: initial', value: 60, note: '2 engineers × 3 months' },
      { label: 'Build: run and maintain', value: 90, note: '0.5 engineer × 3 years' },
      { label: 'Buy: licences', value: 72, note: '£24k a year' },
      { label: 'Buy: integration', value: 15, note: 'One-off' },
    ],
    fmt: v => `£${v}k`,
    max: 150,
    highlight: [2, 3],
  }],
  'kepner-tregoe-decision-analysis': [{
    kind: 'flow', label: 'Kepner-Tregoe decision analysis in five steps',
    caption: 'Illustrative example: choosing an observability platform.',
    steps: [
      { title: 'Decision statement', text: 'Choose an observability platform by Q3' },
      { title: 'MUSTs filter', text: 'Data stays in-region: 2 of 5 options drop out' },
      { title: 'Score WANTs', text: 'Cost ×8, OpenTelemetry ×7, ease ×5' },
      { title: 'Assess risks', text: 'Vendor lock-in, migration effort for the top two' },
      { title: 'Decide', text: 'Pick the best balance of score and risk' },
    ],
    highlight: 1,
  }],
  'swot-analysis': [{
    kind: 'matrix', label: 'SWOT analysis for a platform team',
    caption: 'Illustrative example for a platform team.',
    xTitle: 'Effect', xAxis: ['Helpful', 'Harmful'],
    yTitle: 'Origin', yAxis: ['External', 'Internal'],
    cells: [
      { title: 'Strengths', text: 'Strong automation; trusted by product teams' },
      { title: 'Weaknesses', text: 'Thin documentation; two people know the network' },
      { title: 'Opportunities', text: 'Demand for self-service AI tooling' },
      { title: 'Threats', text: 'Vendor price rises; new compliance rules' },
    ],
  }],
  'cynefin-framework': [{
    kind: 'matrix', label: 'The four ordered and unordered Cynefin domains',
    caption: 'Cynefin domains (Snowden), with how to respond in each. The fifth domain, Confusion, sits in the middle.',
    xTitle: 'Cause and effect', xAxis: ['Unordered', 'Ordered'],
    yTitle: 'Constraints', yAxis: ['Few', 'More'],
    cells: [
      { title: 'Complex', text: 'Probe → sense → respond. Culture change, AI adoption' },
      { title: 'Complicated', text: 'Sense → analyse → respond. Schema design' },
      { title: 'Chaotic', text: 'Act → sense → respond. Major outage' },
      { title: 'Clear', text: 'Sense → categorise → respond. Patch a server' },
    ],
  }],
  'ooda-loop': [{
    kind: 'cycle', label: 'The OODA loop during an incident',
    caption: 'Illustrative example: one pass of the OODA loop during an incident.',
    steps: [
      { title: 'Observe', text: 'Errors up 40% since 14:02' },
      { title: 'Orient', text: 'A deploy went out at 14:00' },
      { title: 'Decide', text: 'Roll back the deploy' },
      { title: 'Act', text: 'Roll back, watch the error rate' },
    ],
    centre: 'Loop again until stable',
  }],
  'satisficing-vs-maximising': [{
    kind: 'curve', label: 'Value of the best option found vs cost of searching',
    caption: 'Illustrative curves: the value of searching flattens while the cost keeps rising.',
    xTitle: 'Time spent searching', yTitle: 'Value or cost',
    series: [
      { label: 'Best option found', f: x => 0.85 * (1 - Math.exp(-5 * x)) },
      { label: 'Cost of searching', f: x => 0.65 * x, muted: true },
    ],
    marks: [{ x: 0.3, label: 'Good enough' }],
    yMax: 1,
  }],
  'root-cause-analysis': [{
    kind: 'layers', label: 'Symptom, trigger and causes of an outage, as an iceberg',
    caption: 'Illustrative example: what you see is the top layer; what you fix is below the waterline.',
    layers: [
      { title: 'Symptom', text: 'Checkout errors for 25 minutes' },
      { title: 'Trigger', text: 'A traffic spike exhausted database connections' },
      { title: 'Contributing causes', text: 'No pool limit; alerts on errors, not saturation' },
      { title: 'Root causes', text: 'No load test before launch; pool settings copied, unowned' },
    ],
    waterline: 2, above: 'What everyone sees', below: 'What to fix',
  }],
  '5-whys': [{
    kind: 'flow', label: 'A 5 Whys chain for a failed deploy',
    caption: 'Illustrative 5 Whys: each answer is checked against evidence before asking the next why.',
    steps: [
      { title: 'Deploy failed', text: 'Problem, with evidence' },
      { title: 'Why? An integration test timed out', text: 'Build log' },
      { title: 'Why? The test environment was slow', text: 'Response times 8× normal' },
      { title: 'Why? The shared database was overloaded', text: 'CPU at 100%' },
      { title: 'Why? A nightly batch job ran at the same time', text: 'Job schedule' },
      { title: 'Why? Nobody owns the shared schedule', text: 'Cause to act on: move the job, give the schedule an owner' },
    ],
    highlight: 5,
  }],
  'fault-tree-analysis': [{
    kind: 'tree', label: 'Fault tree for checkout being unavailable',
    caption: 'Illustrative fault tree. The OR branch (database) is a single point of failure; the AND branch needs two failures.',
    root: 'Checkout unavailable',
    branches: [
      { label: 'Payment fails with no fallback', edge: 'OR', leaves: ['Payment API down (AND)', 'No fallback provider (AND)'] },
      { label: 'Database unavailable', edge: 'OR', leaves: ['Primary fails (AND)', 'Failover not working (AND)'] },
      { label: 'Bad deploy', edge: 'OR', leaves: ['Defect ships', 'No automatic rollback'] },
    ],
  }],
  'fmea': [{
    kind: 'bars', label: 'Risk priority numbers for failure modes in a payment flow',
    caption: 'Illustrative FMEA: RPN = severity × occurrence × detection. Work from the top.',
    bars: [
      { label: 'Duplicate charge on retry', value: 288, note: 'S9 × O4 × D8' },
      { label: 'Payment provider timeout', value: 210, note: 'S7 × O6 × D5' },
      { label: 'Currency rounding error', value: 120, note: 'S6 × O4 × D5' },
      { label: 'Receipt email delayed', value: 48, note: 'S2 × O6 × D4' },
    ],
    highlight: [0, 1],
  }],
  'pre-mortem': [{
    kind: 'flow', label: 'Running a pre-mortem in five steps',
    caption: 'Illustrative pre-mortem for a data migration.',
    steps: [
      { title: 'Imagine it failed', text: '“It’s three months on, and the migration was a disaster”' },
      { title: 'Write alone', text: 'Five minutes, in silence, every reason you can think of' },
      { title: 'Share and group', text: 'Untested rollback, DNS TTLs, forgotten batch job…' },
      { title: 'Vote', text: 'Most likely and most damaging' },
      { title: 'Change the plan', text: 'Each top risk becomes a task, test or checkpoint' },
    ],
    highlight: 4,
  }],
  'blameless-post-mortem': [{
    kind: 'compare', label: 'Questions in a blame-focused vs blameless review',
    caption: 'Illustrative questions: the blameless version finds causes the team can fix.',
    left: { title: 'Blame-focused', items: ['Who ran the command?', 'Why weren’t they more careful?', 'Who signed this off?', 'Action: retrain the engineer'] },
    right: { title: 'Blameless', items: ['What made the command easy to run in production?', 'What did they know at the time?', 'What would have caught it sooner?', 'Action: confirm prompt for production; separate terminal colours'] },
    better: 'right',
  }],
  'swiss-cheese-model': [{
    kind: 'layers', label: 'Layers of defence a bad config passed through',
    caption: 'Illustrative example: each layer had a hole at the same time, so the bad config got through.',
    layers: [
      { title: 'Code review', text: 'Hole: config files hidden in a large diff' },
      { title: 'Automated tests', text: 'Hole: tests used default config, not production values' },
      { title: 'Canary release', text: 'Hole: canary traffic didn’t exercise the changed path' },
      { title: 'Alerting', text: 'Hole: alert threshold set too high' },
      { title: 'Customer impact', text: 'All four holes lined up' },
    ],
  }],
  'dmaic': [{
    kind: 'cycle', label: 'The DMAIC cycle applied to change-failure rate',
    caption: 'Illustrative example: reducing a high change-failure rate with DMAIC.',
    steps: [
      { title: 'Define', text: 'Change failure rate 18%; goal under 8%' },
      { title: 'Measure', text: 'Rate per service, per change type' },
      { title: 'Analyse', text: 'Most failures from contract changes' },
      { title: 'Improve', text: 'Add contract tests' },
      { title: 'Control', text: 'Dashboard and alert on the rate' },
    ],
  }],
  'a3-problem-solving': [{
    kind: 'compare', label: 'Layout of an A3 report on rising cloud costs',
    caption: 'Illustrative A3 layout: the problem on the left, the response on the right.',
    left: { title: 'The problem', items: ['Background: cloud spend up 40% in a year', 'Current state: chart of spend by service', 'Target: back to last year’s level by Q4', 'Causes: idle test clusters, oversized databases, log retention'] },
    right: { title: 'The response', items: ['Countermeasures: auto-shutdown, rightsizing, 30-day logs', 'Plan: owners and dates', 'Follow-up: spend checked monthly', 'Result and what we learned'] },
  }],
  'rubber-duck-debugging': [{
    kind: 'flow', label: 'Rubber duck debugging in four steps',
    caption: 'Illustrative steps: the explanation usually exposes the faulty assumption.',
    steps: [
      { title: 'State the goal', text: 'What should this code do?' },
      { title: 'Explain line by line', text: 'What does each line actually do?' },
      { title: 'Say every assumption', text: '“This variable is set by now…”' },
      { title: 'Notice the hesitation', text: 'That’s usually where the bug is' },
    ],
    loop: 'Still stuck? Explain it again to a colleague',
  }],
  'proximate-vs-root-cause': [{
    kind: 'layers', label: 'Proximate cause above the waterline, root causes below',
    caption: 'Illustrative example: fix the trigger now, the root causes for good.',
    layers: [
      { title: 'Proximate cause', text: 'A bad config was pushed' },
      { title: 'Root cause', text: 'No validation of config before deploy' },
      { title: 'Root cause', text: 'Config rolled out to every region at once' },
      { title: 'Contributing', text: 'Alert fired after 20 minutes, not 2' },
    ],
    waterline: 1, above: 'The trigger', below: 'The conditions',
  }],
  'problem-framing': [{
    kind: 'compare', label: 'A solution framing vs an outcome framing',
    caption: 'Illustrative example: the outcome frame opens up cheaper options.',
    left: { title: '“We need Kubernetes”', items: ['One answer allowed', 'Six-month platform project', 'Success = cluster is running'] },
    right: { title: '“Teams wait two weeks for an environment”', items: ['Many answers allowed', 'Templates, ephemeral environments, self-service scripts, or Kubernetes', 'Success = environment in under a day'] },
    better: 'right',
  }],
  'six-thinking-hats': [{
    kind: 'cycle', label: 'The six thinking hats in a common order',
    caption: 'The six hats (de Bono), with what each asks. Blue opens and closes the session.',
    steps: [
      { title: 'Blue', text: 'Process: what are we deciding?' },
      { title: 'White', text: 'Facts and data' },
      { title: 'Green', text: 'New ideas and alternatives' },
      { title: 'Yellow', text: 'Benefits and value' },
      { title: 'Black', text: 'Risks and caution' },
      { title: 'Red', text: 'Feelings and gut reaction' },
    ],
    centre: 'Everyone wears the same hat at once',
  }],
  'scamper': [{
    kind: 'flow', label: 'SCAMPER prompts applied to an on-call rota',
    caption: 'Illustrative example: one idea per prompt for improving an on-call rota.',
    steps: [
      { title: 'Substitute', text: 'Replace phone calls with an app that shows context' },
      { title: 'Combine', text: 'Merge two low-traffic services into one rota' },
      { title: 'Adapt', text: 'Borrow follow-the-sun from the support team' },
      { title: 'Modify', text: 'Shorter shifts: one week becomes three days' },
      { title: 'Put to another use', text: 'Use on-call notes as onboarding material' },
      { title: 'Eliminate', text: 'Delete alerts with no action' },
      { title: 'Reverse', text: 'Page the service owner first, the platform team second' },
    ],
  }],
  'mind-mapping': [{
    kind: 'tree', label: 'Mind map for planning a FinOps programme',
    caption: 'Illustrative mind map: the culture branch has no owner yet, which the map makes obvious.',
    root: 'FinOps programme',
    branches: [
      { label: 'Visibility', leaves: ['Cost per team', 'Tagging policy'] },
      { label: 'Optimisation', leaves: ['Rightsizing', 'Commitments'] },
      { label: 'Forecasting', leaves: ['Monthly forecast'] },
      { label: 'Culture', leaves: ['Owner? (gap)'] },
    ],
  }],
  'crazy-8s': [{
    kind: 'flow', label: 'Crazy 8s in four steps',
    caption: 'Illustrative steps for designing an on-call dashboard.',
    steps: [
      { title: 'Fold into 8', text: 'One sheet, eight panels' },
      { title: 'Sketch for 8 minutes', text: 'One idea per minute' },
      { title: 'Dot vote', text: 'Mark the parts you like' },
      { title: 'Combine', text: 'Merge the best parts into one or two concepts' },
    ],
    highlight: 3,
  }],
  'how-might-we': [{
    kind: 'spectrum', label: 'How Might We questions from too broad to too narrow',
    caption: 'Illustrative examples: aim for the middle of the range.',
    left: { title: 'Too broad', text: '“How might we improve developer experience?”' },
    right: { title: 'Too narrow', text: '“How might we add a deploy button to the wiki?”' },
    marks: [{ at: 0.5, label: '“How might we give every pull request a working environment in minutes?”' }],
  }],
  'design-thinking': [{
    kind: 'flow', label: 'The five stages of design thinking',
    caption: 'Illustrative example: a platform team improving deployment feedback.',
    steps: [
      { title: 'Empathise', text: 'Interview and watch developers deploy' },
      { title: 'Define', text: 'Failures are unclear, not slow' },
      { title: 'Ideate', text: 'Sketch ten ways to explain a failure' },
      { title: 'Prototype', text: 'Mock up a pipeline summary' },
      { title: 'Test', text: 'Trial with two teams' },
    ],
    loop: 'Loop back to whichever stage the evidence points to',
  }],
  'crowdsourcing': [{
    kind: 'pyramid', funnel: true, label: 'Funnel of ideas from an internal idea board',
    caption: 'Illustrative numbers: 8 ideas shortlisted by vote and expert review, 3 funded and built. The value is in the few that land.',
    levels: [
      { title: '240 ideas submitted' },
      { title: '40 grouped themes' },
      { title: '8 shortlisted' },
      { title: '3 built' },
    ],
  }],
};
