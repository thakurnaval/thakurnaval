/**
 * Ready-reckoner content for Strategy and Economics models.
 * Examples are illustrative; any numbers in figures are made up to show the shape of the idea.
 */
import type { ModelDetail } from '../modelDetails';
import type { FigureSpec } from '../modelFigures';

const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

export const DETAILS: Record<string, Partial<ModelDetail>> = {
  'opportunity-costs': {
    benefits: [
      'Makes the hidden cost of every "yes" visible.',
      'Helps say no to good work in favour of better work.',
      'Turns prioritisation into a comparison, not a list.',
    ],
    howToRead: [
      'The opportunity cost of a choice is the value of the best option you gave up, not the sum of all of them.',
    ],
    variations: [
      ['Cost of delay', 'The value lost per week of not shipping something.'],
      ['Zero-based planning', 'Start each quarter from nothing and justify every item against the alternatives.'],
    ],
    tips: [
      'When asked to take on work, ask "instead of what?"',
      'Make the next-best option explicit in every proposal.',
    ],
  },
  'creative-destruction': {
    benefits: [
      'Explains why today’s winning technology will be replaced.',
      'Encourages teams to replace their own products before someone else does.',
      'Helps plan for the decline of current skills and systems.',
    ],
    howTo: [
      'List the technologies and products your work depends on.',
      'For each, ask what could make it obsolete in five years.',
      'Run small experiments with the likely replacements.',
      'Plan migrations and reskilling before the old way stops working.',
    ],
    howToRead: [
      'The old line falls as the new one rises. The crossover usually comes faster than incumbents expect.',
    ],
    tips: [
      'Retire old systems on purpose; don’t wait for them to fail.',
    ],
  },
  'comparative-advantage': {
    benefits: [
      'Shows that even the best person shouldn’t do everything.',
      'Helps split work so the whole team gets more done.',
      'Creates growth opportunities for less experienced people.',
    ],
    howTo: [
      'List the main types of work and who can do each.',
      'Estimate how long each person takes for each type.',
      'Compare relative, not absolute, speed: where is each person’s advantage largest?',
      'Give each person the work where their relative advantage is largest.',
    ],
    howToRead: [
      'The senior is faster at both, but much faster at architecture. So the team gains most when the senior does architecture and the junior does the bug fixes.',
    ],
    tips: [
      'Review the split as people grow; comparative advantage changes.',
    ],
  },
  'network-effects': {
    benefits: [
      'Explains why some platforms become dominant.',
      'Shows where to invest to start growth.',
      'Helps build internal platforms that spread.',
    ],
    howTo: [
      'Identify who benefits from more users: other users, contributors, partners.',
      'Seed the network with the users who attract others.',
      'Make it easy for users to add value for each other: share, reuse, contribute.',
      'Measure the loop, not just user counts.',
    ],
    variations: [
      ['Direct network effects', 'Each user directly benefits from more users, like a messaging app.'],
      ['Indirect network effects', 'More users attract more suppliers, which attract more users, like an app store.'],
    ],
    tips: [
      'Internal platforms have network effects too: more teams on the platform means more shared components.',
    ],
  },
  'mr-market': {
    benefits: [
      'Separates noise from value.',
      'Helps you act on hype and panic instead of being driven by them.',
      'Encourages patience with long-term investments.',
    ],
    howTo: [
      'Form your own view of the underlying value: of a technology, a vendor, a skill.',
      'Treat market moods (hype cycles, doom headlines) as offers you can take or ignore.',
      'Act when the mood diverges far from value: buy when it’s cheap, sell when it’s expensive.',
    ],
    howToRead: [
      'The jagged line is the mood; the smooth line is the value. Big gaps are opportunities.',
    ],
    tips: [
      'For technology choices, wait for the hype to fade before committing to anything you can’t reverse.',
    ],
  },
  'prisoners-dilemma': {
    benefits: [
      'Explains why sensible people end up in bad outcomes together.',
      'Shows how to design incentives that make cooperation rational.',
      'Helps leaders spot team-against-team dynamics.',
    ],
    howToRead: [
      'Each team is better off hoarding whatever the other does, so both hoard and both lose. Both would be better off sharing.',
    ],
    variations: [
      ['Iterated dilemma', 'When the game repeats, cooperation can win: tit-for-tat works well.'],
      ['Stag hunt', 'Cooperation is best, but only if you trust the other side.'],
    ],
    tips: [
      'Repeat interactions and make behaviour visible; cooperation grows when people meet again.',
      'Reward shared outcomes, not only team outcomes.',
    ],
  },
  'asymmetric-warfare': {
    benefits: [
      'Shows how small teams can win against much larger ones.',
      'Focuses effort on where size is a weakness.',
      'Avoids fighting on the stronger side’s terms.',
    ],
    howTo: [
      'List where the larger competitor is strong: scale, brand, budget.',
      'List where size slows them: decisions, niche markets, legacy systems.',
      'Compete where their strength doesn’t help.',
      'Move faster than they can respond.',
    ],
    tips: [
      'Speed of decision is the most common asymmetric advantage.',
    ],
  },
  'black-swan': {
    benefits: [
      'Keeps rare, extreme events in view.',
      'Shifts focus from prediction to resilience.',
      'Helps justify investment in recovery and redundancy.',
    ],
    howTo: [
      'Accept that some events can’t be predicted from the past.',
      'Ask which extreme events would be catastrophic, whatever their probability.',
      'Make the system survive them: backups, multi-region, cash reserves.',
      'Look for ways to benefit from positive surprises too.',
    ],
    howToRead: [
      'Years of small changes, then one event outweighs them all. Averages from the calm years hide it.',
    ],
    tips: [
      'Test disaster recovery for real at least once a year.',
    ],
  },
  'margin-of-safety-in-investing': {
    benefits: [
      'Protects decisions from optimistic estimates.',
      'Makes business cases more credible.',
      'Leaves room for surprises.',
    ],
    howToRead: [
      'If even the conservative case covers the cost, the investment has a margin of safety.',
    ],
    tips: [
      'Ask a sceptic to write the conservative case.',
    ],
  },
  'supply-and-demand': {
    benefits: [
      'Explains why some skills, tools and resources get expensive.',
      'Helps forecast how prices and wait times will change.',
      'Applies inside teams: demand for a scarce expert behaves like a market.',
    ],
    howToRead: [
      'Where the two lines cross is the price at which supply meets demand. Shift either line and the price moves.',
    ],
    tips: [
      'If a person or service is always overloaded, demand exceeds supply. Add supply or ration demand.',
    ],
  },
  'scarcity': {
    benefits: [
      'Forces clear choices about what not to do.',
      'Focuses effort on the highest-value work.',
      'Reveals true priorities.',
    ],
    howTo: [
      'Identify your scarcest resource: time, people, attention, budget.',
      'Compare demand on it with what is available.',
      'Rank requests by value, and cut or defer the rest.',
      'Say no visibly so people understand the limits.',
    ],
    tips: [
      'A short "not doing" list is as useful as a roadmap.',
    ],
  },
  'winner-take-all-market': {
    benefits: [
      'Explains why second place can be worth very little.',
      'Helps decide whether to compete or find a different market.',
      'Shows why speed matters in some markets.',
    ],
    howTo: [
      'Check for network effects, economies of scale and high switching costs.',
      'If present, decide early whether you can win, or should pick a niche.',
      'If not, competition will be more evenly spread.',
    ],
    tips: [
      'In internal tooling, standardise early to avoid competing tools splitting the effort.',
    ],
  },
  'barriers-to-entry': {
    benefits: [
      'Shows how defensible a product or position is.',
      'Helps decide where to invest to protect it.',
      'Explains why some markets are hard to enter.',
    ],
    howTo: [
      'List barriers in your market: scale, data, brand, regulation, switching costs, network effects.',
      'Rate how strong each is.',
      'Invest in the ones you can build; look for markets where others’ barriers are weak.',
    ],
    tips: [
      'Proprietary data and integrations are strong barriers in AI products.',
    ],
  },
  'exit-strategy': {
    benefits: [
      'Limits losses when things go wrong.',
      'Gives a calmer, faster response when you need to leave.',
      'Improves negotiation with vendors.',
    ],
    howTo: [
      'Before committing, write down when you would leave: price, quality, risk triggers.',
      'Plan how you would leave: data export, alternatives, effort.',
      'Keep the exit path open: avoid unnecessary lock-in.',
      'Review the triggers regularly.',
    ],
    tips: [
      'Test the data export once a year.',
    ],
  },
  'game-theory': {
    benefits: [
      'Predicts how others will respond to your moves.',
      'Helps design incentives and agreements.',
      'Shows when cooperation or competition makes sense.',
    ],
    howTo: [
      'Identify the players and their options.',
      'Estimate each player’s pay-off for each combination.',
      'Find each player’s best response to the others.',
      'Look for stable outcomes and ways to change the game.',
    ],
    tips: [
      'Changing the rules or pay-offs is often better than playing the game well.',
    ],
  },
  'zero-sum-vs-non-zero-sum': {
    benefits: [
      'Prevents treating collaboration as competition.',
      'Finds deals where everyone gains.',
      'Improves negotiation outcomes.',
    ],
    howTo: [
      'Ask: does one side’s gain have to be the other’s loss?',
      'Look for shared interests and differences in what each side values.',
      'Trade things one side values more than the other.',
    ],
    tips: [
      'Most work inside an organisation is non-zero-sum. Act like it.',
    ],
  },
  'preserving-optionality': {
    benefits: [
      'Keeps future choices open at low cost.',
      'Reduces the impact of being wrong.',
      'Lets you benefit from learning later.',
    ],
    howTo: [
      'Identify decisions that would be expensive to reverse.',
      'Look for designs that keep options open: interfaces, modularity, open standards.',
      'Pay a small cost now for flexibility you are likely to need.',
      'Don’t over-engineer: keep options only where you expect change.',
    ],
    tips: [
      'Options have a cost. Keep the ones you are likely to use.',
    ],
  },
  'the-idea-maze': {
    benefits: [
      'Avoids repeating others’ mistakes.',
      'Finds the paths that lead somewhere.',
      'Builds confidence in a chosen direction.',
    ],
    howTo: [
      'List previous attempts at the idea, internal and external.',
      'Find out why each succeeded or failed.',
      'Map the decision points and dead ends.',
      'Choose a path informed by what you learned.',
    ],
    tips: [
      'Talk to people who tried before; they’ll tell you what the write-ups don’t.',
    ],
  },
  'product-market-fit': {
    benefits: [
      'Tells you when to scale and when to keep searching.',
      'Avoids scaling something people don’t want.',
      'Focuses the team on the right signals.',
    ],
    howTo: [
      'Define your target users and the problem.',
      'Measure retention by cohort, not only sign-ups.',
      'Ask users how they’d feel if they could no longer use it.',
      'Iterate until retention flattens and users recommend it.',
    ],
    howToRead: [
      'Without fit, retention keeps falling towards zero. With fit, it flattens: a core group keeps using it.',
    ],
    tips: [
      'For internal platforms, the signal is teams choosing it without being told to.',
    ],
  },
  'via-negativa': {
    benefits: [
      'Improves systems with less risk than adding things.',
      'Reduces complexity and cost.',
      'Often quicker to do than building something new.',
    ],
    howTo: [
      'List what causes harm: features, steps, dependencies, meetings, alerts.',
      'Remove the biggest sources of harm first.',
      'Measure the effect.',
      'Make removal a regular habit.',
    ],
    tips: [
      'Ask "what can we stop doing?" in every retrospective.',
    ],
  },
  'the-lindy-effect': {
    benefits: [
      'Helps choose technologies that will last.',
      'Encourages scepticism about new trends.',
      'Guides which skills to invest in.',
    ],
    howTo: [
      'Check how long the technology or idea has been around.',
      'Expect it to last roughly as long again.',
      'Use new technologies where their benefits justify the risk.',
    ],
    howToRead: [
      'The longer something has survived, the longer it is likely to last. The rule applies to ideas and technology, not to people or perishable things.',
    ],
    tips: [
      'Choose old, boring technology for the core; use new technology at the edges.',
    ],
  },
  'velocity-vs-speed': {
    benefits: [
      'Keeps focus on progress towards goals, not just activity.',
      'Exposes wasted work.',
      'Helps choose metrics that matter.',
    ],
    howTo: [
      'Define the direction: the outcome you want.',
      'Check that work moves you towards it.',
      'Measure outcomes, not just output.',
      'Stop work that isn’t moving you in the right direction.',
    ],
    tips: [
      'Ask "what changed for users?" rather than "how much did we ship?"',
    ],
  },
  'arbitrage': {
    benefits: [
      'Finds value in price or information gaps.',
      'Applies to cloud costs, hiring and tooling.',
      'Encourages looking for gaps others miss.',
    ],
    howTo: [
      'Look for the same thing priced differently in different places.',
      'Check whether the difference is real after all costs.',
      'Act quickly; gaps close.',
    ],
    tips: [
      'Spot instances, reserved capacity and different regions are cloud arbitrage.',
    ],
  },
  'price-elasticity': {
    benefits: [
      'Predicts how users respond to price changes.',
      'Helps set prices and internal charges.',
      'Applies to friction too: more steps means fewer users.',
    ],
    howTo: [
      'Estimate how demand changes when price or effort changes.',
      'Test with small changes.',
      'Set prices or friction based on the response.',
    ],
    howToRead: [
      'Steep line: users are sensitive (elastic). Flat line: users keep buying whatever the price (inelastic).',
    ],
    tips: [
      'Effort is a price. Each extra step in a sign-up flow cuts adoption.',
    ],
  },
  'information-asymmetry': {
    benefits: [
      'Explains misunderstandings between engineers and managers.',
      'Shows why transparency builds trust.',
      'Helps design better reporting.',
    ],
    howTo: [
      'Identify who knows what, and who needs to know.',
      'Share key information in a form others understand.',
      'Use shared measures, such as DORA metrics or debt registers.',
    ],
    tips: [
      'Translate technical risks into business impact.',
    ],
  },
  'externalities': {
    benefits: [
      'Makes hidden costs visible.',
      'Helps assign costs to those who cause them.',
      'Improves decisions across teams.',
    ],
    howTo: [
      'Identify costs your work imposes on others.',
      'Measure them where possible.',
      'Make teams responsible for their externalities: you build it, you run it; showback.',
    ],
    tips: [
      'Positive externalities matter too: shared libraries help everyone. Reward them.',
    ],
  },
  'first-mover-advantage': {
    benefits: [
      'Explains when being first matters.',
      'Helps decide whether to move early or wait.',
      'Shows the risks of moving first.',
    ],
    howTo: [
      'Check for network effects, switching costs or scarce resources that reward being first.',
      'If present, move early.',
      'If not, consider waiting and learning from others.',
    ],
    tips: [
      'Being first matters less than being first to get it right.',
    ],
  },
  'second-mover-advantage': {
    benefits: [
      'Lets you learn from others’ mistakes.',
      'Reduces cost and risk.',
      'Lets you enter with a better product.',
    ],
    howTo: [
      'Watch early movers closely.',
      'Learn what works and what doesn’t.',
      'Enter with a better solution when the market is ready.',
    ],
    tips: [
      'For internal tooling, let another team pilot first, then adopt what worked.',
    ],
  },
  'unknown-unknowns': {
    benefits: [
      'Keeps humility in planning.',
      'Encourages buffers and fast detection.',
      'Turns some unknown unknowns into known ones.',
    ],
    howToRead: [
      'The bottom-left quadrant is where surprises come from. You can’t list them, but you can build buffers and detection for them.',
    ],
    variations: [
      ['Pre-mortem', 'Helps surface some unknowns before they bite.'],
      ['Spikes', 'Short investigations that turn unknowns into knowns.'],
    ],
    tips: [
      'Ask outsiders to review plans; they see what you can’t.',
    ],
  },
  'switching-costs': {
    benefits: [
      'Shows the true cost of a choice.',
      'Helps negotiate with vendors.',
      'Explains user loyalty.',
    ],
    howTo: [
      'List what it would take to switch: data, integrations, training, contracts.',
      'Estimate the effort and cost.',
      'Reduce switching costs where you want flexibility; raise them where you want loyalty.',
    ],
    tips: [
      'Use open standards to keep your own switching costs low.',
    ],
  },
  'economies-of-scale': {
    benefits: [
      'Explains why shared platforms can be cheaper.',
      'Helps decide when to centralise.',
      'Shows when growth reduces cost.',
    ],
    howTo: [
      'Identify fixed and variable costs.',
      'Spread fixed costs over more users or volume.',
      'Watch for diseconomies of scale: coordination costs rise with size.',
    ],
    howToRead: [
      'Cost per unit falls as volume grows, then may rise again when coordination costs take over.',
    ],
    tips: [
      'Shared platforms save money only if teams actually use them.',
    ],
  },
  'jobs-to-be-done': {
    benefits: [
      'Focuses on what users are trying to achieve.',
      'Finds unexpected competitors and opportunities.',
      'Helps design better features.',
    ],
    howTo: [
      'Interview users about a recent time they used or switched to a product.',
      'Ask what they were trying to achieve and why.',
      'Identify functional, emotional and social parts of the job.',
      'Design to do that job better.',
    ],
    howToRead: [
      'A job has functional (get it done), emotional (feel a certain way) and social (be seen a certain way) parts.',
    ],
    tips: [
      'Write jobs as "When I…, I want to…, so I can…".',
    ],
  },
  'core-competency': {
    benefits: [
      'Focuses investment on what makes you distinctive.',
      'Helps decide what to build and what to buy.',
      'Guides hiring and skills.',
    ],
    howTo: [
      'List your capabilities.',
      'Test each: is it valuable to customers, hard to copy, and useful across products?',
      'Invest in the ones that pass; buy or outsource the rest.',
    ],
    tips: [
      'Don’t build what you can buy unless it’s core.',
    ],
  },
  'strategy-vs-tactics': {
    benefits: [
      'Keeps daily work aligned with long-term goals.',
      'Helps communicate why work matters.',
      'Avoids confusing activity with progress.',
    ],
    howTo: [
      'State the strategy: where you want to go and why.',
      'Define tactics: specific actions that move you there.',
      'Check each tactic against the strategy.',
      'Adjust tactics often; change strategy rarely.',
    ],
    tips: [
      'If you can’t explain how a task serves the strategy, question it.',
    ],
  },
  'minimum-viable-product': {
    benefits: [
      'Tests ideas with real users at low cost.',
      'Avoids building things nobody wants.',
      'Gets feedback early.',
    ],
    howTo: [
      'Identify the riskiest assumption.',
      'Build the smallest thing that tests it.',
      'Put it in front of real users.',
      'Measure, learn and decide: build more, change direction or stop.',
    ],
    howToRead: [
      'Each step is usable on its own and teaches you something. Don’t build parts that only work when the whole is finished.',
    ],
    tips: [
      'Minimum is about scope, not quality: what you ship should work well.',
    ],
  },
  'time-value-of-shipping': {
    benefits: [
      'Starts delivering value sooner.',
      'Gets feedback earlier.',
      'Reduces the risk of building the wrong thing.',
    ],
    howTo: [
      'Identify the smallest useful version.',
      'Ship it early.',
      'Improve based on feedback.',
    ],
    howToRead: [
      'The early, basic version starts delivering value months before the "perfect" one, and the gap is rarely recovered.',
    ],
    tips: [
      'Weigh cost of delay against the cost of an imperfect release.',
    ],
  },
  'version-two-is-a-lie': {
    benefits: [
      'Ensures critical features aren’t deferred indefinitely.',
      'Improves initial release quality.',
      'Sets realistic expectations.',
    ],
    howTo: [
      'List features planned for "later".',
      'Ask which are critical for success or safety.',
      'Include those in the first release.',
      'Treat the rest as unlikely, and plan accordingly.',
    ],
    tips: [
      'Security, observability and documentation are the usual "version two" casualties.',
    ],
  },
  'win-win-game': {
    benefits: [
      'Builds lasting partnerships.',
      'Increases total value for everyone.',
      'Reduces conflict.',
    ],
    howTo: [
      'Understand what each side wants.',
      'Look for overlap and complementary needs.',
      'Design agreements where both gain.',
    ],
    tips: [
      'Ask "what would make this a great outcome for you?"',
    ],
  },
  'scenario-analysis': {
    benefits: [
      'Prepares for several futures, not one.',
      'Reveals strategies that work across scenarios.',
      'Reduces surprise.',
    ],
    howTo: [
      'Pick the two biggest uncertainties that would change your plans.',
      'Combine them into four scenarios.',
      'For each, describe what happens and what you’d do.',
      'Find actions that work in most scenarios, and signs that tell you which one is unfolding.',
    ],
    howToRead: [
      'Each quadrant is a plausible future. The point is not to predict which, but to be ready for all four.',
    ],
    tips: [
      'Name each scenario vividly so people remember it.',
    ],
  },
  'pareto-efficiency': {
    benefits: [
      'Shows when allocations can be improved for everyone.',
      'Helps explain trade-offs.',
      'Identifies waste.',
    ],
    howTo: [
      'List the parties and what they get.',
      'Look for changes that help one without hurting others.',
      'Make those changes until none are left.',
    ],
    howToRead: [
      'Points inside the curve are wasteful: someone can gain without anyone losing. On the curve, any gain for one side costs the other.',
    ],
    tips: [
      'Being efficient doesn’t mean being fair; that is a separate decision.',
    ],
  },
  'wardley-mapping': {
    benefits: [
      'Shows where to build, buy or use a commodity.',
      'Makes strategy visible and discussable.',
      'Anticipates how components will evolve.',
    ],
    howToRead: [
      'Components move from left (new, uncertain, custom) to right (standard, commodity) over time. Build on the left, buy or rent on the right.',
    ],
    variations: [
      ['Value chain', 'The vertical axis: what users see at the top, what supports it below.'],
    ],
    tips: [
      'Map with the team; the discussion is more valuable than the map.',
    ],
  },
  'goodharts-law': {
    benefits: [
      'Protects measures from being gamed.',
      'Encourages balanced sets of metrics.',
      'Keeps focus on real outcomes.',
    ],
    howToRead: [
      'Used as information, a measure tells you about the outcome. Used as a target, people improve the number instead of the outcome.',
    ],
    variations: [
      ['Campbell’s law', 'The more a measure is used for decisions, the more it is corrupted.'],
      ['Paired metrics', 'Track a measure with its counterbalance, such as speed with quality.'],
    ],
    tips: [
      'Pair each target with a measure that would show gaming.',
    ],
  },
  'hurdle-rate': {
    whenToUse: 'Deciding whether a platform, reliability or AI investment is worth doing compared with the other uses of the same people and money.',
    benefits: [
      'Gives a clear bar for investments.',
      'Accounts for risk and alternatives.',
      'Speeds up decisions.',
    ],
    howTo: [
      'Agree the hurdle: the minimum return worth the effort, such as three times cost within two years.',
      'Raise it for riskier investments.',
      'Estimate each investment’s return conservatively.',
      'Approve only those that clear the hurdle.',
    ],
    howToRead: [
      'Options above the hurdle are worth doing; those below would be better spent on the alternative.',
    ],
    tips: [
      'Set the hurdle before seeing the proposals.',
    ],
    watchOut: 'Hard-to-measure benefits, such as security or developer experience, can fail a numeric hurdle unfairly. Estimate them anyway.',
    related: ['return-on-investment', 'opportunity-costs', 'cost-benefit-analysis'],
  },
  'barbell-strategy': {
    whenToUse: 'Allocating effort, budget or architecture choices under deep uncertainty, such as AI adoption or a new market.',
    benefits: [
      'Protects against ruin with the safe side.',
      'Keeps upside from the bold side.',
      'Avoids the fragile middle: moderate risk with limited upside.',
    ],
    howTo: [
      'Put most resources into very safe, proven choices.',
      'Put a small share into bold, high-upside experiments.',
      'Avoid middle options that carry hidden risk without much upside.',
      'Cap the loss on each bold bet.',
    ],
    howToRead: [
      'Most weight at the safe end, a little at the bold end, nothing in the middle.',
    ],
    tips: [
      'In architecture: boring, proven infrastructure, plus a small sandbox for new tools.',
    ],
    watchOut: 'The safe side must really be safe. Hidden risk there defeats the strategy.',
    related: ['antifragility', 'black-swan', 'preserving-optionality'],
  },
  'luck-surface-area': {
    whenToUse: 'Career growth, building a team’s reputation, and finding partners, hires and opportunities.',
    benefits: [
      'Creates opportunities you couldn’t have planned.',
      'Builds a reputation for you and your team.',
      'Attracts talent and partners.',
    ],
    howTo: [
      'Do interesting work.',
      'Tell people about it: write, speak, share demos.',
      'Make it easy for people to contact you.',
      'Follow up on what comes in.',
    ],
    howToRead: [
      'Luck grows with both doing and telling. Doing without telling hides your work; telling without doing is noise.',
    ],
    tips: [
      'Share internally first: demos and write-ups for other teams.',
    ],
    watchOut: 'Sharing without substance damages trust. Make sure the work is real.',
    related: ['compounding', 'preserving-optionality', 'deliberate-practice'],
  },
};

export const FIGURES: Record<string, FigureSpec[]> = {
  'opportunity-costs': [{
    kind: 'bars', label: 'Value of the options for the same two weeks',
    caption: 'Illustrative example: the opportunity cost of the UI tweak is the security patch you didn’t do.',
    bars: [
      { label: 'Chosen: UI tweak', value: 2 },
      { label: 'Next best: security patch', value: 9 },
      { label: 'Third: docs clean-up', value: 4 },
    ],
    fmt: v => `value ${v}/10`,
    highlight: [1],
    max: 10,
  }],
  'creative-destruction': [{
    kind: 'curve', label: 'An old market declining as a new one rises',
    caption: 'Illustrative curves: on-premises servers decline as cloud rises.',
    xTitle: 'Time', yTitle: 'Market size',
    series: [
      { label: 'Cloud', f: x => 0.05 + 0.85 * sigmoid((x - 0.5) * 10) },
      { label: 'On-premises servers', f: x => 0.85 - 0.6 * sigmoid((x - 0.55) * 9), muted: true },
    ],
    yMax: 1,
  }],
  'comparative-advantage': [{
    kind: 'compare', label: 'Who should do which work',
    caption: 'Illustrative example: the senior is faster at both, but relatively much faster at architecture.',
    left: { title: 'Senior engineer', items: ['Architecture review: 2 days', 'Batch of bug fixes: 1 day', '5× faster at architecture, only 2× at bugs', '→ Does the architecture'] },
    right: { title: 'Junior engineer', items: ['Architecture review: 10 days', 'Batch of bug fixes: 2 days', 'Smallest disadvantage on bug fixes', '→ Does the bug fixes'] },
  }],
  'network-effects': [{
    kind: 'loop', label: 'The network effect loop of a code-hosting platform',
    caption: 'Illustrative reinforcing loop: more developers bring more projects, which bring more developers.',
    nodes: ['Developers', 'Projects and libraries', 'Value of the platform'],
    signs: ['+', '+', '+'],
    loopType: 'R',
  }],
  'mr-market': [{
    kind: 'curve', label: 'Market mood swinging around underlying value',
    caption: 'Illustrative curves: the mood swings far above and below the steady value.',
    xTitle: 'Time', yTitle: 'Price or value',
    series: [
      { label: 'Mr Market’s price', f: x => 0.45 + 0.25 * x + 0.2 * Math.sin(9 * x) + 0.08 * Math.sin(23 * x + 1) },
      { label: 'Underlying value', f: x => 0.45 + 0.25 * x, muted: true },
    ],
    yMax: 1.1,
  }],
  'prisoners-dilemma': [{
    kind: 'matrix', label: 'Two teams deciding whether to share reusable components',
    caption: 'Illustrative pay-offs (Team A / Team B). Each team does better by hoarding, so both hoard: the highlighted cell.',
    xTitle: 'Team B', xAxis: ['Shares', 'Hoards'],
    yTitle: 'Team A', yAxis: ['Hoards', 'Shares'],
    cells: [
      { title: 'Both gain: 3 / 3', text: 'Shared components, less duplicate work' },
      { title: 'A: 0 / B: 5', text: 'A carries the cost, B takes the benefit' },
      { title: 'A: 5 / B: 0', text: 'B carries the cost, A takes the benefit' },
      { title: 'Both lose: 1 / 1', text: 'Everyone builds everything twice' },
    ],
    highlight: 3,
  }],
  'asymmetric-warfare': [{
    kind: 'compare', label: 'Where an incumbent and a challenger are strong',
    caption: 'Illustrative comparison: compete where the larger player’s strengths don’t help.',
    left: { title: 'Incumbent', items: ['Scale and budget', 'Brand and existing customers', 'Slow decisions', 'Legacy systems to protect'] },
    right: { title: 'Challenger', items: ['Fast decisions', 'Focus on one niche', 'No legacy to protect', 'Willing to do things that don’t scale'] },
    better: 'right',
  }],
  'black-swan': [{
    kind: 'curve', label: 'Cumulative losses with one extreme event',
    caption: 'Illustrative curve: years of small losses, then one event outweighs them all.',
    xTitle: 'Time', yTitle: 'Cumulative loss',
    series: [{ label: 'Cumulative loss', f: x => 0.05 + 0.15 * x + (x > 0.72 ? 0.65 : 0) }],
    marks: [{ x: 0.72, label: 'Black swan' }],
    yMax: 1,
  }],
  'margin-of-safety-in-investing': [{
    kind: 'bars', label: 'Estimated savings in three cases vs the cost',
    caption: 'Illustrative business case: even the conservative case covers the cost.',
    bars: [
      { label: 'Optimistic savings', value: 900 },
      { label: 'Expected savings', value: 600 },
      { label: 'Conservative savings', value: 400 },
      { label: 'Cost', value: 300 },
    ],
    fmt: v => `£${v}k`,
    highlight: [2],
  }],
  'supply-and-demand': [{
    kind: 'curve', label: 'Supply and demand curves crossing at equilibrium',
    caption: 'Illustrative curves: the price settles where supply meets demand.',
    xTitle: 'Quantity', yTitle: 'Price',
    series: [
      { label: 'Supply', f: x => 0.1 + 0.8 * x },
      { label: 'Demand', f: x => 0.9 - 0.8 * x, muted: true },
    ],
    marks: [{ x: 0.5, label: 'Equilibrium' }],
    yMax: 1,
  }],
  'scarcity': [{
    kind: 'bars', label: 'Requested work vs team capacity in a quarter',
    caption: 'Illustrative numbers: three times more requested than the team can do.',
    bars: [
      { label: 'Requested work', value: 180 },
      { label: 'Team capacity', value: 60 },
    ],
    fmt: v => `${v} days`,
    highlight: [1],
  }],
  'winner-take-all-market': [{
    kind: 'bars', label: 'Market share in a winner-take-all market',
    caption: 'Illustrative shares: the leader takes most of the market.',
    bars: [
      { label: 'Leader', value: 70 },
      { label: 'Second', value: 15 },
      { label: 'Third', value: 8 },
      { label: 'Everyone else', value: 7 },
    ],
    fmt: v => `${v}%`,
    highlight: [0],
    max: 100,
  }],
  'barriers-to-entry': [{
    kind: 'layers', label: 'Barriers that protect an established product',
    caption: 'Illustrative barriers, from easiest to hardest to overcome.',
    layers: [
      { title: 'Brand', text: 'Customers know and trust it' },
      { title: 'Scale', text: 'Lower cost per customer' },
      { title: 'Switching costs', text: 'Data and integrations are hard to move' },
      { title: 'Network effects', text: 'More users make it more valuable' },
      { title: 'Proprietary data', text: 'Years of data nobody else has' },
    ],
  }],
  'exit-strategy': [{
    kind: 'flow', label: 'Planning an exit from a vendor',
    caption: 'Illustrative exit plan for a third-party vendor.',
    steps: [
      { title: 'Before signing', text: 'Agree data export and exit terms' },
      { title: 'Set triggers', text: 'Price rise over 20%, SLA missed twice' },
      { title: 'Keep the path open', text: 'Open formats, an abstraction layer' },
      { title: 'Rehearse', text: 'Test the export once a year' },
    ],
  }],
  'game-theory': [{
    kind: 'tree', label: 'A pricing move and the competitor’s possible responses',
    caption: 'Illustrative game tree: think through the other side’s best response before moving.',
    root: 'We cut our price',
    branches: [
      { label: 'Competitor matches', leaves: ['Both lose margin'] },
      { label: 'Competitor holds', leaves: ['We gain share'] },
      { label: 'Competitor adds features', leaves: ['Price war becomes feature war'] },
    ],
  }],
  'zero-sum-vs-non-zero-sum': [{
    kind: 'compare', label: 'Zero-sum vs non-zero-sum situations',
    caption: 'Illustrative examples.',
    left: { title: 'Zero-sum', items: ['A fixed budget split between teams', 'One promotion slot', 'My gain is your loss'] },
    right: { title: 'Non-zero-sum', items: ['A shared library both teams use', 'Pairing on a hard problem', 'Both can win, or both can lose'] },
    better: 'right',
  }],
  'preserving-optionality': [{
    kind: 'compare', label: 'A locked-in design vs one that keeps options open',
    caption: 'Illustrative comparison: a small cost now keeps future choices cheap.',
    left: { title: 'Locked in', items: ['Vendor-specific APIs everywhere', 'Database logic in stored procedures', 'One huge release'] },
    right: { title: 'Options kept', items: ['A thin interface over the vendor', 'Logic in the service, standard SQL', 'Feature flags and small releases'] },
    better: 'right',
  }],
  'the-idea-maze': [{
    kind: 'tree', label: 'Exploring the paths for an internal developer portal',
    caption: 'Illustrative idea maze: past attempts show which paths are dead ends.',
    root: 'Internal developer portal',
    branches: [
      { label: 'Wiki of links', leaves: ['Dead end: went stale in months'] },
      { label: 'Custom-built portal', leaves: ['Dead end: no team to maintain it'] },
      { label: 'Catalogue generated from code', leaves: ['Promising: stays up to date'] },
    ],
  }],
  'product-market-fit': [{
    kind: 'curve', label: 'Retention curves with and without product-market fit',
    caption: 'Illustrative retention curves: with fit, retention flattens; without it, it falls towards zero.',
    xTitle: 'Weeks since sign-up', yTitle: 'Users still active',
    series: [
      { label: 'With fit', f: x => 0.35 + 0.6 * Math.exp(-7 * x) },
      { label: 'Without fit', f: x => 0.95 * Math.exp(-4 * x), muted: true },
    ],
    yMax: 1,
  }],
  'via-negativa': [{
    kind: 'compare', label: 'Improving by adding vs by removing',
    caption: 'Illustrative example: making a service more reliable.',
    left: { title: 'Add', items: ['More monitoring', 'More review steps', 'More configuration options'] },
    right: { title: 'Remove', items: ['Unused features', 'A fragile dependency', 'Alerts nobody acts on'] },
    better: 'right',
  }],
  'the-lindy-effect': [{
    kind: 'bars', label: 'Age of technologies and their expected remaining life',
    caption: 'Illustrative application of the Lindy effect: expected remaining life is roughly the current age.',
    bars: [
      { label: 'SQL', value: 50 },
      { label: 'Linux', value: 35 },
      { label: 'Kubernetes', value: 12 },
      { label: 'A new JavaScript framework', value: 1 },
    ],
    fmt: v => `~${v} more ${v === 1 ? 'year' : 'years'}`,
  }],
  'velocity-vs-speed': [{
    kind: 'compare', label: 'Speed vs velocity',
    caption: 'Illustrative comparison.',
    left: { title: 'Speed', items: ['Features shipped per sprint', 'Lots of activity', 'Direction not checked'] },
    right: { title: 'Velocity', items: ['Progress towards a goal', 'Customer outcomes improved', 'Wrong-direction work stopped'] },
    better: 'right',
  }],
  'arbitrage': [{
    kind: 'flow', label: 'Cloud cost arbitrage in four steps',
    caption: 'Illustrative example: running batch jobs on cheaper capacity.',
    steps: [
      { title: 'Spot the gap', text: 'Spot capacity 70% cheaper' },
      { title: 'Check it’s real', text: 'Jobs can tolerate interruption' },
      { title: 'Act', text: 'Move batch jobs to spot' },
      { title: 'Watch it close', text: 'Prices change; review monthly' },
    ],
  }],
  'price-elasticity': [{
    kind: 'curve', label: 'Elastic vs inelastic demand',
    caption: 'Illustrative demand curves: users of a critical tool barely react to price; users of a nice-to-have leave quickly.',
    xTitle: 'Price', yTitle: 'Demand',
    series: [
      { label: 'Inelastic (critical tool)', f: x => 0.85 - 0.15 * x },
      { label: 'Elastic (nice-to-have)', f: x => 0.9 - 0.8 * x, muted: true },
    ],
    yMax: 1,
  }],
  'information-asymmetry': [{
    kind: 'compare', label: 'What an engineer knows vs what a manager sees',
    caption: 'Illustrative example.',
    left: { title: 'Engineer knows', items: ['The billing module is fragile', 'Tests cover the easy paths', 'One person understands deploys'] },
    right: { title: 'Manager sees', items: ['Features delivered on time', 'Green dashboards', 'No recent incidents'] },
  }],
  'externalities': [{
    kind: 'flow', label: 'A cost passed from one team to another',
    caption: 'Illustrative negative externality.',
    steps: [
      { title: 'Team A ships fast', text: 'Skips the shared logging standard' },
      { title: 'Cost appears elsewhere', text: 'Support can’t trace failures' },
      { title: 'Team B pays', text: 'Hours lost in every incident' },
      { title: 'Make it visible', text: 'Showback and shared standards' },
    ],
    highlight: 2,
  }],
  'first-mover-advantage': [{
    kind: 'compare', label: 'What a first mover gains and risks',
    caption: 'Illustrative comparison.',
    left: { title: 'Gains', items: ['Customers and data first', 'Sets the standard', 'Builds switching costs early'] },
    right: { title: 'Risks', items: ['Pays to educate the market', 'Makes the mistakes others learn from', 'Bets on unproven technology'] },
  }],
  'second-mover-advantage': [{
    kind: 'compare', label: 'What a second mover gains and risks',
    caption: 'Illustrative comparison.',
    left: { title: 'Gains', items: ['Learns from others’ mistakes', 'Uses cheaper, proven technology', 'The market already understands the need'] },
    right: { title: 'Risks', items: ['The leader has network effects', 'Customers are locked in', 'Arrives too late'] },
  }],
  'unknown-unknowns': [{
    kind: 'matrix', label: 'Known and unknown knowns and unknowns',
    caption: 'Illustrative examples for a migration plan.',
    xTitle: 'Understanding', xAxis: ['Unknown', 'Known'],
    yTitle: 'Awareness', yAxis: ['Unaware', 'Aware'],
    cells: [
      { title: 'Known unknowns', text: 'Risks we can name: vendor price rise' },
      { title: 'Known knowns', text: 'Facts: our peak load, our SLAs' },
      { title: 'Unknown unknowns', text: 'Surprises nobody imagined' },
      { title: 'Unknown knowns', text: 'Someone knows; nobody asked them' },
    ],
    highlight: 2,
  }],
  'switching-costs': [{
    kind: 'bars', label: 'Effort to move to another cloud provider',
    caption: 'Illustrative estimate of switching costs in engineer-weeks.',
    bars: [
      { label: 'Data migration', value: 12 },
      { label: 'Rewriting integrations', value: 20 },
      { label: 'Retraining people', value: 6 },
      { label: 'Contract exit fees', value: 4 },
    ],
    fmt: v => `${v} weeks`,
    highlight: [1],
  }],
  'economies-of-scale': [{
    kind: 'curve', label: 'Cost per unit as volume grows',
    caption: 'Illustrative curve: cost per unit falls with scale, then rises as coordination costs grow.',
    xTitle: 'Volume', yTitle: 'Cost per unit',
    series: [{ label: 'Cost per unit', f: x => 0.15 + 0.75 * Math.exp(-5 * x) + 0.35 * x ** 4 }],
    notes: [{ x: 0.2, y: 0.85, text: 'Economies of scale', anchor: 'start' }, { x: 0.85, y: 0.62, text: 'Diseconomies' }],
    yMax: 1,
  }],
  'jobs-to-be-done': [{
    kind: 'tree', label: 'The job an infrastructure dashboard is hired for',
    caption: 'Illustrative example: the job has functional, emotional and social parts.',
    root: 'Feel in control of our infrastructure',
    branches: [
      { label: 'Functional', leaves: ['See what’s broken in 10 seconds'] },
      { label: 'Emotional', leaves: ['Sleep well when on call'] },
      { label: 'Social', leaves: ['Look prepared in the incident review'] },
    ],
  }],
  'core-competency': [{
    kind: 'venn', label: 'Three tests of a core competency',
    caption: 'The three tests of a core competency (Prahalad and Hamel).',
    sets: ['Valuable to customers', 'Hard to copy', 'Used across products'],
    centre: 'Core competency',
  }],
  'strategy-vs-tactics': [{
    kind: 'pyramid', label: 'Strategy, objectives and tactics',
    caption: 'Illustrative example: strategy changes rarely; tactics change often.',
    levels: [
      { title: 'Strategy', text: 'Move to the cloud to scale faster' },
      { title: 'Objectives', text: 'All customer-facing services migrated by Q4' },
      { title: 'Tactics', text: 'Migrate the user database to a managed service this sprint' },
    ],
  }],
  'minimum-viable-product': [{
    kind: 'flow', label: 'Growing an idea through usable steps',
    caption: 'Illustrative path for a self-service environment tool: each step is usable and teaches something.',
    steps: [
      { title: 'Landing page', text: 'Do teams want it?' },
      { title: 'Manual service', text: 'We create environments by hand' },
      { title: 'Simple script', text: 'Teams run it themselves' },
      { title: 'Full product', text: 'Self-service portal' },
    ],
  }],
  'time-value-of-shipping': [{
    kind: 'curve', label: 'Cumulative value of shipping early vs shipping perfect',
    caption: 'Illustrative curves: the basic version starts delivering value months earlier.',
    xTitle: 'Months', yTitle: 'Cumulative value',
    series: [
      { label: 'Ship basic now, improve', f: x => (x < 0.1 ? 0 : 0.9 * (x - 0.1)) },
      { label: 'Ship perfect later', f: x => (x < 0.6 ? 0 : 1.4 * (x - 0.6)), muted: true },
    ],
    yMax: 1,
  }],
  'version-two-is-a-lie': [{
    kind: 'bars', label: 'Features planned for version two vs delivered',
    caption: 'Illustrative numbers: most "later" features never arrive.',
    bars: [
      { label: 'Planned for v2', value: 12 },
      { label: 'Delivered in v2', value: 3 },
    ],
    fmt: v => `${v} features`,
    highlight: [1],
  }],
  'win-win-game': [{
    kind: 'venn', label: 'Overlapping goals in a partnership',
    caption: 'Illustrative example: a platform team and a product team.',
    sets: ['Platform team: adoption', 'Product team: speed'],
    centre: 'Win-win',
    notes: ['Product team pilots the new pipeline; both get what they want'],
  }],
  'scenario-analysis': [{
    kind: 'matrix', label: 'Four scenarios from two uncertainties',
    caption: 'Illustrative scenarios for an AI feature plan.',
    xTitle: 'Cost of AI models', xAxis: ['Falls slowly', 'Falls fast'],
    yTitle: 'Customer demand', yAxis: ['Low', 'High'],
    cells: [
      { title: 'Premium niche', text: 'Charge for it; keep it targeted' },
      { title: 'Gold rush', text: 'Scale fast; it’s cheap and wanted' },
      { title: 'Wait and see', text: 'Small experiments only' },
      { title: 'Cheap but unwanted', text: 'Use it internally first' },
    ],
  }],
  'pareto-efficiency': [{
    kind: 'curve', label: 'A Pareto frontier between two teams',
    caption: 'Illustrative frontier: inside the curve, both can gain; on it, one gains only if the other loses.',
    xTitle: 'Benefit to Team A', yTitle: 'Benefit to Team B',
    series: [{ label: 'Pareto frontier', f: x => 0.9 * Math.sqrt(Math.max(0, 1 - (0.95 * x) ** 2)) }],
    notes: [{ x: 0.3, y: 0.35, text: 'Inefficient: both can gain' }],
    yMax: 1,
  }],
  'wardley-mapping': [{
    kind: 'spectrum', label: 'Components placed along the evolution axis',
    caption: 'Illustrative placement on a Wardley map’s evolution axis: build on the left, buy or rent on the right.',
    left: { title: 'Genesis and custom-built', text: 'New, uncertain, changing fast: build it' },
    right: { title: 'Product and commodity', text: 'Standard, well understood: buy or rent it' },
    marks: [{ at: 0.12, label: 'Risk engine' }, { at: 0.4, label: 'Deploy pipeline' }, { at: 0.68, label: 'Database' }, { at: 0.93, label: 'Compute' }],
  }],
  'goodharts-law': [{
    kind: 'compare', label: 'A measure used as information vs as a target',
    caption: 'Illustrative example: code coverage.',
    left: { title: 'Measure as information', items: ['Coverage shows untested areas', 'Team adds meaningful tests there', 'Coverage and quality rise together'] },
    right: { title: 'Measure as target', items: ['“90% coverage or no merge”', 'Tests run lines without checking results', 'Coverage rises, quality doesn’t'] },
    better: 'left',
  }],
  'hurdle-rate': [{
    kind: 'bars', label: 'Expected returns of three investments vs the hurdle',
    caption: 'Illustrative numbers: only the investment above the 3× hurdle goes ahead.',
    bars: [
      { label: 'Platform migration', value: 4.2 },
      { label: 'Hurdle rate', value: 3 },
      { label: 'Internal tool rewrite', value: 1.8 },
    ],
    fmt: v => `${v}× cost`,
    highlight: [0],
  }],
  'barbell-strategy': [{
    kind: 'bars', label: 'A barbell allocation of engineering effort',
    caption: 'Illustrative allocation: most on safe bets, a little on bold ones, none in the fragile middle.',
    bars: [
      { label: 'Safe, proven work', value: 85 },
      { label: 'Fragile middle', value: 0 },
      { label: 'Bold experiments', value: 15 },
    ],
    fmt: v => `${v}%`,
    highlight: [0, 2],
    max: 100,
  }],
  'luck-surface-area': [{
    kind: 'matrix', label: 'Luck surface area from doing and telling',
    caption: 'Illustrative matrix: luck grows with how much you do and how many people know about it.',
    xTitle: 'How many people know', xAxis: ['Few', 'Many'],
    yTitle: 'How much you do', yAxis: ['Little', 'A lot'],
    cells: [
      { title: 'Hidden gem', text: 'Great work nobody hears about' },
      { title: 'Large luck surface', text: 'Great work, widely shared' },
      { title: 'Small surface', text: 'Little done, little shared' },
      { title: 'All talk', text: 'Lots of noise, little substance' },
    ],
    highlight: 1,
  }],
};
